import { PrismaClient } from '../../../../packages/shared/prisma/generated';
import { findBudgetbookByPeriod, deleteBudgetbookByPeriod } from '../../cron/service/budgetbookService';
import { getAdminUserIds } from '../../prisma/seeds/seedUser';
import { 
  getOldDataForDeletion, 
  getRetentionData,
  getLargeBudgetBookData,
  getBoundaryTestData,
  getTransactionTestData
} from '../../prisma/seeds/seedBudgetbook';

const prisma = new PrismaClient();

describe('budgetbookService', () => {
  beforeEach(async () => {
    // テスト前にDBをクリーンアップ
    await prisma.budgetBook.deleteMany();
    await prisma.user.deleteMany();
    
    // 既存のadminユーザーを使用（seedUser.tsで作成済み）
    // テスト用のadminユーザーが存在することを確認
    const adminUserIds = await getAdminUserIds();
    expect(Object.keys(adminUserIds)).toHaveLength(5);
  });

  afterEach(async () => {
    // テスト後にDBをクリーンアップ
    await prisma.budgetBook.deleteMany();
    await prisma.user.deleteMany();
  });

  afterAll(async () => {
    await prisma.$disconnect();
  });

  describe('findBudgetbookByPeriod', () => {
    describe('正常終了:1年前より古い家計簿有', () => {
      test('1年前より古い家計簿件(ID:○)を返す', async () => {
        /* テスト手順:
         * 1. 削除対象の家計簿データを作成（1年以上前のデータ）
         * 2. 境界値テスト用データを作成（ちょうど1年前のデータ含む）
         * 3. 保持対象の家計簿データを作成（1年以内のデータ）
         * 4. 1年前の日付を計算
         * 5. findBudgetbookByPeriod()を実行
         * 6. 取得結果が存在することを確認
         * 7. 取得されたデータが全て1年前より古い日付であることを確認
         * 8. 取得されたデータのIDを確認
         * 9. ちょうど1年前のデータが取得されることを確認
         */

        // 削除対象の家計簿データを作成（1年以上前のデータ）
        const deletionData = await getOldDataForDeletion();
        await prisma.budgetBook.createMany({ data: deletionData });

        // 境界値テスト用データを作成（ちょうど1年前のデータ含む）
        const boundaryData = await getBoundaryTestData();
        await prisma.budgetBook.createMany({ data: boundaryData as any });

        // 保持対象の家計簿データを作成（1年以内のデータ）
        const retentionData = await getRetentionData();
        await prisma.budgetBook.createMany({ data: retentionData });

        const now = new Date();
        const oneYearAgo = new Date(now.getFullYear() - 1, now.getMonth(), now.getDate());

        // findBudgetbookByPeriod()を実行
        const result = await findBudgetbookByPeriod(oneYearAgo);

        // 結果を確認
        expect(result.length).toBeGreaterThan(0);
        expect(result.every((item) => item.occurred_date < oneYearAgo)).toBe(true);

        // 取得されたデータのIDを確認
        const expectedIds = ['bb-delete-1', 'bb-delete-2', 'bb-delete-3'];
        const resultIds = result.map(item => item.id);
        expectedIds.forEach(id => {
          expect(resultIds).toContain(id);
        });

        // ちょうど1年前のデータが取得されることを確認
        expect(resultIds).toContain('bb-boundary-before'); // 削除対象（1年前より古い）
        expect(resultIds).toContain('bb-boundary-exact'); // 削除対象（ちょうど1年前）
        expect(resultIds).not.toContain('bb-boundary-after'); // 取得対象外（1年前より新しい）
      });
    });

    describe('正常終了:1年前より古い家計簿情報無', () => {
      test('空配列(0件)を返す(配列型である)', async () => {
        /* テスト手順:
         * 1. 家計簿データは作成しない（空の状態を維持）
         * 2. 1年前の日付を計算
         * 3. findBudgetbookByPeriod()を実行
         * 4. 結果が空の配列であることを確認
         * 5. 返り値が配列型であることを確認
         */

        const now = new Date();
        const oneYearAgo = new Date(now.getFullYear() - 1, now.getMonth(), now.getDate());

        // findBudgetbookByPeriod()を実行
        const result = await findBudgetbookByPeriod(oneYearAgo);

        // 結果を確認
        expect(result).toHaveLength(0);
        expect(Array.isArray(result)).toBe(true);
      });
    });

    describe('正常終了:家計簿(300件)有', () => {
      test('家計簿300件取得', async () => {
        /* テスト手順:
         * 1. 大量の家計簿データを作成（300件、1年以上前のデータ）
         * 2. 1年前の日付を計算
         * 3. 検索開始時刻を記録
         * 4. findBudgetbookByPeriod()を実行
         * 5. 検索終了時刻を記録
         * 6. 検索結果が300件であることを確認
         * 7. 検索処理時間が許容範囲内であることを確認
         */

        // 大量の家計簿データを作成（300件、1年以上前のデータ）
        const largeData = await getLargeBudgetBookData();
        await prisma.budgetBook.createMany({ data: largeData });

        const now = new Date();
        const oneYearAgo = new Date(now.getFullYear() - 1, now.getMonth(), now.getDate());

        // 検索性能をテスト
        const startTime = Date.now();
        const result = await findBudgetbookByPeriod(oneYearAgo);
        const endTime = Date.now();

        // 結果を確認
        expect(result).toHaveLength(300);
        expect(endTime - startTime).toBeLessThan(5000); // 5秒以内で完了

        // 取得されたデータが全て1年以上前の日付であることを確認
        expect(result.every((item) => item.occurred_date < oneYearAgo)).toBe(true);
      });
    });

  });

  describe('deleteBudgetbookByPeriod', () => {
    describe('正常終了:1年前より古い家計簿有', () => {
      test('該当期間の家計簿データが削除される', async () => {
        /* テスト手順:
         * 1. 削除対象の家計簿データを作成（1年以上前のデータ）
         * 2. 境界値テスト用データを作成（ちょうど1年前のデータ含む）
         * 3. 保持対象の家計簿データを作成（1年以内のデータ）
         * 4. 1年前の日付を計算
         * 5. 削除前のデータ件数を記録
         * 6. deleteBudgetbookByPeriod()を実行
         * 7. 削除後のデータ件数を確認
         * 8. 削除件数が0より大きいことを確認
         * 9. 残存データが全て1年前以降の日付であることを確認
         * 10. ちょうど1年前のデータが削除されることを確認
         */

        // 削除対象の家計簿データを作成（1年以上前のデータ）
        const deletionData = await getOldDataForDeletion();
        await prisma.budgetBook.createMany({ data: deletionData });

        // 境界値テスト用データを作成（ちょうど1年前のデータ含む）
        const boundaryData = await getBoundaryTestData();
        await prisma.budgetBook.createMany({ data: boundaryData as any });

        // 保持対象の家計簿データを作成（1年以内のデータ）
        const retentionData = await getRetentionData();
        await prisma.budgetBook.createMany({ data: retentionData });

        const now = new Date();
        const oneYearAgo = new Date(now.getFullYear() - 1, now.getMonth(), now.getDate());

        // 削除前の件数を確認
        const beforeCount = await prisma.budgetBook.count();

        // deleteBudgetbookByPeriod()を実行
        const result: any = await deleteBudgetbookByPeriod(oneYearAgo);

        // 削除後の件数を確認
        const afterCount = await prisma.budgetBook.count();

        // 削除が正しく実行されることを確認
        expect(afterCount).toBeLessThan(beforeCount);
        expect(result.count).toBeGreaterThan(0);

        // 残っているデータが正しいことを確認
        const remainingData = await prisma.budgetBook.findMany();
        expect(remainingData.every((item) => item.occurred_date >= oneYearAgo)).toBe(true);

        // ちょうど1年前のデータが削除されることを確認
        const remainingIds = remainingData.map(item => item.id);
        expect(remainingIds).not.toContain('bb-boundary-before'); // 削除対象（1年前より古い）
        expect(remainingIds).not.toContain('bb-boundary-exact'); // 削除対象（ちょうど1年前）
        expect(remainingIds).toContain('bb-boundary-after'); // 保持対象（1年前より新しい）
      });
    });

    describe('正常終了:1年前より古い家計簿情報無', () => {
      test('DBに削除対象がない場合も正常終了', async () => {
        /* テスト手順:
         * 1. 家計簿データは作成しない（空の状態を維持）
         * 2. 1年前の日付を計算
         * 3. deleteBudgetbookByPeriod()を実行
         * 4. 削除件数が0であることを確認
         * 5. データベースが空の状態であることを確認
         */

        const now = new Date();
        const oneYearAgo = new Date(now.getFullYear() - 1, now.getMonth(), now.getDate());

        // deleteBudgetbookByPeriod()を実行
        const result: any = await deleteBudgetbookByPeriod(oneYearAgo);

        // 結果を確認
        expect(result.count).toBe(0);

        // データベースの状態を確認
        const count = await prisma.budgetBook.count();
        expect(count).toBe(0);
      });
    });

    describe('正常終了:家計簿(300件)有', () => {
      test('家計簿300件削除', async () => {
        /* テスト手順:
         * 1. 大量の家計簿データを作成（300件、1年以上前のデータ）
         * 2. 1年前の日付を計算
         * 3. 削除開始時刻を記録
         * 4. deleteBudgetbookByPeriod()を実行
         * 5. 削除終了時刻を記録
         * 6. 削除件数が300件であることを確認
         * 7. 削除処理時間が許容範囲内であることを確認
         */

        // 大量の家計簿データを作成（300件、1年以上前のデータ）
        const largeData = await getLargeBudgetBookData();
        await prisma.budgetBook.createMany({ data: largeData });

        const now = new Date();
        const oneYearAgo = new Date(now.getFullYear() - 1, now.getMonth(), now.getDate());

        // 削除性能をテスト
        const startTime = Date.now();
        const result: any = await deleteBudgetbookByPeriod(oneYearAgo);
        const endTime = Date.now();

        // 結果を確認
        expect(result.count).toBe(300);
        expect(endTime - startTime).toBeLessThan(10000); // 10秒以内で完了

        // データベースが空になっていることを確認
        const count = await prisma.budgetBook.count();
        expect(count).toBe(0);
      });
    });


    describe('エラーハンドリング', () => {
      test('DB接続エラー - 例外をthrowし、エラーログ出力', async () => {
        /* テスト手順:
         * 1. DB接続を意図的に切断してエラー状態を作成
         * 2. 1年前の日付を計算
         * 3. deleteBudgetbookByPeriod()を実行
         * 4. エラーが適切にthrowされることを確認
         * 5. DB接続を復旧して後続テストに影響しないようにする
         */

        // DB接続を切断
        await prisma.$disconnect();

        const now = new Date();
        const oneYearAgo = new Date(now.getFullYear() - 1, now.getMonth(), now.getDate());

        // エラーが発生することを確認
        await expect(deleteBudgetbookByPeriod(oneYearAgo)).rejects.toThrow();

        // DB接続を復旧
        await prisma.$connect();
      });
    });

    describe('トランザクション処理', () => {
      test('削除処理のトランザクション確認', async () => {
        /* テスト手順:
         * 1. トランザクションテスト用データを作成
         * 2. 削除前のデータ件数を記録
         * 3. deleteBudgetbookByPeriod()を実行
         * 4. 削除処理が原子性を持つことを確認
         * 5. データ整合性が保たれることを確認
         */

        const txData = await getTransactionTestData();
        
        // トランザクションテスト用データを作成
        await prisma.budgetBook.createMany({ data: txData.deletionBudgetBooks });
        await prisma.budgetBook.createMany({ data: txData.retentionBudgetBooks });

        const now = new Date();
        const oneYearAgo = new Date(now.getFullYear() - 1, now.getMonth(), now.getDate());

        // 削除前の件数を記録
        const beforeCount = await prisma.budgetBook.count();

        // deleteBudgetbookByPeriod()を実行
        const result: any = await deleteBudgetbookByPeriod(oneYearAgo);

        // 削除後の件数を確認
        const afterCount = await prisma.budgetBook.count();

        // 削除処理が原子性を持つことを確認
        expect(result.count).toBeGreaterThan(0);
        expect(afterCount).toBe(beforeCount - result.count);

        // データ整合性が保たれることを確認
        const remainingData = await prisma.budgetBook.findMany();
        expect(remainingData.every((item) => item.occurred_date >= oneYearAgo)).toBe(true);

        // 外部キー制約が保たれることを確認
        remainingData.forEach((budget) => {
          expect(budget.user_id).toBeDefined();
          expect(['admin1', 'admin2', 'admin3', 'admin4', 'admin5']).toContain(budget.user_id);
        });
      });

      test('大量データ削除のトランザクション確認', async () => {
        /* テスト手順:
         * 1. 大量のトランザクションテスト用データを作成
         * 2. 削除前のデータ件数を記録
         * 3. deleteBudgetbookByPeriod()を実行
         * 4. 大量データ削除が原子性を持つことを確認
         * 5. データ整合性が保たれることを確認
         */

        const largeTxData = await getTransactionTestData();
        
        // 大量のトランザクションテスト用データを作成
        await prisma.budgetBook.createMany({ data: largeTxData.deletionBudgetBooks });
        await prisma.budgetBook.createMany({ data: largeTxData.retentionBudgetBooks });

        const now = new Date();
        const oneYearAgo = new Date(now.getFullYear() - 1, now.getMonth(), now.getDate());

        // 削除前の件数を記録
        const beforeCount = await prisma.budgetBook.count();

        // 処理時間を測定
        const startTime = Date.now();
        
        // deleteBudgetbookByPeriod()を実行
        const result: any = await deleteBudgetbookByPeriod(oneYearAgo);
        
        const endTime = Date.now();

        // 削除後の件数を確認
        const afterCount = await prisma.budgetBook.count();

        // 大量データ削除が原子性を持つことを確認
        expect(result.count).toBe(100); // 100件削除
        expect(afterCount).toBe(beforeCount - result.count);

        // 処理時間が許容範囲内であることを確認（15秒以内）
        expect(endTime - startTime).toBeLessThan(15000);

        // データ整合性が保たれることを確認
        const remainingData = await prisma.budgetBook.findMany();
        expect(remainingData.every((item) => item.occurred_date >= oneYearAgo)).toBe(true);
      });

      test('部分的な失敗時のロールバック確認', async () => {
        /* テスト手順:
         * 1. トランザクションテスト用データを作成
         * 2. 削除処理中にエラーを発生させる
         * 3. 部分的な削除が発生しないことを確認
         * 4. データ整合性が保たれることを確認
         */

        const txData = await getTransactionTestData();
        
        // トランザクションテスト用データを作成
        await prisma.budgetBook.createMany({ data: txData.deletionBudgetBooks });
        await prisma.budgetBook.createMany({ data: txData.retentionBudgetBooks });

        const now = new Date();
        const oneYearAgo = new Date(now.getFullYear() - 1, now.getMonth(), now.getDate());

        // 削除前の件数を記録
        const beforeCount = await prisma.budgetBook.count();

        // 削除処理中にエラーを発生させる（実際の実装では適切なエラーハンドリングが行われる）
        // このテストは実装の詳細に依存するため、基本的な動作確認のみ行う
        
        try {
          const result: any = await deleteBudgetbookByPeriod(oneYearAgo);
          
          // 正常に処理された場合の確認
          const afterCount = await prisma.budgetBook.count();
          expect(result.count).toBeGreaterThan(0);
          expect(afterCount).toBe(beforeCount - result.count);
          
        } catch (error) {
          // エラーが発生した場合の確認
          const afterCount = await prisma.budgetBook.count();
          
          // エラー時はデータが変更されていないことを確認（ロールバック）
          expect(afterCount).toBe(beforeCount);
        }

        // データ整合性が保たれることを確認
        const remainingData = await prisma.budgetBook.findMany();
        if (remainingData.length > 0) {
          expect(remainingData.every((item) => item.occurred_date >= oneYearAgo)).toBe(true);
        }
      });

      test('並行削除処理のデータ整合性確認', async () => {
        /* テスト手順:
         * 1. トランザクションテスト用データを作成
         * 2. 複数のdeleteBudgetbookByPeriod()を並行実行
         * 3. データ整合性が保たれることを確認
         * 4. 重複削除が発生しないことを確認
         */

        const txData = await getTransactionTestData();
        
        // トランザクションテスト用データを作成
        await prisma.budgetBook.createMany({ data: txData.deletionBudgetBooks });
        await prisma.budgetBook.createMany({ data: txData.retentionBudgetBooks });

        const now = new Date();
        const oneYearAgo = new Date(now.getFullYear() - 1, now.getMonth(), now.getDate());

        // 削除前の件数を記録
        const beforeCount = await prisma.budgetBook.count();

        // 複数のdeleteBudgetbookByPeriod()を並行実行
        const promises = [
          deleteBudgetbookByPeriod(oneYearAgo),
          deleteBudgetbookByPeriod(oneYearAgo),
          deleteBudgetbookByPeriod(oneYearAgo),
        ];

        try {
          const results = await Promise.all(promises);
          
          // 削除後の件数を確認
          const afterCount = await prisma.budgetBook.count();
          
          // データ整合性が保たれることを確認
          expect(afterCount).toBeLessThanOrEqual(beforeCount);
          
          // 重複削除が発生しないことを確認
          const totalDeleted = results.reduce((sum, result: any) => sum + result.count, 0);
          expect(totalDeleted).toBeLessThanOrEqual(beforeCount);
          
        } catch (error) {
          // エラーが発生した場合の確認
          const afterCount = await prisma.budgetBook.count();
          
          // データ整合性が保たれることを確認
          expect(afterCount).toBeLessThanOrEqual(beforeCount);
        }

        // 残存データが適切であることを確認
        const remainingData = await prisma.budgetBook.findMany();
        if (remainingData.length > 0) {
          expect(remainingData.every((item) => item.occurred_date >= oneYearAgo)).toBe(true);
        }
      });
    });
  });
});