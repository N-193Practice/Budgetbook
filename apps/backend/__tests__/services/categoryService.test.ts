import { getCategory } from '../../src/services/categoryService';
import prisma from '../../src/config/prisma';

describe('categoryService', () => {
  afterAll(async () => {
    await prisma.$disconnect();
  });

  describe('getCategory', () => {
    it('収入と支出のカテゴリを取得できる', async () => {
      const result = await getCategory();

      expect(result).toHaveProperty('incomeCategories');
      expect(result).toHaveProperty('expenseCategories');
      expect(Array.isArray(result.incomeCategories)).toBe(true);
      expect(Array.isArray(result.expenseCategories)).toBe(true);
    });

    it('収入カテゴリが正しく取得される', async () => {
      const result = await getCategory();

      expect(result.incomeCategories.length).toBeGreaterThan(0);
      
      // カテゴリの構造を確認
      result.incomeCategories.forEach((category) => {
        expect(category).toHaveProperty('category_id');
        expect(category).toHaveProperty('category');
        expect(typeof category.category_id).toBe('number');
        expect(typeof category.category).toBe('string');
      });

      // 典型的な収入カテゴリが含まれることを確認
      const categoryNames = result.incomeCategories.map((c) => c.category);
      expect(categoryNames).toContain('給料');
      expect(categoryNames).toContain('年金');
    });

    it('支出カテゴリが正しく取得される', async () => {
      const result = await getCategory();

      expect(result.expenseCategories.length).toBeGreaterThan(0);

      // カテゴリの構造を確認
      result.expenseCategories.forEach((category) => {
        expect(category).toHaveProperty('category_id');
        expect(category).toHaveProperty('category');
        expect(typeof category.category_id).toBe('number');
        expect(typeof category.category).toBe('string');
      });

      // 典型的な支出カテゴリが含まれることを確認
      const categoryNames = result.expenseCategories.map((c) => c.category);
      expect(categoryNames).toContain('食費');
      expect(categoryNames).toContain('日用品');
      expect(categoryNames).toContain('光熱費・通信費');
    });

    it('カテゴリがID順にソートされている', async () => {
      const result = await getCategory();

      // 収入カテゴリのIDが昇順かチェック
      for (let i = 1; i < result.incomeCategories.length; i++) {
        expect(result.incomeCategories[i].category_id).toBeGreaterThan(
          result.incomeCategories[i - 1].category_id
        );
      }

      // 支出カテゴリのIDが昇順かチェック
      for (let i = 1; i < result.expenseCategories.length; i++) {
        expect(result.expenseCategories[i].category_id).toBeGreaterThan(
          result.expenseCategories[i - 1].category_id
        );
      }
    });

    it('収入と支出のカテゴリIDが重複していない', async () => {
      const result = await getCategory();

      const incomeIds = result.incomeCategories.map((c) => c.category_id);
      const expenseIds = result.expenseCategories.map((c) => c.category_id);

      // 交差がないことを確認
      const intersection = incomeIds.filter((id) => expenseIds.includes(id));
      expect(intersection).toHaveLength(0);
    });

    it('カテゴリ名が空でない', async () => {
      const result = await getCategory();

      result.incomeCategories.forEach((category) => {
        expect(category.category.length).toBeGreaterThan(0);
      });

      result.expenseCategories.forEach((category) => {
        expect(category.category.length).toBeGreaterThan(0);
      });
    });

    it('すべてのカテゴリIDがユニークである', async () => {
      const result = await getCategory();

      const allIds = [
        ...result.incomeCategories.map((c) => c.category_id),
        ...result.expenseCategories.map((c) => c.category_id),
      ];

      const uniqueIds = new Set(allIds);
      expect(uniqueIds.size).toBe(allIds.length);
    });
  });
});



