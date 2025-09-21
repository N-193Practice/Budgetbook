import prisma from '../config/prisma';
import { CategoryData } from 'shared';

/**
 * カテゴリ情報を取得する
 * @returns {Promise<{ incomeCategories: CategoryData[], expenseCategories: CategoryData[] }>}
 */
export const getCategory = async (): Promise<{
  incomeCategories: CategoryData[];
  expenseCategories: CategoryData[];
}> => {
  /**
   * 全カテゴリを取得
   */
  const categories = await prisma.category.findMany({
    select: {
      id: true,
      category: true,
      type: {
        select: {
          id: true,
        },
      },
    },
    orderBy: {
      id: 'asc',
    },
  });

  /**
   * 収入・支出に分類
   */
  const incomeCategories = categories
    .filter((category) => category.type.id === 0)
    .map((category) => ({
      category_id: category.id,
      category: category.category,
    }));

  const expenseCategories = categories
    .filter((category) => category.type.id === 1)
    .map((category) => ({
      category_id: category.id,
      category: category.category,
    }));

  return {
    incomeCategories,
    expenseCategories,
  };
};
