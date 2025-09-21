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
app.use(
  cors({
    origin: [
      'http://localhost:5173', 
      'http://54.168.44.95:5173',
      'https://budgetbook-frontend.vercel.app',
      'https://budgetbook-frontend-3ef08syej-ikumis-projects.vercel.app'
    ],
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
    preflightContinue: true,
    credentials: true,
  })
);
app.use(
  session({
    secret: 'your-secret',
    resave: false,
    saveUninitialized: false,
    rolling: false,
    cookie: {
      maxAge: SESSION_CONSTANTS.IDLE_TIMEOUT_MS,
      httpOnly: true,
      secure: false,
      sameSite: 'lax',
      path: '/',
    },
  })
);
app.use(express.json());

app.use('/api', authRoute);
app.use('/api/users', userRoute);
app.use('/api/category', categoryRoute);
app.use('/api/budgetbook', budgetbookRoute);
app.use('/api/dashboard', dashboardRoute);

// Expressの動作確認
app.get('/', (_req, res) => {
  res.send('Hello from Express 5 + Node 22!');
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
