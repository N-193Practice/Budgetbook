// Jest設定ファイル
// テスト実行前のセットアップ処理

// タイムゾーンを日本時間に設定
process.env.TZ = 'Asia/Tokyo';

// テスト用の環境変数を設定
process.env.NODE_ENV = 'test';
process.env.DATABASE_URL = 'postgresql://test:test@localhost:5432/budgetbook_test';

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







