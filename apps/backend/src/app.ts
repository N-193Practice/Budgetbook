import express from 'express';
import cors from 'cors';
import cron from 'node-cron';
import session from 'express-session';
import authRoute from './routes/authRoute';
import userRoute from './routes/userRoute';
import categoryRoute from './routes/categoryRoute';
import budgetbookRoute from './routes/budgetbookRoute';
import dashboardRoute from './routes/dashboardRoute';
import { handleschedule } from '../cron/handleschedule';
import { SESSION_CONSTANTS } from './utils/sessionConstants';

declare module 'express-session' {
  interface SessionData {
    user_id: number;
  }
}

const app = express();

/** Vercel/プロキシ配下で secure cookie を有効にするため */
app.set('trust proxy', 1);

const allowlist = [
  'http://localhost:5173',
  'http://54.168.44.95:5173',
  'https://budgetbook-frontend.vercel.app',
];
// Preview 環境（ブランチごと）を許可： budgetbook-frontend-*.vercel.app
const previewRegex = /^https:\/\/budgetbook-frontend.*\.vercel\.app$/;

const corsOptions: cors.CorsOptions = {
  origin: (origin, callback) => {
    // 開発環境ではすべてのオリジンを許可
    if (!origin || process.env.NODE_ENV !== 'production') {
      return callback(null, true);
    }
    
    // 本番環境では許可されたオリジンのみ
    const allowedOrigins = [
      'https://budgetbook-frontend.vercel.app',
      'https://budgetbook-frontend-*.vercel.app'
    ];
    
    // Preview環境（ブランチごと）を許可
    const previewRegex = /^https:\/\/budgetbook-frontend.*\.vercel\.app$/;
    
    if (allowedOrigins.includes(origin) || previewRegex.test(origin)) {
      callback(null, true);
    } else {
      callback(new Error('Not allowed by CORS'));
    }
  },
  credentials: true,
  methods: ['GET', 'HEAD', 'PUT', 'PATCH', 'POST', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'Cookie'],
  preflightContinue: false,
  optionsSuccessStatus: 204,
};

app.use(cors(corsOptions));
// Express 5ではapp.options()が使えないため、CORSミドルウェアでOPTIONSを処理

// もし認証ミドルウェアがOPTIONSを弾くなら、その前に置く
app.use((req, res, next) => {
  if (req.method === 'OPTIONS') {
    // CORSミドルウェアが204を返すので基本到達しないが保険
    res.sendStatus(204);
    return;
  }
  next();
});

app.use(express.json());

/** クロスサイトでセッションCookieを使う場合の必須設定 */
const isProd = process.env.NODE_ENV === 'production';

// 本番環境ではセッションを完全に無効化
if (isProd) {
  // 本番環境ではセッションを使用しない（JWT認証を使用）
  console.log('Production environment: Session middleware disabled, using JWT authentication');
} else {
  // 開発環境でのみセッションを使用
  app.use(
    session({
      secret: process.env.SESSION_SECRET || 'your-secret-key-change-in-production',
      resave: false,
      saveUninitialized: false,
      rolling: true,
      cookie: {
        maxAge: SESSION_CONSTANTS.IDLE_TIMEOUT_MS,
        httpOnly: true,
        secure: false,
        sameSite: 'lax',
        path: '/',
      },
    })
  );
}

// デバッグ用エンドポイント
app.get('/api/debug', (_req, res) => {
  res.json({
    message: 'Debug endpoint working',
    timestamp: new Date().toISOString(),
    environment: process.env.NODE_ENV
  });
});

// データベース接続テスト用エンドポイント
app.get('/api/health', async (_req, res) => {
  try {
    const prisma = (await import('./config/prisma')).default;
    await prisma.$connect();
    res.json({ 
      status: 'ok', 
      database: 'connected',
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    res.status(500).json({ 
      status: 'error', 
      database: 'disconnected',
      error: error instanceof Error ? error.message : 'Unknown error',
      timestamp: new Date().toISOString()
    });
  }
});

// Expressの動作確認（Vercelでは/api/*にルーティングされるため、/api/healthを使用）
app.get('/api', (_req, res) => {
  res.json({ 
    message: 'Hello from Express 5 + Node 22!',
    environment: process.env.NODE_ENV,
    timestamp: new Date().toISOString()
  });
});

app.use('/api', authRoute);
app.use('/api/users', userRoute);
app.use('/api/category', categoryRoute);
app.use('/api/budgetbook', budgetbookRoute);
app.use('/api/dashboard', dashboardRoute);

// グローバルエラーハンドラー
app.use((err: Error, req: express.Request, res: express.Response, next: express.NextFunction) => {
  console.error('Global error handler:', err);
  res.status(500).json({
    statusCode: 500,
    message: 'Internal Server Error',
    error: process.env.NODE_ENV === 'development' ? err.message : 'Something went wrong'
  });
});

// 404ハンドラー（最後に定義）
app.use((req, res) => {
  res.status(404).json({
    statusCode: 404,
    message: 'Route not found'
  });
});

// 認証テスト用エンドポイント
app.post('/api/test/register', async (req, res) => {
  try {
    const { user_name, email, password } = req.body;
    console.log('Test register request:', { user_name, email, password: '***' });
    
    const prisma = (await import('./config/prisma')).default;
    const result = await prisma.user.create({
      data: {
        user_name: user_name || 'test_user',
        email: email || 'test@example.com',
        password_hash: 'test_hash',
      },
    });
    
    res.json({ 
      status: 'success', 
      message: 'Test user created',
      user_id: result.id,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    console.error('Test register error:', error);
    res.status(500).json({ 
      status: 'error', 
      error: error instanceof Error ? error.message : 'Unknown error',
      timestamp: new Date().toISOString()
    });
  }
});

/**
 * 定期処理
 * スケジュールの設定は '秒 分 時 日 月 曜日' を指定する
 * '0 0 0 1 * *' で毎月1日0:00に実行できる
 * タイムゾーンは第3引数のtimezoneで指定する
 */
cron.schedule(
  '0 0 0 1 * *',
  async () => {
    handleschedule();
  },
  {
    timezone: 'Asia/Tokyo',
  }
);
export default app;
