// Jest設定ファイル
// テスト実行前のセットアップ処理

// タイムゾーンを日本時間に設定
process.env.TZ = 'Asia/Tokyo';

// テスト用の環境変数を設定
process.env.NODE_ENV = 'test';

// テスト実行時間の制限
jest.setTimeout(10000);

// テスト後のクリーンアップ
afterAll(async () => {
  // 必要に応じてテスト後のクリーンアップ処理を追加
  jest.clearAllMocks();
});







