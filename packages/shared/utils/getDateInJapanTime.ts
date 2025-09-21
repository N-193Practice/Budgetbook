/**
 * 現在の時間を日本時間で取得する関数
 * @returns { Date } 現在の時間を日本時間で返す
 */
export function getDateInJapanTime(): Date {
  const date = new Date().toLocaleString('ja-jp', { timeZone: 'Asia/Tokyo' });
  return new Date(date);
}
