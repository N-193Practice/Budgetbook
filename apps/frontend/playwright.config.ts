import { defineConfig, devices } from '@playwright/test';

/**
 * Playwright設定ファイル
 * E2Eテストの設定を定義
 */

// E2Eテスト用の環境変数を設定
process.env.VITE_API_BASE_URL = 'http://localhost:3000';

// 環境変数が設定されているか確認
console.log('VITE_API_BASE_URL:', process.env.VITE_API_BASE_URL);

export default defineConfig({
  testDir: './__tests__/e2e',
  testMatch: '**/*.spec.ts',
  
  // 強制的にヘッドレスモードを有効化
  globalSetup: undefined,
  
  // タイムアウト設定（devcontainer環境では長めに設定）
  timeout: 120 * 1000, // 2分
  expect: {
    timeout: 30 * 1000, // 30秒
  },

  // 並列実行の設定（devcontainer環境では無効化）
  fullyParallel: false,
  
  // 失敗したテストのリトライ回数
  retries: process.env.CI ? 2 : 1,
  
  // 並列実行のワーカー数（devcontainer環境では1に制限）
  workers: 1,

  // レポーター設定
  reporter: [
    ['html', { outputFolder: 'playwright-report' }],
    ['list'],
    ['json', { outputFile: 'test-results/results.json' }],
  ],

  // すべてのテストで共通の設定
  use: {
    // ヘッドレスモードで実行（devcontainer環境では必須）
    headless: true,
    
    // ベースURL
    baseURL: process.env.FRONTEND_URL || 'http://localhost:5173',
    
    // E2Eテスト用のカスタムヘッダーを削除（CORSエラー回避）
    // extraHTTPHeaders: {
    //   'X-Test-Mode': 'true',
    // },
    
    // トレース設定
    trace: 'on-first-retry',
    
    // スクリーンショット設定
    screenshot: 'only-on-failure',
    
    // ビデオ設定
    video: 'retain-on-failure',
    
    // タイムアウト設定（devcontainer環境では長めに設定）
    actionTimeout: 30 * 1000, // 30秒
    navigationTimeout: 60 * 1000, // 1分
  },

  // 各ブラウザの設定（devcontainer環境ではChromiumのみ）
  projects: [
    {
      name: 'chromium',
      use: { 
        ...devices['Desktop Chrome'],
        headless: true,
      },
    },
    // devcontainer環境では軽量化のため、他のブラウザはコメントアウト
    // 必要に応じて有効化してください（npx playwright install でブラウザをインストール）
    // {
    //   name: 'firefox',
    //   use: { 
    //     ...devices['Desktop Firefox'],
    //     headless: true,
    //   },
    // },
    // {
    //   name: 'webkit',
    //   use: { 
    //     ...devices['Desktop Safari'],
    //     headless: true,
    //   },
    // },
    // {
    //   name: 'Mobile Chrome',
    //   use: { 
    //     ...devices['Pixel 5'],
    //     headless: true,
    //   },
    // },
    // {
    //   name: 'Mobile Safari',
    //   use: { 
    //     ...devices['iPhone 12'],
    //     headless: true,
    //   },
    // },
  ],

  // Webサーバーの設定（テスト用にローカルバックエンドを使用）
  webServer: {
    command: 'VITE_API_BASE_URL=http://localhost:3000 npm run dev',
    url: 'http://localhost:5173',
    reuseExistingServer: true, // 既存サーバーを再利用
    timeout: 120 * 1000,
    env: {
      VITE_API_BASE_URL: 'http://localhost:3000',
    },
  },
});
