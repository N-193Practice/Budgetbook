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
  origin: true, // 一時的にすべてのオリジンを許可
  credentials: true,
  methods: ['GET', 'HEAD', 'PUT', 'PATCH', 'POST', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  // 重要: プリフライトをここで完結させる
  preflightContinue: false,        // ← デフォルトに戻す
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
app.use(
  session({
    secret: 'your-secret',
    resave: false,
    saveUninitialized: false,
    rolling: false,
    cookie: {
      maxAge: SESSION_CONSTANTS.IDLE_TIMEOUT_MS,
      httpOnly: true,
      secure: isProd,                  // 本番(HTTPS)では true
      sameSite: isProd ? 'none' : 'lax', // 別ドメイン間でCookie送受信するなら 'none'
      path: '/',
    },
  })
);

app.use('/api', authRoute);
app.use('/api/users', userRoute);
app.use('/api/category', categoryRoute);
app.use('/api/budgetbook', budgetbookRoute);
app.use('/api/dashboard', dashboardRoute);

// Expressの動作確認
app.get('/', (_req, res) => {
  res.send('Hello from Express 5 + Node 22!');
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
