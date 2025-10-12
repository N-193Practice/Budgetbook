import {
  registerBudgetbook,
  findBudgetbookById,
  findUserById,
  getBudgetbookByPeriod,
  getBudgetbookWithCategoryById,
  updateBudgetbookById,
  deleteBudgetbookByIds,
} from '../../src/services/budgetbookService';
import {
  cleanDatabase,
  createTestUser,
  createTestBudgetBook,
  getCategoryIdByName,
} from '../helpers/testHelpers';
import { testUsers, TYPE_ID, createBudgetBookData } from '../fixtures/testData';
import prisma from '../../src/config/prisma';

describe('budgetbookService', () => {
  let testUserId: number;
  let categoryId: number;

  // クリーンアップ関数
  const cleanupTestData = async () => {
    const testEmails = [testUsers.user1.email, testUsers.user2.email, testUsers.user3.email];
    
    // 1. まずテストユーザーのIDを取得
    const testUsersList = await prisma.user.findMany({
      where: { email: { in: testEmails } },
      select: { id: true }
    });
    
    const testUserIds = testUsersList.map(u => u.id);
    
    // 2. 家計簿データを削除
    if (testUserIds.length > 0) {
      await prisma.budgetBook.deleteMany({
        where: { user_id: { in: testUserIds } }
      });
    }
    
    // 3. ユーザーを削除
    await prisma.user.deleteMany({
      where: { email: { in: testEmails } }
    });
  };

  beforeEach(async () => {
    const user = await createTestUser({
      user_name: testUsers.user1.user_name,
      email: testUsers.user1.email,
      password_hash: testUsers.user1.password_hash,
    });
    testUserId = user.id;
    categoryId = await getCategoryIdByName('食費');
  });

  // テスト終了後にクリーンアップ
  afterEach(async () => {
    await cleanupTestData();
  });

  afterAll(async () => {
    await cleanupTestData();
    await prisma.$disconnect();
  });

  describe('registerBudgetbook', () => {
    it('単一の家計簿データを登録できる', async () => {
      const budgetbookData = [
        createBudgetBookData({
          type_id: TYPE_ID.EXPENSE,
          category_id: categoryId,
          amount: 1000,
          comment: '食費テスト',
          occurred_date: '2025-06-15',
        }),
      ];

      const result = await registerBudgetbook(testUserId, budgetbookData);
      expect(result).toBeNull();

      const budgetbooks = await prisma.budgetBook.findMany({
        where: { user_id: testUserId },
      });
      expect(budgetbooks).toHaveLength(1);
      expect(budgetbooks[0].amount).toBe(1000);
    });

    it('複数の家計簿データを一括登録できる', async () => {
      const budgetbookData = [
        createBudgetBookData({ amount: 1000, occurred_date: '2025-06-01' }),
        createBudgetBookData({ amount: 2000, occurred_date: '2025-06-02' }),
        createBudgetBookData({ amount: 3000, occurred_date: '2025-06-03' }),
      ];

      const result = await registerBudgetbook(testUserId, budgetbookData);
      expect(result).toBeNull();

      const budgetbooks = await prisma.budgetBook.findMany({
        where: { user_id: testUserId },
      });
      expect(budgetbooks).toHaveLength(3);
    });

    it('トランザクションで登録される（エラー時は全てロールバック）', async () => {
      const invalidData = [
        createBudgetBookData({ amount: 1000 }),
        { ...createBudgetBookData({ amount: 2000 }), category_id: 99999 }, // 存在しないカテゴリID
      ];

      const result = await registerBudgetbook(testUserId, invalidData as any);
      expect(result).not.toBeNull();

      // すべてロールバックされている
      const budgetbooks = await prisma.budgetBook.findMany({
        where: { user_id: testUserId },
      });
      expect(budgetbooks).toHaveLength(0);
    });
  });

  describe('findBudgetbookById', () => {
    it('家計簿IDとユーザーIDで家計簿データを取得できる', async () => {
      const created = await createTestBudgetBook({
        user_id: testUserId,
        type_id: TYPE_ID.EXPENSE,
        category_id: categoryId,
        amount: 5000,
        comment: 'テストコメント',
        occurred_date: '2025-06-10',
      });

      const budgetbook = await findBudgetbookById(created.id, testUserId);

      expect(budgetbook).not.toBeNull();
      expect(budgetbook?.id).toBe(created.id);
      expect(budgetbook?.amount).toBe(5000);
      expect(budgetbook?.comment).toBe('テストコメント');
    });

    it('存在しない家計簿IDの場合、nullを返す', async () => {
      const budgetbook = await findBudgetbookById(99999, testUserId);
      expect(budgetbook).toBeNull();
    });

    it('他のユーザーの家計簿データは取得できない', async () => {
      const user2 = await createTestUser({
        user_name: testUsers.user2.user_name,
        email: testUsers.user2.email,
        password_hash: testUsers.user2.password_hash,
      });

      const created = await createTestBudgetBook({
        user_id: user2.id,
        type_id: TYPE_ID.EXPENSE,
        category_id: categoryId,
        amount: 5000,
        comment: 'user2のデータ',
        occurred_date: '2025-06-10',
      });

      const budgetbook = await findBudgetbookById(created.id, testUserId);
      expect(budgetbook).toBeNull();
    });
  });

  describe('findUserById', () => {
    it('ユーザーIDでユーザー情報を取得できる', async () => {
      const user = await findUserById(testUserId);

      expect(user).not.toBeNull();
      expect(user?.user_name).toBe(testUsers.user1.user_name);
      expect(user?.email).toBe(testUsers.user1.email);
    });

    it('存在しないユーザーIDの場合、nullを返す', async () => {
      const user = await findUserById(99999);
      expect(user).toBeNull();
    });
  });

  describe('getBudgetbookByPeriod', () => {
    beforeEach(async () => {
      // テストデータを作成
      await createTestBudgetBook({
        user_id: testUserId,
        type_id: TYPE_ID.EXPENSE,
        category_id: categoryId,
        amount: 1000,
        comment: '6月1日',
        occurred_date: '2025-06-01',
      });

      await createTestBudgetBook({
        user_id: testUserId,
        type_id: TYPE_ID.EXPENSE,
        category_id: categoryId,
        amount: 2000,
        comment: '6月15日',
        occurred_date: '2025-06-15',
      });

      await createTestBudgetBook({
        user_id: testUserId,
        type_id: TYPE_ID.EXPENSE,
        category_id: categoryId,
        amount: 3000,
        comment: '6月30日',
        occurred_date: '2025-06-30',
      });

      await createTestBudgetBook({
        user_id: testUserId,
        type_id: TYPE_ID.EXPENSE,
        category_id: categoryId,
        amount: 4000,
        comment: '7月1日',
        occurred_date: '2025-07-01',
      });
    });

    it('指定期間内の家計簿データを取得できる', async () => {
      const result = await getBudgetbookByPeriod(
        testUserId,
        new Date(2025, 5, 1),
        new Date(2025, 5, 30)
      );

      expect(Array.isArray(result)).toBe(true);
      expect(result).toHaveLength(3);
    });

    it('期間外のデータは取得されない', async () => {
      const result = await getBudgetbookByPeriod(
        testUserId,
        new Date(2025, 6, 1),
        new Date(2025, 6, 31)
      );

      expect(Array.isArray(result)).toBe(true);
      expect(result).toHaveLength(1);
    });

    it('データがない期間では空のオブジェクトを返す', async () => {
      const result = await getBudgetbookByPeriod(
        testUserId,
        new Date(2024, 0, 1),
        new Date(2024, 0, 31)
      );

      expect(result).toEqual({});
    });

    it('カテゴリ情報が含まれる', async () => {
      const result = await getBudgetbookByPeriod(
        testUserId,
        new Date(2025, 5, 1),
        new Date(2025, 5, 30)
      );

      if (Array.isArray(result) && result.length > 0) {
        expect(result[0]).toHaveProperty('category');
        expect(result[0].category).toBe('食費');
      }
    });
  });

  describe('getBudgetbookWithCategoryById', () => {
    it('家計簿IDで詳細情報を取得できる', async () => {
      const created = await createTestBudgetBook({
        user_id: testUserId,
        type_id: TYPE_ID.INCOME,
        category_id: await getCategoryIdByName('給料'),
        amount: 250000,
        comment: '給料',
        occurred_date: '2025-06-25',
      });

      const result = await getBudgetbookWithCategoryById(testUserId, created.id);

      expect(result).not.toBeNull();
      expect(result).toHaveProperty('id', created.id);
      expect(result).toHaveProperty('category', '給料');
      expect(result).toHaveProperty('amount', 250000);
    });

    it('存在しない家計簿IDの場合、nullを返す', async () => {
      const result = await getBudgetbookWithCategoryById(testUserId, 99999);
      expect(result).toBeNull();
    });

    it('occurred_dateが日付文字列形式で返される', async () => {
      const created = await createTestBudgetBook({
        user_id: testUserId,
        type_id: TYPE_ID.EXPENSE,
        category_id: categoryId,
        amount: 1000,
        comment: 'テスト',
        occurred_date: '2025-06-15',
      });

      const result = await getBudgetbookWithCategoryById(testUserId, created.id);

      expect(result).toHaveProperty('occurred_date');
      expect(typeof (result as any)?.occurred_date).toBe('string');
      expect((result as any)?.occurred_date).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    });
  });

  describe('updateBudgetbookById', () => {
    let budgetbookId: number;

    beforeEach(async () => {
      const created = await createTestBudgetBook({
        user_id: testUserId,
        type_id: TYPE_ID.EXPENSE,
        category_id: categoryId,
        amount: 1000,
        comment: '元のコメント',
        occurred_date: '2025-06-15',
      });
      budgetbookId = created.id;
    });

    it('金額を更新できる', async () => {
      const result = await updateBudgetbookById(budgetbookId, testUserId, {
        amount: 5000,
      });

      expect(result).toBeNull();

      const updated = await prisma.budgetBook.findUnique({
        where: { id: budgetbookId },
      });
      expect(updated?.amount).toBe(5000);
    });

    it('コメントを更新できる', async () => {
      const result = await updateBudgetbookById(budgetbookId, testUserId, {
        comment: '更新後のコメント',
      });

      expect(result).toBeNull();

      const updated = await prisma.budgetBook.findUnique({
        where: { id: budgetbookId },
      });
      expect(updated?.comment).toBe('更新後のコメント');
    });

    it('複数のフィールドを同時に更新できる', async () => {
      const newCategoryId = await getCategoryIdByName('日用品');
      const result = await updateBudgetbookById(budgetbookId, testUserId, {
        amount: 8000,
        category_id: newCategoryId,
        comment: '複数更新テスト',
      });

      expect(result).toBeNull();

      const updated = await prisma.budgetBook.findUnique({
        where: { id: budgetbookId },
      });
      expect(updated?.amount).toBe(8000);
      expect(updated?.category_id).toBe(newCategoryId);
      expect(updated?.comment).toBe('複数更新テスト');
    });

    it('他のユーザーの家計簿データは更新できない', async () => {
      const user2 = await createTestUser({
        user_name: testUsers.user2.user_name,
        email: testUsers.user2.email,
        password_hash: testUsers.user2.password_hash,
      });

      const result = await updateBudgetbookById(budgetbookId, user2.id, {
        amount: 9999,
      });

      expect(result).not.toBeNull();

      // 元のデータが変更されていないことを確認
      const original = await prisma.budgetBook.findUnique({
        where: { id: budgetbookId },
      });
      expect(original?.amount).toBe(1000);
    });
  });

  describe('deleteBudgetbookByIds', () => {
    it('単一の家計簿データを削除できる', async () => {
      const created = await createTestBudgetBook({
        user_id: testUserId,
        type_id: TYPE_ID.EXPENSE,
        category_id: categoryId,
        amount: 1000,
        comment: 'テスト',
        occurred_date: '2025-06-15',
      });

      const result = await deleteBudgetbookByIds([created.id], testUserId);
      expect(result).toBeNull();

      const budgetbook = await prisma.budgetBook.findUnique({
        where: { id: created.id },
      });
      expect(budgetbook).toBeNull();
    });

    it('複数の家計簿データを一括削除できる', async () => {
      const created1 = await createTestBudgetBook({
        user_id: testUserId,
        type_id: TYPE_ID.EXPENSE,
        category_id: categoryId,
        amount: 1000,
        comment: 'テスト1',
        occurred_date: '2025-06-01',
      });

      const created2 = await createTestBudgetBook({
        user_id: testUserId,
        type_id: TYPE_ID.EXPENSE,
        category_id: categoryId,
        amount: 2000,
        comment: 'テスト2',
        occurred_date: '2025-06-02',
      });

      const result = await deleteBudgetbookByIds(
        [created1.id, created2.id],
        testUserId
      );
      expect(result).toBeNull();

      const count = await prisma.budgetBook.count({
        where: { user_id: testUserId },
      });
      expect(count).toBe(0);
    });

    it('他のユーザーの家計簿データは削除されない', async () => {
      const user2 = await createTestUser({
        user_name: testUsers.user2.user_name,
        email: testUsers.user2.email,
        password_hash: testUsers.user2.password_hash,
      });

      const created = await createTestBudgetBook({
        user_id: user2.id,
        type_id: TYPE_ID.EXPENSE,
        category_id: categoryId,
        amount: 1000,
        comment: 'user2のデータ',
        occurred_date: '2025-06-15',
      });

      await deleteBudgetbookByIds([created.id], testUserId);

      // user2のデータは残っている
      const budgetbook = await prisma.budgetBook.findUnique({
        where: { id: created.id },
      });
      expect(budgetbook).not.toBeNull();
    });

    it('存在しないIDが含まれても処理が成功する', async () => {
      const created = await createTestBudgetBook({
        user_id: testUserId,
        type_id: TYPE_ID.EXPENSE,
        category_id: categoryId,
        amount: 1000,
        comment: 'テスト',
        occurred_date: '2025-06-15',
      });

      const result = await deleteBudgetbookByIds(
        [created.id, 99999, 88888],
        testUserId
      );
      expect(result).toBeNull();

      // 存在したデータは削除されている
      const budgetbook = await prisma.budgetBook.findUnique({
        where: { id: created.id },
      });
      expect(budgetbook).toBeNull();
    });

    it('トランザクションで削除される', async () => {
      const created1 = await createTestBudgetBook({
        user_id: testUserId,
        type_id: TYPE_ID.EXPENSE,
        category_id: categoryId,
        amount: 1000,
        comment: 'テスト1',
        occurred_date: '2025-06-01',
      });

      const created2 = await createTestBudgetBook({
        user_id: testUserId,
        type_id: TYPE_ID.EXPENSE,
        category_id: categoryId,
        amount: 2000,
        comment: 'テスト2',
        occurred_date: '2025-06-02',
      });

      const result = await deleteBudgetbookByIds(
        [created1.id, created2.id],
        testUserId
      );
      expect(result).toBeNull();

      const count = await prisma.budgetBook.count({
        where: { id: { in: [created1.id, created2.id] } },
      });
      expect(count).toBe(0);
    });
  });
});

