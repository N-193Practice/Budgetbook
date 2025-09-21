# テスト単位での DB 確認コマンド操作ガイド

## 概要

定期処理テストにおいて、`describe`内の各`test`単位で DB を確認するためのコマンド操作手順を説明。

## 基本的なコマンド操作パターン

### 1. 特定のテストケースのみ実行

```bash
# 特定のdescribeブロック内のテストのみ実行
cd /Users/nakamuraikumi/Desktop/budgetbook/apps/backend
npm test -- --testNamePattern="正常終了：家計簿・ログ有"

# 複数のテストケースを指定
npm test -- --testNamePattern="正常終了|境界値テスト"
```

### 2. テストファイル単位での実行

```bash
# handleschedule.test.ts全体を実行
npm test -- handleschedule.test.ts

# budgetbookService.test.ts全体を実行
npm test -- budgetbookService.test.ts

# deletelogService.test.ts全体を実行
npm test -- deletelogService.test.ts
```

### 3. describe ブロック単位での実行

```bash
# 特定のdescribeブロックのみ実行
npm test -- --testNamePattern="handleschedule.*正常終了"
npm test -- --testNamePattern="handleschedule.*境界値テスト"
npm test -- --testNamePattern="handleschedule.*エラーハンドリング"
npm test -- --testNamePattern="handleschedule.*トランザクション処理"
```

## 実用的な DB 確認コマンド例

### 1. 正常系テストの DB 確認

```bash
# 正常終了テストのみ実行してDB確認
npm test -- --testNamePattern="正常終了.*家計簿.*ログ有"

# 実行後にDBを直接確認
npx prisma studio
# または
npx prisma db seed
```

### 2. 境界値テストの DB 確認

```bash
# 境界値テストのみ実行
npm test -- --testNamePattern="境界値テスト"

# テスト実行後にDB状態を確認
npx prisma db seed --preview-feature
```

### 3. 大量データテストの DB 確認

```bash
# 大量データテストのみ実行
npm test -- --testNamePattern="大量データ.*300件"

# 実行後にDB件数を確認
npx prisma db execute --stdin
# SELECT COUNT(*) FROM budgetBook;
# SELECT COUNT(*) FROM deleteLog;
```

## DB 確認のための追加コマンド

### 1. テスト実行前の DB 状態確認

```bash
# テスト実行前のDB状態を確認
npx prisma db execute --stdin << EOF
SELECT COUNT(*) as budget_count FROM budgetBook;
SELECT COUNT(*) as log_count FROM deleteLog;
SELECT COUNT(*) as user_count FROM user;
EOF
```

### 2. テスト実行後の DB 状態確認

```bash
# テスト実行後のDB状態を確認
npx prisma db execute --stdin << EOF
-- 残存データの確認
SELECT COUNT(*) as remaining_budget FROM budgetBook
WHERE occurred_date >= DATE_SUB(NOW(), INTERVAL 1 YEAR);

SELECT COUNT(*) as remaining_log FROM deleteLog
WHERE created_at >= DATE_SUB(NOW(), INTERVAL 1 YEAR);

-- 削除されたデータの確認（ログから）
SELECT * FROM deleteLog
WHERE message LIKE '%削除件数%'
ORDER BY created_at DESC LIMIT 5;
EOF
```

### 3. 特定のテストケース実行 + DB 確認

```bash
# 1. 特定テスト実行
npm test -- --testNamePattern="正常終了.*家計簿.*ログ有" --verbose

# 2. 実行後にDB確認
npx prisma studio --port 5556

# 3. または直接SQLで確認
npx prisma db execute --stdin << EOF
SELECT
  'BudgetBook' as table_name,
  COUNT(*) as total_count,
  COUNT(CASE WHEN occurred_date < DATE_SUB(NOW(), INTERVAL 1 YEAR) THEN 1 END) as old_count,
  COUNT(CASE WHEN occurred_date >= DATE_SUB(NOW(), INTERVAL 1 YEAR) THEN 1 END) as recent_count
FROM budgetBook
UNION ALL
SELECT
  'DeleteLog' as table_name,
  COUNT(*) as total_count,
  COUNT(CASE WHEN created_at < DATE_SUB(NOW(), INTERVAL 1 YEAR) THEN 1 END) as old_count,
  COUNT(CASE WHEN created_at >= DATE_SUB(NOW(), INTERVAL 1 YEAR) THEN 1 END) as recent_count
FROM deleteLog;
EOF
```

## 効率的な DB 確認ワークフロー

### 1. テスト実行 + DB 確認の一連の流れ

`test_and_verify.sh` スクリプトを作成：

```bash
#!/bin/bash
# test_and_verify.sh

echo "=== テスト実行 ==="
npm test -- --testNamePattern="$1" --verbose

echo "=== DB状態確認 ==="
npx prisma db execute --stdin << EOF
SELECT
  'BudgetBook' as table_name,
  COUNT(*) as total_count
FROM budgetBook
UNION ALL
SELECT
  'DeleteLog' as table_name,
  COUNT(*) as total_count
FROM deleteLog;
EOF

echo "=== Prisma Studio起動 ==="
npx prisma studio --port 5556 &
```

### 2. 使用例

```bash
# 正常終了テストの実行とDB確認
./test_and_verify.sh "正常終了.*家計簿.*ログ有"

# 境界値テストの実行とDB確認
./test_and_verify.sh "境界値テスト"

# 大量データテストの実行とDB確認
./test_and_verify.sh "大量データ.*300件"
```

## デバッグ用の詳細確認コマンド

### 1. テスト実行時の詳細ログ

```bash
# 詳細ログ付きでテスト実行
npm test -- --testNamePattern="正常終了.*家計簿.*ログ有" --verbose --no-coverage

# テスト実行後にDBの詳細状態を確認
npx prisma db execute --stdin << EOF
-- 削除前後のデータ件数比較
SELECT
  'Before Test' as phase,
  COUNT(*) as budget_count
FROM budgetBook
WHERE comment LIKE '%削除対象%'
UNION ALL
SELECT
  'After Test' as phase,
  COUNT(*) as budget_count
FROM budgetBook
WHERE comment LIKE '%削除対象%';
EOF
```

### 2. 特定のテストケースの DB 状態を段階的に確認

```bash
# テスト実行前にDB状態を保存
npx prisma db execute --stdin << EOF > before_test.txt
SELECT COUNT(*) as budget_count FROM budgetBook;
SELECT COUNT(*) as log_count FROM deleteLog;
EOF

# テスト実行
npm test -- --testNamePattern="正常終了.*家計簿.*ログ有"

# テスト実行後にDB状態を確認
npx prisma db execute --stdin << EOF > after_test.txt
SELECT COUNT(*) as budget_count FROM budgetBook;
SELECT COUNT(*) as log_count FROM deleteLog;
EOF

# 前後の状態を比較
diff before_test.txt after_test.txt
```

## テストケース別の DB 確認例

### 1. 正常終了テストの DB 確認

```bash
# テスト実行
npm test -- --testNamePattern="正常終了.*家計簿.*ログ有"

# 確認内容：
# - 1年以上前のデータが削除されている
# - 1年以内のデータが保持されている
# - 削除件数ログが正しく出力されている

# DB確認SQL
npx prisma db execute --stdin << EOF
SELECT
  '削除対象データ（1年以上前）' as category,
  COUNT(*) as count
FROM budgetBook
WHERE occurred_date < DATE_SUB(NOW(), INTERVAL 1 YEAR)
UNION ALL
SELECT
  '保持対象データ（1年以内）' as category,
  COUNT(*) as count
FROM budgetBook
WHERE occurred_date >= DATE_SUB(NOW(), INTERVAL 1 YEAR);
EOF
```

### 2. 境界値テストの DB 確認

```bash
# テスト実行
npm test -- --testNamePattern="境界値テスト"

# 確認内容：
# - ちょうど1年前のデータが削除されている
# - 1年前より1日新しいデータが保持されている

# DB確認SQL
npx prisma db execute --stdin << EOF
SELECT
  '境界値データ（1年前）' as category,
  COUNT(*) as count
FROM budgetBook
WHERE comment LIKE '%ちょうど1年前%'
UNION ALL
SELECT
  '境界値データ（1年前より1日新しい）' as category,
  COUNT(*) as count
FROM budgetBook
WHERE comment LIKE '%1年前より1日新しい%';
EOF
```

### 3. 大量データテストの DB 確認

```bash
# テスト実行
npm test -- --testNamePattern="大量データ.*300件"

# 確認内容：
# - 300件のデータが正しく削除されている
# - 処理時間が許容範囲内である

# DB確認SQL
npx prisma db execute --stdin << EOF
SELECT
  '大量データ（削除対象）' as category,
  COUNT(*) as count
FROM budgetBook
WHERE comment LIKE '%大量データ%'
UNION ALL
SELECT
  '削除後の残存データ' as category,
  COUNT(*) as count
FROM budgetBook;
EOF
```

## トラブルシューティング

### 1. テストが実行されない場合

```bash
# Jestの設定確認
npm test -- --listTests

# 特定のテストファイルの存在確認
ls -la __tests__/cron/

# テストパターンの確認
npm test -- --testNamePattern=".*" --verbose
```

### 2. DB 接続エラーの場合

```bash
# Prismaクライアントの再生成
npx prisma generate

# DB接続の確認
npx prisma db push

# 環境変数の確認
cat .env
```

### 3. テストデータが正しく作成されない場合

```bash
# テストデータの手動作成
npm run prisma:seed:dev
npm run prisma:seed:dev:log

# 既存データの確認
npx prisma studio
```

## まとめ

テスト単位での DB 確認は以下の手順で実行：

1. **`--testNamePattern`** で特定のテストケースのみ実行
2. **`npx prisma studio`** で GUI で DB 状態を確認
3. **`npx prisma db execute`** で SQL で DB 状態を直接確認
4. **シェルスクリプト** でテスト実行と DB 確認を自動化

これにより、効率的にテスト単位での DB 確認が可能になる。
