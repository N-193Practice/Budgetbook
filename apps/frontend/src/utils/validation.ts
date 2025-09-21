import { VALIDATE_MESSAGES } from './message';
/**
 * 金額に関するバリデーション関数(非API処理時のみ)
 * @param {string} value - 検証する入力値。
 * @returns {string} 無効な場合はエラーメッセージ、有効な場合は空文字列。
 */
export const validateAmount = (value: string): string => {
  if (!/^[0-9]+$/.test(value)) return VALIDATE_MESSAGES.AMMOUNT.TYPE_ERROR;
  if (value.length > 7) return VALIDATE_MESSAGES.AMMOUNT.LENGTH_ERROR;
  if (value.length > 1 && value[0] === '0')
    return VALIDATE_MESSAGES.AMMOUNT.EXPRESSION_ERROR;
  return '';
};

/**
 * 備考入力文字列の最大長制約を検証する関数(非API処理時のみ)
 *
 * @param {string} value - 検証する備考文字列。
 * @returns {string} 無効な場合はエラーメッセージ、有効な場合は空文字列。
 */
export const validateComment = (value: string): string => {
  if (value.length > 16) {
    return VALIDATE_MESSAGES.COMMENT.LENGTH_ERROR;
  }
  return '';
};
