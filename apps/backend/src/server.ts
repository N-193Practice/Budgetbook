import dotenv from 'dotenv';
dotenv.config();

import app from './app';

// Vercelのサーバーレス環境では、appを直接エクスポート
export default app;
