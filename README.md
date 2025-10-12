# 💰 - 家計簿管理アプリケーション

## 🚀 プロジェクト概要

**BudgetBook**は、モダンなWeb技術スタックを使用して構築された家計簿管理アプリケーションです。ユーザーは直感的なインターフェースで収支を管理し、視覚的なダッシュボードで家計の状況を把握できます。

### ✨ 主な機能

- 🔐 **セキュアな認証システム** - JWT認証による安全なログイン
- 📊 **インタラクティブなダッシュボード** - 円グラフとカレンダーで家計を可視化
- 💳 **収支管理** - 収入・支出の詳細な記録と管理
- 📱 **レスポンシブデザイン** - モバイル・デスクトップ対応
- 🎨 **モダンなUI/UX** - Tailwind CSSによるデザイン
- 🔄 **リアルタイム更新** - データの即座な反映

## 🏗️ 技術スタック

### フロントエンド
- **React 18** - モダンなUIライブラリ
- **TypeScript** - 型安全性の確保
- **Vite** - 高速なビルドツール
- **Tailwind CSS** - ユーティリティファーストCSS
- **Axios** - HTTP通信ライブラリ
- **React Router** - クライアントサイドルーティング

### バックエンド
- **Node.js** - JavaScriptランタイム
- **Express.js** - Webアプリケーションフレームワーク
- **TypeScript** - 型安全性の確保
- **JWT** - 認証トークン
- **Prisma** - モダンなORM
- **PostgreSQL** - リレーショナルデータベース

### インフラ・デプロイ
- **Vercel** - サーバーレスデプロイメント
- **Supabase** - PostgreSQLデータベースホスティング
- **Docker** - 開発環境のコンテナ化

## 🎯 アーキテクチャの特徴

### モノレポ構成
```
├── apps/
│   ├── frontend/     # React フロントエンド
│   └── backend/      # Express.js バックエンド
├── packages/
│   └── shared/       # 共通型定義・ユーティリティ
└── vercel.json       # デプロイ設定
```

### セキュリティ
- **JWT認証** - セッションベース認証からJWT認証への移行
- **CORS設定** - 適切なオリジン制限
- **環境変数管理** - 機密情報の安全な管理
- **入力検証** - Zodによる型安全なバリデーション

### パフォーマンス
- **サーバーレスアーキテクチャ** - Vercel Functions
- **データベース最適化** - Prismaによる効率的なクエリ
- **フロントエンド最適化** - Viteによる高速ビルド
- **レスポンシブデザイン** - モバイルファーストアプローチ

## 🚀 デプロイメント

### 本番環境
- **フロントエンド**: [Vercel](https://budgetbook-frontend.vercel.app)
- **バックエンド**: [Vercel](https://budgetbook-backend.vercel.app)
- **データベース**: Supabase PostgreSQL

### 開発環境
```bash
# 依存関係のインストール
npm install

# 開発サーバーの起動
npm run dev

# データベースマイグレーション
cd apps/backend && npm run prisma:deploy

# テスト実行
npm run test:all
```

## 🧪 テスト

このプロジェクトは包括的なテストスイートを備えています。

### テストの種類
- **Backend単体テスト (Jest)** - Services、Utils、Controllers、Middleware
- **Shared Packageテスト (Jest)** - 共通ユーティリティと型
- **Frontend E2Eテスト (Playwright)** - ブラウザ自動化テスト

### クイックスタート

#### Devcontainer環境の場合
```bash
# 🚀 3ステップで実行
# 詳細は QUICKSTART_DEVCONTAINER.md を参照
cd apps/backend
npx prisma migrate deploy
npm test
```

#### ローカル環境の場合
```bash
# テストデータベースのセットアップ
createdb budgetbook_test

# テスト実行
npm run test:all
```

### 詳細ドキュメント
- 📖 [TEST_README.md](./TEST_README.md) - テスト全般の詳細ガイド
- 🐳 [DEVCONTAINER_TEST_SETUP.md](./DEVCONTAINER_TEST_SETUP.md) - Devcontainer環境の設定
- 🚀 [QUICKSTART_DEVCONTAINER.md](./QUICKSTART_DEVCONTAINER.md) - 最短手順ガイド

### テストカバレッジ
```bash
cd apps/backend
npm run test:coverage
```

カバレッジレポートは `apps/backend/coverage/` に生成されます。

## 📊 プロジェクトの技術的ハイライト

### 🔧 技術的課題の解決
1. **認証システムの移行** - セッションベースからJWT認証への完全移行
2. **サーバーレス対応** - Vercel Functions環境での最適化
3. **型安全性の確保** - TypeScript + Prisma + Zodによる完全な型安全性
4. **モノレポ管理** - 効率的なコード共有と依存関係管理

### 🎨 UI/UXの特徴
- **直感的なナビゲーション** - ユーザーフレンドリーなインターフェース
- **データ可視化** - 円グラフとカレンダーによる直感的なデータ表示
- **レスポンシブデザイン** - あらゆるデバイスでの最適な表示
- **アクセシビリティ** - ユーザビリティを考慮した設計

### 🔒 セキュリティ対策
- **認証の強化** - JWTトークンによる安全な認証
- **データ保護** - 適切な暗号化とセキュリティヘッダー
- **入力検証** - 包括的なバリデーション機能
- **エラーハンドリング** - 適切なエラー処理とログ管理

## 🛠️ 開発体験

### コード品質
- **ESLint + Prettier** - 一貫したコードスタイル
- **TypeScript** - コンパイル時エラー検出
- **Jest** - 包括的なテストカバレッジ
- **Prisma** - 型安全なデータベース操作

### 開発効率
- **ホットリロード** - 高速な開発サイクル
- **型推論** - IDE支援による効率的な開発
- **モジュラー設計** - 再利用可能なコンポーネント
- **API設計** - RESTful APIの実装

## 📈 今後の展望

### 機能拡張
- 📱 **PWA対応** - オフライン機能の追加
- 🔔 **通知機能** - 支出アラート
- 📊 **高度な分析** - 機械学習による支出予測
- 🌐 **多言語対応** - 国際化対応

### 技術的改善
- ⚡ **パフォーマンス最適化** - さらなる高速化
- 🔒 **セキュリティ強化** - 追加のセキュリティ機能
- 📱 **モバイルアプリ** - React Nativeでのネイティブアプリ開発
- 🤖 **CI/CD** - 自動化されたデプロイメント

---

