import prisma from '../../src/config/prisma';
/**
 * 削除日をもとに登録日が削除日以前の家計簿データを検索する関数
 * @param { string | Date } period 削除日
 * @returns {Promise<{id: number;occurred_date: Date;}[]>} 削除対象の家計簿データのidと登録日の配列を返す
 */
export const findBudgetbookByPeriod = async (
  period: string | Date
): Promise<
  {
    id: number;
    occurred_date: Date;
  }[]
> => {
  return await prisma.budgetBook.findMany({
    where: {
      occurred_date: { lt: period },
    },
    select: {
      id: true,
      occurred_date: true,
    },
  });
};
/**
 * 削除日をもとに登録日が削除日以前の家計簿データを一括削除する関数
 * @param { string | Date }period 削除日
 * @returns { Promise< { count: number } | null > } 削除件数またはnullを返す
 */
export const deleteBudgetbookByPeriod = async (
  period: string | Date
): Promise<{ count: number } | null> => {
  try {
    const result = await prisma.$transaction(async (tx) => {
      return await tx.budgetBook.deleteMany({
        where: {
          occurred_date: { lt: period },
        },
      });
    });
    return result;
  } catch (err) {
    console.error('削除処理エラー:', err);
    throw err;
  }
};
