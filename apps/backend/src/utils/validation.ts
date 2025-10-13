import { z } from 'zod';
import { getDateInJapanTime } from 'shared';
/**
 * zodライブラリのバリデーション定義
 */
//ユーザー名
const zUsername = z.string().trim().min(1).max(10);
//メールアドレス
const zEmail = z.email().min(1).max(254);
//パスワード
const zPassword = z
  .string()
  .min(8)
  .max(31)
  .regex(/[a-zA-Z0-9]$/i);
/**
 * 日付のバリデーション設定
 * 今日の日付を日本時間で取得したものをもとに
 * 最小値と最大値を生成する
 */
const DateInJST = getDateInJapanTime();
const [year, month] = DateInJST.toISOString().split('-').map(Number);
const minDate = new Date(year - 1, month, 1);
const maxDate = new Date(year, month, 0, 23, 59, 59);
//日付
const zDate = z.date().min(minDate).max(maxDate);
//金額
const zAmount = z
  .number()
  .gte(0)
  .lte(10000000 - 1);
//備考
const zComment = z.string().trim().min(0).max(16);

/**
 * ユーザー名のバリデーション関数
 * @param { string } username ユーザー名
 * @returns { z.ZodSafeParseResult<string> } zodライブラリのバリデーションの結果を返す
 */
export const validateUserName = (
  username: string
): z.ZodSafeParseResult<string> => zUsername.safeParse(username);
/**
 * メールアドレスのバリデーション関数
 * @param { string } email メールアドレス
 * @returns { z.ZodSafeParseResult<string> } zodライブラリのバリデーションの結果を返す
 */
export const validateEmail = (email: string): z.ZodSafeParseResult<string> =>
  zEmail.safeParse(email);
/**
 * パスワードのバリデーション関数
 * @param {string} password パスワード
 * @returns { z.ZodSafeParseResult<string> } zodライブラリのバリデーションの結果を返す
 */
export const validatePassword = (
  password: string
): z.ZodSafeParseResult<string> => zPassword.safeParse(password);

/**
 * 日付のバリデーション関数
 * @param { string } date 日付
 * @returns { z.ZodSafeParseResult<Date> } zodライブラリのバリデーションの結果を返す
 */
export const validateDate = (date: string): z.ZodSafeParseResult<Date> => {
  const regex = /^[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[12][0-9]|3[01])$/;
  if (!regex.test(date)) {
    return { success: false, error: { issues: [{ message: 'Invalid date format' }] } } as any;
  }
  
  // 日付の妥当性チェック
  const [year, month, day] = date.split('-').map(Number);
  
  // 月の日数をチェック
  const daysInMonth = new Date(year, month, 0).getDate();
  if (day > daysInMonth) {
    return { success: false, error: { issues: [{ message: 'Invalid date' }] } } as any;
  }
  
  // Dateオブジェクトを作成
  const parsedDate = new Date(date);
  
  if (isNaN(parsedDate.getTime())) {
    return { success: false, error: { issues: [{ message: 'Invalid date' }] } } as any;
  }
  
  return zDate.safeParse(parsedDate);
};

/**
 * 金額のバリデーション関数
 * @param { number } amount 金額
 * @returns { z.ZodSafeParseResult<number> } zodライブラリのバリデーション関数の結果を返す
 */
export const validateAmount = (amount: number): z.ZodSafeParseResult<number> =>
  zAmount.safeParse(amount);

/**
 * 備考のバリデーション
 * @param { string } comment 備考
 * @returns { z.ZodSafeParseResult<string> } zodライブラリのバリデーション関数の結果を返す
 */
export const validateComment = (
  comment: string | null
): { success: boolean; data?: string | null; error?: any } => {
  if (comment === null) {
    return { success: true, data: null };
  }
  const result = zComment.safeParse(comment);
  return result as { success: boolean; data?: string | null; error?: any };
};
