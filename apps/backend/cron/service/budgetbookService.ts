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
 * @returns { Promise< null | unknown > } nullまたはエラーを返す
 */
export const deleteBudgetbookByPeriod = async (
  period: string | Date
): Promise<null | unknown> => {
  try {
    await prisma.$transaction(async (tx) => {
      await tx.budgetBook.deleteMany({
        where: {
          occurred_date: { lt: period },
        },
      });
    });
    return null;
  } catch (err) {
    return err;
  }
};
