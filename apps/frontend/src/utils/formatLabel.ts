import { DateTime } from 'luxon';

/**
 * 'yyyy-MM'形式の文字列を「YYYY年MM月」形式に変換する
 * @param {string} ym - 変換対象の年月文字列（例: '2025-06'）
 * @returns {string} 表示用の年月（例: '2025年06月'）
 */
export const formatLabel = (ym: string): string => {
  const dt = DateTime.fromFormat(ym, 'yyyy-MM');
  return dt.toFormat('yyyy年MM月');
};
