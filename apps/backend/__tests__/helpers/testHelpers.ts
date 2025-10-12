import prisma from '../../src/config/prisma';

/**
 * テスト用のヘルパー関数
 */

/**
 * データベースをクリーンアップする関数
 */
export const cleanDatabase = async () => {
  // トランザクションで順序を守って削除
  await prisma.$transaction(async (tx) => {
    // 1. 子テーブル（BudgetBook）を先に削除
    await tx.budgetBook.deleteMany({});
    // 2. 親テーブル（User）を削除
    await tx.user.deleteMany({});
  });
  
  // シーケンスをリセット
  await prisma.$executeRaw`ALTER SEQUENCE "User_id_seq" RESTART WITH 1`;
  await prisma.$executeRaw`ALTER SEQUENCE "BudgetBook_id_seq" RESTART WITH 1`;
};

/**
 * テストユーザーを作成する関数
 * 注意: この関数を呼び出す前に、テスト側で既存データを削除してください
 */
export const createTestUser = async (userData: {
  user_name: string;
  email: string;
  password_hash: string;
}) => {
  // 新しいユーザーを作成
  return await prisma.user.create({
    data: {
      ...userData,
      // 文字列長制限を確認（スキーマに合わせる）
      user_name: userData.user_name.length > 10 ? userData.user_name.substring(0, 10) : userData.user_name,
      email: userData.email.length > 254 ? userData.email.substring(0, 254) : userData.email,
    },
  });
};

/**
 * テスト用の家計簿データを作成する関数
 */
export const createTestBudgetBook = async (budgetbookData: {
  user_id: number;
  type_id: number;
  category_id: number;
  amount: number;
  comment: string | null;
  occurred_date: string | Date;
}) => {
  // コメントの文字列長制限を確認
  const comment = budgetbookData.comment && budgetbookData.comment.length > 16 
    ? budgetbookData.comment.substring(0, 16) 
    : budgetbookData.comment;
  
  return await prisma.budgetBook.create({
    data: {
      ...budgetbookData,
      comment,
      occurred_date: typeof budgetbookData.occurred_date === 'string' 
        ? new Date(budgetbookData.occurred_date) 
        : budgetbookData.occurred_date,
    },
  });
};

/**
 * カテゴリIDを取得する関数
 */
export const getCategoryIdByName = async (categoryName: string): Promise<number> => {
  const category = await prisma.category.findFirst({
    where: { category: categoryName },
  });
  if (!category) {
    throw new Error(`Category ${categoryName} not found`);
  }
  return category.id;
};

/**
 * ユーザーIDを取得する関数
 */
export const getUserIdByEmail = async (email: string): Promise<number> => {
  const user = await prisma.user.findUnique({
    where: { email },
    select: { id: true },
  });
  if (!user) {
    throw new Error(`User ${email} not found`);
  }
  return user.id;
};

/**
 * 複数のテスト用家計簿データを一括作成する関数
 */
export const createMultipleBudgetBooks = async (
  budgetbooks: Array<{
    user_id: number;
    type_id: number;
    category_id: number;
    amount: number;
    comment: string | null;
    occurred_date: Date;
  }>
) => {
  return await prisma.budgetBook.createMany({
    data: budgetbooks,
  });
};

/**
 * テスト用の日付を生成する関数
 */
export const createTestDate = (year: number, month: number, day: number): Date => {
  return new Date(year, month - 1, day);
};

/**
 * 期間内の家計簿データをカウントする関数
 */
export const countBudgetBooksByPeriod = async (
  userId: number,
  startDate: Date,
  endDate: Date
): Promise<number> => {
  return await prisma.budgetBook.count({
    where: {
      user_id: userId,
      occurred_date: {
        gte: startDate,
        lte: endDate,
      },
    },
  });
};

/**
 * すべての家計簿データをカウントする関数
 */
export const countAllBudgetBooks = async (): Promise<number> => {
  return await prisma.budgetBook.count();
};

/**
 * ユーザーの家計簿データをすべて取得する関数
 */
export const getAllUserBudgetBooks = async (userId: number) => {
  return await prisma.budgetBook.findMany({
    where: { user_id: userId },
    orderBy: { occurred_date: 'asc' },
  });
};

/**
 * 複数のテストユーザーを作成する関数
 */
export const createMultipleTestUsers = async (usersData: Array<{
  user_name: string;
  email: string;
  password_hash: string;
}>) => {
  const createdUsers = [];
  
  for (const userData of usersData) {
    const user = await createTestUser(userData);
    createdUsers.push(user);
  }
  
  return createdUsers;
};

