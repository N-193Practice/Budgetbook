# Database Seeding Documentation

このディレクトリには、データベースの初期データを作成するための seed ファイルが含まれる。

## ファイル構成

### 主要ファイル

- `seed.ts` - マスターデータ専用 seed（Type, Category）
- `seedIntegrated.ts` - 統合 seed ファイル（推奨）
- `seedUser.ts` - ユーザーデータ専用 seed
- `seedBudgetbook.ts` - 家計簿データ専用 seed
- `seedDeleteUser.ts` - ユーザー削除用 seed

## 使用方法

### 統合ファイル実行

```bash
npm run prisma:seed:dev:integrated
```

### 個別実行

```bash
# マスターデータのみ（seed.ts）はPrismaコマンドで対応可

# ユーザーデータのみ作成（既存のマスターデータが必要）
npm run prisma:seed:dev:user

# 家計簿データのみ作成（既存のユーザーとカテゴリが必要）
npm run prisma:seed:dev:budgetbook

# ユーザー削除
npm run prisma:seed:dev:deleteuser
```

## ファイルの役割

### seed.ts

- **機能**: マスターデータの投入（Type, Category）
- **依存関係**: なし

### seedIntegrated.ts

- **機能**: データのリセット（User,Budgetbook）とテストデータの投入（User,Budgetbook）
- **依存関係**: seedUser.ts, seedBudgetbook.ts

### seedUser.ts

- **機能**: テストユーザーデータの作成
- **依存関係**: なし（ただし、統合 seed から呼び出される）

### seedBudgetbook.ts

- **機能**: テスト家計簿データの作成
- **依存関係**: 既存のユーザーとカテゴリが必要

## 実行順序（統合 seed）

`seedIntegrated.ts`は以下の順序で実行されます：

1. **データ削除**

   - BudgetBook（外部キーを持つテーブル）
   - User

2. **シーケンスリセット**

   - User_id_seq
   - BudgetBook_id_seq

3. **ユーザーデータ作成**

   - admin1, admin2, admin3, admin4, admin5

4. **家計簿データ作成**
   - 各ユーザーのテストデータ（8 つのデータセット）

## トラブルシューティング

### 問題：データが削除されない

**解決方法：**

```bash
# データベースを完全にリセット
npx prisma migrate reset
npm run prisma:seed:dev:integrated
```

# ユーザーデータのパスワードについて

ユーザー名 + dayo 　がパスワード
