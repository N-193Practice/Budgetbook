import prisma from '../config/prisma';
/**
 * DB(T-01)にユーザーを登録を行う関数
 * @param {string} user_name ユーザー名
 * @param {string} email メールアドレス
 * @param {string} password_hash 暗号化したパスワード
 * @returns { null | unknown } nullを返す。エラーが発生した場合エラーを返す。
 */
export const registerUser = async (
  user_name: string,
  email: string,
  password_hash: string
): Promise<null | unknown> => {
  try {
    await prisma.user.create({
      data: {
        user_name: user_name,
        email: email,
        password_hash: password_hash,
      },
    });
    return null;
  } catch (err) {
    return err;
  }
};
/**
 * メールアドレスからユーザー情報を取得する
 * @param email
 * @returns ユーザー情報を返す。ユーザー情報がなければnullを返す。
 */
export const findUserByEmail = async (
  email: string
): Promise<{
  id: number;
  user_name: string;
  email: string;
  password_hash: string;
} | null> => {
  try {
    // タイムアウト設定を追加（10秒）
    const timeoutPromise = new Promise((_, reject) => 
      setTimeout(() => reject(new Error('Database query timeout')), 10000)
    );
    
    const queryPromise = prisma.user.findFirst({
      where: {
        email: email,
      },
    });
    
    return await Promise.race([queryPromise, timeoutPromise]) as any;
  } catch (error) {
    console.error('Database query failed:', error);
    throw error;
  }
};
