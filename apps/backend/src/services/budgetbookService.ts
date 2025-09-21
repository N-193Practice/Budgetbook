import prisma from '../config/prisma';
import { type budgetbookType } from 'shared';

/**
 * 家計簿データの一括登録をトランザクションで実行する関数
 * @param { number } userId - ログイン中のユーザーID
 * @param { budgetbookType[] } budgetbookArray - 登録する家計簿データの配列
 * @returns { Promise<null | unknown> } nullを返す。エラーが発生した場合エラーを返す。
 */
export const registerBudgetbook = async (
  userId: number,
  budgetbookArray: budgetbookType[]
): Promise<null | unknown> => {
  try {
    await prisma.$transaction(async (tx) => {
      for (const registerArray of budgetbookArray) {
        await tx.budgetBook.create({
          data: {
            user_id: userId,
            type_id: registerArray.type_id,
            category_id: registerArray.category_id,
            amount: registerArray.amount,
            comment: registerArray.comment,
            occurred_date: new Date(registerArray.occurred_date),
          },
        });
      }
    });
    return null;
  } catch (err) {
    return err;
  }
};
/**
 * 指定された家計簿IDで家計簿情報とユーザー情報を取得する
 * @param { number } budgetbookId - 家計簿ID
 * @param { number } userId - ユーザーID
 * @returns 家計簿情報（なければ null）
 */
export const findBudgetbookById = async (
  budgetbookId: number,
  userId: number
): Promise<{
  id: number;
  user_id: number;
  type_id: number;
  category_id: number;
  amount: number;
  comment: string | null;
  occurred_date: Date;
  created_at: Date;
  updated_at: Date;
} | null> => {
  return await prisma.budgetBook.findFirst({
    where: {
      id: budgetbookId,
      user_id: userId,
    },
  });
};

/**
 * 指定されたユーザーIDでユーザー情報を取得する
 * @param { number } userId - ログイン中のユーザーID
 * @returns ユーザー情報（なければ null）
 */
export const findUserById = async (
  userId: number
): Promise<{
  email: string;
  user_name: string;
} | null> => {
  return await prisma.user.findUnique({
    where: { id: userId },
    select: {
      user_name: true,
      email: true,
    },
  });
};

/**
 * ユーザーIDと年月をもとに家計簿データを取得する関数
 * @param {number} userId ユーザーID
 * @param { string | Date } min 対象年月の初月
 * @param { string | Date } max 対象年月の月末
 * @returns {Promise<budgetbookType[] | unknown>} 家計簿データを返す。取得した家計簿データが0件の場合は空値を返す。エラーの場合はエラー内容を返す
 */
export const getBudgetbookByPeriod = async (
  userId: number,
  min: string | Date,
  max: string | Date
): Promise<budgetbookType[] | unknown> => {
  try {
    const prismaData = await prisma.budgetBook.findMany({
      where: {
        AND: [
          { user_id: userId },
          { occurred_date: { lte: max } },
          { occurred_date: { gte: min } },
        ],
      },
      include: {
        category: true,
      },
      orderBy: [
        {
          occurred_date: 'asc',
        },
        {
          type_id: 'asc',
        },
        {
          category_id: 'asc',
        },
        {
          amount: 'desc',
        },
      ],
    });
    if (prismaData.length <= 0) {
      return {};
    }
    const data = prismaData.map((d) => {
      return {
        id: d.id,
        type_id: d.type_id,
        category_id: d.category_id,
        category: d.category.category,
        amount: d.amount,
        comment: d.comment,
        occurred_date: new Date(d.occurred_date).toISOString().split('T')[0],
      };
    });
    return data;
  } catch (err) {
    return err;
  }
};
/**
 * ユーザーIDと家計簿IDをもとに特定の家計簿データを取得する関数
 * @param {number} userId ユーザーID
 * @param {number} budgetBookId 家計簿ID
 * @returns {Promise<budgetbookType | null | unknown>} 家計簿データを返す。エラーの場合はエラー内容を返す
 */
export const getBudgetbookWithCategoryById = async (
  userId: number,
  budgetBookId: number
): Promise<budgetbookType | null | unknown> => {
  try {
    const prismaData = await prisma.budgetBook.findFirst({
      where: {
        AND: [{ user_id: userId }, { id: budgetBookId }],
      },
      include: {
        category: true,
      },
    });
    if (!prismaData) {
      return null;
    }
    return {
      id: prismaData.id,
      type_id: prismaData.type_id,
      category_id: prismaData.category_id,
      category: prismaData.category.category,
      amount: prismaData.amount,
      comment: prismaData.comment,
      occurred_date: new Date(prismaData.occurred_date)
        .toISOString()
        .split('T')[0],
    };
  } catch (err) {
    return err;
  }
};

/**
 * 家計簿情報を更新する
 * @param { number } budgetbookId - 家計簿ID
 * @param { number } userId - ユーザーID
 * @param { object } updateData - 更新データ
 * @returns { Promise<null | unknown> } nullを返す。エラーが発生した場合エラーを返す。
 */
export const updateBudgetbookById = async (
  budgetbookId: number,
  userId: number,
  updateData: {
    type_id?: number;
    category_id?: number;
    amount?: number;
    comment?: string;
    occurred_date?: Date;
  }
): Promise<null | unknown> => {
  try {
    await prisma.budgetBook.update({
      where: {
        id: budgetbookId,
        user_id: userId,
      },
      data: updateData,
    });
    return null;
  } catch (err) {
    return err;
  }
};

/**
 * 家計簿IDリストをもとに家計簿データを一括削除する関数（トランザクション対応）
 * @param {number} budgetbookIdArray 削除対象の家計簿ID配列
 * @param {number} userId ユーザーID
 * @returns {Promise<null | unknown>} nullを返す。エラーの場合はエラーを返す。
 */
export const deleteBudgetbookByIds = async (
  budgetbookIdArray: number[],
  userId: number
): Promise<null | unknown> => {
  try {
    await prisma.$transaction(async (tx) => {
      const deleteIds: number[] = [];

      /**
       * 削除対象の家計簿ID配列のIDが削除可能かチェックをし、削除の配列に格納する
       * 削除可能なら配列へ、削除不可なら除外。
       */
      await Promise.all(
        budgetbookIdArray.map(async (id) => {
          const budgetBook = await tx.budgetBook.findFirst({
            where: {
              AND: [{ user_id: userId }, { id: id }],
            },
          });
          if (budgetBook) {
            deleteIds.push(id);
          }
        })
      );

      /**
       * 削除の配列の中身が存在する場合は一括削除を行う
       */
      if (deleteIds.length > 0) {
        await tx.budgetBook.deleteMany({
          where: {
            id: { in: deleteIds },
            user_id: userId,
          },
        });
      }
    });
    return null;
  } catch (err) {
    return err;
  }
};
