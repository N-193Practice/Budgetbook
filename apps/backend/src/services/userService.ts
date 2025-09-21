import prisma from '../config/prisma';
/**
 * メールアドレスをもとにユーザー情報を取得
 * @param email - メールアドレス
 * @returns ユーザー情報（なければ null）
 */
export const findUserByEmail = async (
  email: string
): Promise<{
  id: number;
} | null> => {
  return await prisma.user.findUnique({
    where: { email },
    select: {
      id: true,
    },
  });
};

/**
 * 指定されたユーザーIDでユーザー情報を取得する
 * @param userId - ログイン中のユーザーID
 * @returns ユーザー情報（なければ null）
 */
export const findUserById = async (
  userId: number
): Promise<{
  email: string;
  user_name: string;
  password_hash: string;
} | null> => {
  return await prisma.user.findUnique({
    where: { id: userId },
    select: {
      user_name: true,
      email: true,
      password_hash: true,
    },
  });
};

/**
 * ユーザー情報の更新処理
 * @param userId - ログイン中のユーザーID
 * @param updates - 更新するユーザー情報
 * @returns 更新したユーザー情報
 */
export const updateUserById = async (
  userId: number,
  updates: Partial<{ user_name: string; email: string; password_hash: string }>
): Promise<{
  id: number;
  user_name: string;
  email: string;
  password_hash: string;
}> => {
  return await prisma.user.update({
    where: { id: userId },
    data: updates,
  });
};

/**
 * ユーザーIDに紐づく家計簿データとユーザー情報を削除する
 * @param userId ログイン中のユーザーID
 * @returns { null | unknown } nullを返す。エラーが発生した場合エラーを返す
 */
export const deleteBudgetbookWithUser = async (
  userId: number
): Promise<null | unknown> => {
  try {
    //家計簿データの削除
    await prisma.budgetBook.deleteMany({
      where: {
        user_id: userId,
      },
    });
    //ユーザー情報の削除
    await prisma.user.delete({
      where: {
        id: userId,
      },
    });
    return null;
  } catch (err) {
    return err;
  }
};
