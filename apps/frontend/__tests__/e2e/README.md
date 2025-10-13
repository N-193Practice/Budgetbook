# Frontend E2Eテスト

このディレクトリには、Playwrightを使用したフロントエンドのE2E（End-to-End）テストが含まれています。

## テストファイル

- `auth.spec.ts` - 認証機能（ログイン、ログアウト、新規登録）のテスト
- `budgetbook.spec.ts` - 家計簿機能（CRUD操作、ダッシュボード）のテスト

## 実行前の準備

### 1. 依存関係のインストール

```bash
npm install
npx playwright install
```

### 2. アプリケーションの起動

E2Eテストを実行する前に、BackendとFrontendの両方を起動する必要があります。

```bash
# ターミナル1: Backend
cd apps/backend
npm run dev

# ターミナル2: Frontend
cd apps/frontend
npm run dev
```

## テストの実行

### 基本的な実行方法

```bash
# すべてのE2Eテストを実行
npm run test:e2e

# UIモードで実行（推奨：インタラクティブにテストを確認できる）
npm run test:e2e:ui

# ブラウザを表示して実行（ヘッドモード）
npm run test:e2e:headed

# デバッグモードで実行
npm run test:e2e:debug
```

### 特定のテストを実行

```bash
# 認証テストのみ
npx playwright test auth.spec.ts

# 家計簿テストのみ
npx playwright test budgetbook.spec.ts

# 特定のブラウザで実行
npx playwright test --project=chromium
npx playwright test --project=firefox
npx playwright test --project=webkit
```

### デバイス別テスト

```bash
# デスクトップChrome
npx playwright test --project=chromium

# モバイルChrome
npx playwright test --project="Mobile Chrome"

# モバイルSafari
npx playwright test --project="Mobile Safari"
```

## テストの構造

### auth.spec.ts

認証関連の機能をテストします：

- ログインページの表示
- ログインフォームの存在確認
- 有効な認証情報でのログイン
- 無効な認証情報でのログイン失敗
- 新規ユーザー登録ページへの遷移
- ログアウト機能

### budgetbook.spec.ts

家計簿とダッシュボード機能をテストします：

- 家計簿一覧の表示
- 家計簿データの表示
- 新規データの登録
- データの編集
- データの削除
- 月の切り替え
- ダッシュボードの表示
- 収入・支出サマリーの表示
- グラフの表示

## テスト実行後

### レポートの確認

```bash
# HTMLレポートを開く
npx playwright show-report
```

### スクリーンショットとビデオ

失敗したテストのスクリーンショットとビデオは `test-results/` ディレクトリに保存されます。

### トレース

失敗したテストのトレースを確認：

```bash
npx playwright show-trace test-results/path-to-trace.zip
```

## トラブルシューティング

### アプリケーションが起動していない

```
Error: page.goto: net::ERR_CONNECTION_REFUSED
```

→ BackendとFrontendが起動しているか確認してください。

### タイムアウトエラー

```
Error: Test timeout of 30000ms exceeded
```

→ アプリケーションの応答が遅い場合、`playwright.config.ts`でタイムアウトを調整してください。

### ブラウザが見つからない

```
Error: Executable doesn't exist at /path/to/browser
```

→ Playwrightのブラウザを再インストール：

```bash
npx playwright install --force
```

### セレクタが見つからない

テストが特定の要素を見つけられない場合、以下を確認：

1. 要素が実際に存在するか
2. セレクタが正しいか
3. ページの読み込みが完了しているか

デバッグモードで確認：

```bash
npm run test:e2e:debug
```

## ベストプラクティス

1. **安定したセレクタを使用**:
   - `data-testid`属性を使用
   - テキストコンテンツに依存しすぎない
   - IDやクラス名は変更される可能性がある

2. **適切な待機**:
   - `page.waitForSelector()`を使用
   - `page.waitForURL()`でナビゲーションを待機
   - 固定の`setTimeout`は避ける

3. **テストの独立性**:
   - 各テストは独立して実行可能であること
   - `beforeEach`でログインなどの共通処理を行う

4. **エラーハンドリング**:
   - 要素の存在確認に`isVisible()`を使用
   - オプショナルな要素には条件分岐を使用

## CI/CD環境での実行

GitHub Actionsなどで実行する場合の設定例：

```yaml
- name: Install Playwright
  run: npx playwright install --with-deps

- name: Run E2E tests
  run: npm run test:e2e
  env:
    CI: true
```

## 追加リソース

- [Playwright公式ドキュメント](https://playwright.dev/)
- [Playwright Best Practices](https://playwright.dev/docs/best-practices)
- [Playwright Selectors](https://playwright.dev/docs/selectors)
- [Playwright Debugging](https://playwright.dev/docs/debug)



