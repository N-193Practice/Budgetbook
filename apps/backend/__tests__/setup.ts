// Jest設定ファイル
// テスト実行前のセットアップ処理

// タイムゾーンを日本時間に設定
process.env.TZ = 'Asia/Tokyo';

// テスト用の環境変数を設定
process.env.NODE_ENV = 'test';

// devcontainer環境ではホスト名が 'db' になる
// ローカル環境では 'localhost' を使用
const dbHost = process.env.DB_HOST || 'db';
const dbUser = process.env.DB_USER || 'postgres';
const dbPassword = process.env.DB_PASSWORD || 'postgres';
const dbName = process.env.DB_NAME || 'postgres';

process.env.DATABASE_URL = `postgresql://${dbUser}:${dbPassword}@${dbHost}:5432/${dbName}`;

// SECRET_KEYの設定（crypto.tsで使用）
if (!process.env.SECRET_KEY) {
  process.env.SECRET_KEY = '4b914e50d5f957f409c90c371723af23f41a27af803a80a945b5dd3cb0210cae';
}

// JWT_SECRETの設定（jwt.tsで使用）
if (!process.env.JWT_SECRET) {
  process.env.JWT_SECRET = 'test-jwt-secret-key-for-testing';
}

// コンソール出力を抑制（必要に応じて）
// global.console = {
//   ...console,
//   log: jest.fn(),
//   debug: jest.fn(),
//   info: jest.fn(),
//   warn: jest.fn(),
//   error: jest.fn(),
// };

// テスト実行時間の制限
jest.setTimeout(10000);

// グローバルなモック設定
global.fetch = jest.fn();

// テスト後のクリーンアップ
afterAll(async () => {
  // 必要に応じてテスト後のクリーンアップ処理を追加
  jest.clearAllMocks();
});







