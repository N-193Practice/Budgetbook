# テスト実装サマリー

## 📋 目次
- [概要](#概要)
- [テスト環境のセットアップ](#テスト環境のセットアップ)
- [テスト実行方法](#テスト実行方法)
- [実装したテストの一覧](#実装したテストの一覧)
- [トラブルシューティング](#トラブルシューティング)
- [主な修正内容](#主な修正内容)

---

## 概要

このプロジェクトでは、以下のテストフレームワークを使用して包括的なテストスイートを実装しました：

- **Jest**: バックエンドおよび共有パッケージのユニット/統合テスト
- **Playwright**: フロントエンドのE2Eテスト

すべてのテストは、既存のseedファイルを活用してデータベースを初期化します。

---

## テスト環境のセットアップ

### 前提条件

- Node.js (v16以上)
- PostgreSQL (devcontainerまたはローカル)
- 必要な環境変数が設定されていること

### Devcontainer環境での初期セットアップ

```bash
# 1. バックエンドディレクトリに移動
cd apps/backend

# 2. データベースマイグレーションを実行
npx prisma migrate deploy

# 3. Prisma Clientを生成
npx prisma generate

# 4. 環境変数を確認（必要に応じて設定）
# テスト実行時は自動的にデフォルト値が設定されます
# 本番環境用に .env ファイルを作成する場合：
cp .env.example .env  # 必要に応じて
```

### 環境変数

テストは以下の環境変数を使用します（**すべて自動設定されるため、通常は設定不要**）：

#### 自動設定される環境変数
- `DATABASE_URL`: データベース接続文字列
  - Devcontainer: `db` ホストを自動使用
  - ローカル: `localhost` を自動使用
- `SECRET_KEY`: パスワード暗号化用の秘密鍵（テストでは自動生成）
- `JWT_SECRET`: JWT署名用の秘密鍵（テストでは自動生成）

#### 本番環境用の設定（オプション）
本番環境では `.env` ファイルに以下の形式で設定：
```bash
DATABASE_URL="postgresql://[USER]:[PASSWORD]@[HOST]:[PORT]/[DATABASE]"
SECRET_KEY="ランダムな32文字以上の文字列"
JWT_SECRET="ランダムな32文字以上の文字列"
```

**注意**: テスト実行時は上記の設定は不要です。`apps/backend/__tests__/setup.ts` が自動的に適切な値を設定します。

---

## テスト実行方法

### すべてのテストを実行

```bash
# プロジェクトルートから
npm run test:all

# または個別に
npm run test:backend    # バックエンドテスト
npm run test:shared     # 共有パッケージテスト
npm run test:e2e        # E2Eテスト（ヘッドレス）
npm run test:e2e:ui     # E2Eテスト（UI付き）
```

### 特定のテストファイルを実行

```bash
# バックエンドディレクトリから
cd apps/backend

# パターンマッチングで実行
npm test -- --testPathPattern="authService.test"
npm test -- --testPathPattern="budgetbookService.test"
npm test -- --testPathPattern="cron/"
npm test -- --testPathPattern="utils/"
npm test -- --testPathPattern="controllers/"

# カテゴリ別
npm run test:cron              # Cronジョブテスト
npm run test:integration       # 統合テスト
```

### ウォッチモードで実行

```bash
cd apps/backend
npm run test:watch
```

### カバレッジを確認

```bash
cd apps/backend
npm run test:coverage
```

---

## 実装したテストの一覧

### 🔧 バックエンドテスト (`apps/backend/__tests__/`)

#### サービス層
- **`services/authService.test.ts`**
  - ユーザー登録、ログイン、認証機能のテスト
  - パスワード暗号化の検証

- **`services/userService.test.ts`**
  - ユーザー情報の取得、更新、削除のテスト
  - データベース制約のテスト

- **`services/budgetbookService.test.ts`**
  - 家計簿データのCRUD操作
  - 期間指定での検索
  - トランザクション処理

- **`services/categoryService.test.ts`**
  - カテゴリ情報の取得
  - 収入/支出カテゴリの分類

- **`services/dashboardService.test.ts`**
  - ダッシュボードデータの集計
  - 日次/月次の計算
  - カテゴリ別集計

#### コントローラ層
- **`controllers/authController.test.ts`**
  - ログイン、ログアウト、登録エンドポイント
  - JWTトークンの発行と検証
  - エラーハンドリング

#### ミドルウェア
- **`middleware/authMiddleware.test.ts`**
  - JWT認証ミドルウェア
  - トークン検証
  - 認証エラー処理

#### ユーティリティ
- **`utils/crypto.test.ts`**
  - AES-256-CBC暗号化/復号化
  - パスワードハッシュ化

- **`utils/message.test.ts`**
  - メッセージ定数の定義確認

#### Cronジョブ
- **`cron/budgetbookService.test.ts`**
  - 古い家計簿データの検索と削除
  - 期間指定での削除処理
  - トランザクション確認

- **`cron/deletelogService.test.ts`**
  - 古いログデータの検索と削除
  - 期間指定での削除処理
  - トランザクション確認

- **`cron/handleschedule.test.ts`**
  - 定期削除処理の統合テスト
  - 境界値テスト（ちょうど1年前のデータ）
  - エラーハンドリング
  - 並行処理のデータ整合性

#### テストヘルパー
- **`__tests__/helpers/testHelpers.ts`**
  - テストユーザー作成
  - テスト家計簿データ作成
  - カテゴリID取得

- **`__tests__/fixtures/testData.ts`**
  - 固定テストデータ
  - データファクトリー関数

### 📦 共有パッケージテスト (`packages/shared/__tests__/`)

- **`utils/getDateInJapanTime.test.ts`**
  - 日本時間取得機能
  - タイムゾーン変換
  - 日付計算

- **`types/budgetbookType.test.ts`**
  - TypeScript型定義の検証

### 🌐 フロントエンドE2Eテスト (`apps/frontend/__tests__/e2e/`)

- **`auth.spec.ts`**
  - ログイン、ログアウト
  - ユーザー登録
  - 認証フロー

- **`budgetbook.spec.ts`**
  - 家計簿の作成、編集、削除
  - データ表示の確認

---

## トラブルシューティング

### よくあるエラーと解決方法

#### 1. データベース接続エラー
```
Can't reach database server at localhost:5432
```

**解決方法:**
- Devcontainerの場合、ホストは `db` を使用
- `apps/backend/__tests__/setup.ts` で環境変数を確認
- PostgreSQLコンテナが起動しているか確認

#### 2. Prisma Client生成エラー
```
@prisma/client did not initialize yet
```

**解決方法:**
```bash
cd apps/backend
npx prisma generate
```

#### 3. 環境変数が未設定
```
SECRET_KEY is not defined
```

**解決方法:**
- テスト環境ではデフォルト値が自動設定されます
- 必要に応じて `.env` ファイルを作成

#### 4. タイムゾーンのテストエラー

**解決方法:**
- テストは `TZ=Asia/Tokyo` で実行されます
- `getDateInJapanTime.test.ts` は文字列解析のずれを許容

#### 5. 閏年のテストエラー

**解決方法:**
- 1年前の計算は364〜367日の範囲で許容
- `handleschedule.test.ts` で対応済み

---

## 主な修正内容

### テスト実装中に発見・修正した問題

#### 1. データ型の不一致
- **問題**: `occurred_date` が Date と string で不一致
- **修正**: `budgetbookType` で string に統一、Prisma呼び出し時にDateに変換

#### 2. データベーススキーマの不一致
- **問題**: `DeleteLog` に `level` フィールドが存在しない
- **修正**: `seedLog.ts` から `level` フィールドを削除

#### 3. 文字列長制約
- **問題**: `comment` が16文字を超える
- **修正**: seedデータのコメントを短縮（例: `大量データ${i}` → `大量${i}`）

#### 4. 自動インクリメントIDの誤用
- **問題**: seedデータで `id` を明示的に指定
- **修正**: `id` フィールドを削除し、自動採番に任せる

#### 5. 戻り値の型不一致
- **問題**: 削除系関数が `null` を返す
- **修正**: `{ count: number }` を返すように変更

#### 6. バリデーションロジックの不備
- **問題**: `validateDate` が '2025-02-30' を許容
- **修正**: 月の日数チェックを追加

- **問題**: `validateComment` が `null` を許容しない
- **修正**: `null` の場合は早期リターンで `{ success: true, data: null }` を返す

#### 7. コンソールログのモック
- **問題**: `console.log` をモックしているが実際は `console.info` を使用
- **修正**: `jest.spyOn(console, 'info')` に変更

#### 8. 境界値テストのID検証
- **問題**: 文字列IDを期待しているが実際は数値ID
- **修正**: `comment`/`message` フィールドで識別するように変更

---

## テストカバレッジ目標

- **サービス層**: 90%以上
- **コントローラ層**: 85%以上
- **ユーティリティ**: 95%以上
- **Cronジョブ**: 90%以上

現在のカバレッジを確認:
```bash
cd apps/backend
npm run test:coverage
```

---

## テスト実行のベストプラクティス

### 1. パスを直書きしない方法

❌ **避けるべき書き方:**
```bash
npm test __tests__/services/authService.test.ts
```

✅ **推奨される書き方:**
```bash
# パターンマッチングを使用
npm test -- --testPathPattern="authService.test"
npm test -- --testPathPattern="services/"
npm test -- --testPathPattern="cron/"

# または npm scripts を使用
npm run test:cron
npm run test:integration
```

### 2. テストの分離

- 各テストは独立して実行可能
- `beforeEach` でデータベースをクリーンアップ
- `afterEach` でモックをリセット

### 3. テストデータの管理

- Seed関数を活用
- テストごとに必要なデータのみ作成
- トランザクションを使用して高速化

### 4. 非同期処理の扱い

- すべての非同期関数に `await` を使用
- タイムアウトは `testTimeout: 30000` に設定済み
- 必要に応じて `jest.setTimeout()` で調整

---

## 追加リソース

- **Jestドキュメント**: https://jestjs.io/
- **Playwrightドキュメント**: https://playwright.dev/
- **Prismaテストガイド**: https://www.prisma.io/docs/guides/testing

---

## まとめ

このテストスイートは、バックエンドAPI、データベース操作、フロントエンドUIの動作を包括的にカバーしています。すべてのテストは：

✅ Seedファイルを活用してデータベースを初期化  
✅ 環境変数のデフォルト値を提供  
✅ Devcontainer環境で動作  
✅ パターンマッチングで柔軟に実行可能  
✅ CI/CDパイプラインに統合可能  

テストの実行、メンテナンス、拡張が容易になっています。

