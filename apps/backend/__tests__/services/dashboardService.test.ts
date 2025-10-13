import {
  findUserById,
  getBudgetbookWithCategoryByPeriod,
  calculateCategoryTotals,
  calculateDailyAndMonthlyTotals,
  generateDashboardData,
} from '../../src/services/dashboardService';
import {
  createTestUser,
  createTestBudgetBook,
  getCategoryIdByName,
} from '../helpers/testHelpers';
import { testUsers, TYPE_ID } from '../fixtures/testData';
import prisma from '../../src/config/prisma';

describe('dashboardService', () => {
  let testUserId: number;
  let foodCategoryId: number;
  let salaryCategoryId: number;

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
    foodCategoryId = await getCategoryIdByName('食費');
    salaryCategoryId = await getCategoryIdByName('給料');
  });

  // テスト終了後にクリーンアップ
  afterEach(async () => {
    await cleanupTestData();
  });

  afterAll(async () => {
    await cleanupTestData();
    await prisma.$disconnect();
  });

  describe('findUserById', () => {
    it('ユーザーIDでユーザー情報を取得できる', async () => {
      const user = await findUserById(testUserId);

      expect(user).not.toBeNull();
      expect(user?.user_name).toBe(testUsers.user1.user_name);
      expect(user?.email).toBe(testUsers.user1.email);
      expect(user?.password_hash).toBe(testUsers.user1.password_hash);
    });

    it('存在しないユーザーIDの場合、nullを返す', async () => {
      const user = await findUserById(99999);
      expect(user).toBeNull();
    });
  });

  describe('getBudgetbookWithCategoryByPeriod', () => {
    beforeEach(async () => {
      await createTestBudgetBook({
        user_id: testUserId,
        type_id: TYPE_ID.EXPENSE,
        category_id: foodCategoryId,
        amount: 1000,
        comment: '6月1日',
        occurred_date: new Date(2025, 5, 1),
      });

      await createTestBudgetBook({
        user_id: testUserId,
        type_id: TYPE_ID.INCOME,
        category_id: salaryCategoryId,
        amount: 250000,
        comment: '6月25日',
        occurred_date: new Date(2025, 5, 25),
      });
    });

    it('指定期間の家計簿データを取得できる', async () => {
      const result = await getBudgetbookWithCategoryByPeriod(
        testUserId,
        new Date(2025, 5, 1),
        new Date(2025, 5, 30)
      );

      expect(result).toHaveLength(2);
    });

    it('カテゴリとタイプの情報が含まれる', async () => {
      const result = await getBudgetbookWithCategoryByPeriod(
        testUserId,
        new Date(2025, 5, 1),
        new Date(2025, 5, 30)
      );

      expect(result[0]).toHaveProperty('category');
      expect(result[0]).toHaveProperty('type');
      expect(result[0].category).toHaveProperty('category');
    });

    it('occurred_date順にソートされている', async () => {
      const result = await getBudgetbookWithCategoryByPeriod(
        testUserId,
        new Date(2025, 5, 1),
        new Date(2025, 5, 30)
      );

      for (let i = 1; i < result.length; i++) {
        expect(result[i].occurred_date >= result[i - 1].occurred_date).toBe(true);
      }
    });
  });

  describe('calculateCategoryTotals', () => {
    it('カテゴリごとの合計を計算できる', async () => {
      const budgetBooks = await Promise.all([
        createTestBudgetBook({
          user_id: testUserId,
          type_id: TYPE_ID.EXPENSE,
          category_id: foodCategoryId,
          amount: 1000,
          comment: 'テスト1',
          occurred_date: new Date(2025, 5, 1),
        }),
        createTestBudgetBook({
          user_id: testUserId,
          type_id: TYPE_ID.EXPENSE,
          category_id: foodCategoryId,
          amount: 2000,
          comment: 'テスト2',
          occurred_date: new Date(2025, 5, 2),
        }),
      ]);

      const data = await prisma.budgetBook.findMany({
        where: { user_id: testUserId },
        include: { category: true, type: true },
      });

      const result = calculateCategoryTotals(data, TYPE_ID.EXPENSE);

      expect(result).toHaveLength(1);
      expect(result[0].total_amount).toBe(3000);
      expect(result[0].category).toBe('食費');
    });

    it('金額の高い順にソートされる', async () => {
      const dailyGoodsId = await getCategoryIdByName('日用品');

      await createTestBudgetBook({
        user_id: testUserId,
        type_id: TYPE_ID.EXPENSE,
        category_id: foodCategoryId,
        amount: 1000,
        comment: '食費',
        occurred_date: new Date(2025, 5, 1),
      });

      await createTestBudgetBook({
        user_id: testUserId,
        type_id: TYPE_ID.EXPENSE,
        category_id: dailyGoodsId,
        amount: 5000,
        comment: '日用品',
        occurred_date: new Date(2025, 5, 2),
      });

      const data = await prisma.budgetBook.findMany({
        where: { user_id: testUserId },
        include: { category: true, type: true },
      });

      const result = calculateCategoryTotals(data, TYPE_ID.EXPENSE);

      expect(result[0].category).toBe('日用品');
      expect(result[0].total_amount).toBe(5000);
      expect(result[1].category).toBe('食費');
      expect(result[1].total_amount).toBe(1000);
    });

    it('同額の場合、カテゴリID昇順にソートされる', async () => {
      const dailyGoodsId = await getCategoryIdByName('日用品');

      await createTestBudgetBook({
        user_id: testUserId,
        type_id: TYPE_ID.EXPENSE,
        category_id: foodCategoryId,
        amount: 1000,
        comment: '食費',
        occurred_date: new Date(2025, 5, 1),
      });

      await createTestBudgetBook({
        user_id: testUserId,
        type_id: TYPE_ID.EXPENSE,
        category_id: dailyGoodsId,
        amount: 1000,
        comment: '日用品',
        occurred_date: new Date(2025, 5, 2),
      });

      const data = await prisma.budgetBook.findMany({
        where: { user_id: testUserId },
        include: { category: true, type: true },
      });

      const result = calculateCategoryTotals(data, TYPE_ID.EXPENSE);

      // カテゴリIDの小さい方が先に来る
      expect(result[0].category_id).toBeLessThan(result[1].category_id);
    });

    it('指定したtype_idのみを集計する', async () => {
      await createTestBudgetBook({
        user_id: testUserId,
        type_id: TYPE_ID.EXPENSE,
        category_id: foodCategoryId,
        amount: 1000,
        comment: '支出',
        occurred_date: new Date(2025, 5, 1),
      });

      await createTestBudgetBook({
        user_id: testUserId,
        type_id: TYPE_ID.INCOME,
        category_id: salaryCategoryId,
        amount: 250000,
        comment: '収入',
        occurred_date: new Date(2025, 5, 25),
      });

      const data = await prisma.budgetBook.findMany({
        where: { user_id: testUserId },
        include: { category: true, type: true },
      });

      const expenseResult = calculateCategoryTotals(data, TYPE_ID.EXPENSE);
      expect(expenseResult).toHaveLength(1);
      expect(expenseResult[0].type_id).toBe(TYPE_ID.EXPENSE);

      const incomeResult = calculateCategoryTotals(data, TYPE_ID.INCOME);
      expect(incomeResult).toHaveLength(1);
      expect(incomeResult[0].type_id).toBe(TYPE_ID.INCOME);
    });
  });

  describe('calculateDailyAndMonthlyTotals', () => {
    it('日別の合計を計算できる', async () => {
      await createTestBudgetBook({
        user_id: testUserId,
        type_id: TYPE_ID.EXPENSE,
        category_id: foodCategoryId,
        amount: 1000,
        comment: '6月1日支出',
        occurred_date: new Date(2025, 5, 1),
      });

      await createTestBudgetBook({
        user_id: testUserId,
        type_id: TYPE_ID.INCOME,
        category_id: salaryCategoryId,
        amount: 250000,
        comment: '6月25日収入',
        occurred_date: new Date(2025, 5, 25),
      });

      const data = await prisma.budgetBook.findMany({
        where: { user_id: testUserId },
        include: { category: true, type: true },
      });

      const result = calculateDailyAndMonthlyTotals(data);

      expect(result.dailySummaries).toHaveLength(2);
      expect(result.dailySummaries[0].income).toBe(0);
      expect(result.dailySummaries[0].expense).toBe(-1000);
      expect(result.dailySummaries[1].income).toBe(250000);
      expect(result.dailySummaries[1].expense).toBe(0);
    });

    it('月別の合計を計算できる', async () => {
      await createTestBudgetBook({
        user_id: testUserId,
        type_id: TYPE_ID.EXPENSE,
        category_id: foodCategoryId,
        amount: 1000,
        comment: '支出',
        occurred_date: new Date(2025, 5, 1),
      });

      await createTestBudgetBook({
        user_id: testUserId,
        type_id: TYPE_ID.INCOME,
        category_id: salaryCategoryId,
        amount: 250000,
        comment: '収入',
        occurred_date: new Date(2025, 5, 25),
      });

      const data = await prisma.budgetBook.findMany({
        where: { user_id: testUserId },
        include: { category: true, type: true },
      });

      const result = calculateDailyAndMonthlyTotals(data);

      expect(result.monthlySummary.income).toBe(250000);
      expect(result.monthlySummary.expense).toBe(-1000);
      expect(result.monthlySummary.balance).toBe(249000);
    });

    it('支出がマイナスで表示される', async () => {
      await createTestBudgetBook({
        user_id: testUserId,
        type_id: TYPE_ID.EXPENSE,
        category_id: foodCategoryId,
        amount: 1000,
        comment: '支出',
        occurred_date: new Date(2025, 5, 1),
      });

      const data = await prisma.budgetBook.findMany({
        where: { user_id: testUserId },
        include: { category: true, type: true },
      });

      const result = calculateDailyAndMonthlyTotals(data);

      expect(result.dailySummaries[0].expense).toBe(-1000);
      expect(result.monthlySummary.expense).toBe(-1000);
    });

    it('日付順にソートされる', async () => {
      await createTestBudgetBook({
        user_id: testUserId,
        type_id: TYPE_ID.EXPENSE,
        category_id: foodCategoryId,
        amount: 1000,
        comment: '6月25日',
        occurred_date: new Date(2025, 5, 25),
      });

      await createTestBudgetBook({
        user_id: testUserId,
        type_id: TYPE_ID.EXPENSE,
        category_id: foodCategoryId,
        amount: 2000,
        comment: '6月1日',
        occurred_date: new Date(2025, 5, 1),
      });

      const data = await prisma.budgetBook.findMany({
        where: { user_id: testUserId },
        include: { category: true, type: true },
      });

      const result = calculateDailyAndMonthlyTotals(data);

      expect(result.dailySummaries[0].occurred_date < result.dailySummaries[1].occurred_date).toBe(true);
    });
  });

  describe('generateDashboardData', () => {
    beforeEach(async () => {
      await createTestBudgetBook({
        user_id: testUserId,
        type_id: TYPE_ID.EXPENSE,
        category_id: foodCategoryId,
        amount: 1000,
        comment: '食費',
        occurred_date: new Date(2025, 5, 1),
      });

      await createTestBudgetBook({
        user_id: testUserId,
        type_id: TYPE_ID.INCOME,
        category_id: salaryCategoryId,
        amount: 250000,
        comment: '給料',
        occurred_date: new Date(2025, 5, 25),
      });
    });

    it('ダッシュボードデータを生成できる', async () => {
      const data = await prisma.budgetBook.findMany({
        where: { user_id: testUserId },
        include: { category: true, type: true },
      });

      const result = generateDashboardData(data);

      expect(result).toHaveProperty('category_arrays');
      expect(result).toHaveProperty('daily_summary_array');
      expect(result).toHaveProperty('monthly_summary');
    });

    it('収入・支出のカテゴリ別合計が含まれる', async () => {
      const data = await prisma.budgetBook.findMany({
        where: { user_id: testUserId },
        include: { category: true, type: true },
      });

      const result = generateDashboardData(data);

      expect(result.category_arrays).toHaveProperty('income_category_total_array');
      expect(result.category_arrays).toHaveProperty('expense_category_total_array');
      expect(result.category_arrays.income_category_total_array).toHaveLength(1);
      expect(result.category_arrays.expense_category_total_array).toHaveLength(1);
    });

    it('日別サマリーが含まれる', async () => {
      const data = await prisma.budgetBook.findMany({
        where: { user_id: testUserId },
        include: { category: true, type: true },
      });

      const result = generateDashboardData(data);

      expect(Array.isArray(result.daily_summary_array)).toBe(true);
      expect(result.daily_summary_array.length).toBeGreaterThan(0);
    });

    it('月別サマリーが含まれる', async () => {
      const data = await prisma.budgetBook.findMany({
        where: { user_id: testUserId },
        include: { category: true, type: true },
      });

      const result = generateDashboardData(data);

      expect(result.monthly_summary).toHaveProperty('income');
      expect(result.monthly_summary).toHaveProperty('expense');
      expect(result.monthly_summary).toHaveProperty('balance');
      expect(result.monthly_summary.income).toBe(250000);
      expect(result.monthly_summary.expense).toBe(-1000);
      expect(result.monthly_summary.balance).toBe(249000);
    });
  });
});


