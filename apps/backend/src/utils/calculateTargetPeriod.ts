/**
 * 入力値「対象年月」をもとに対象期間を計算する
 * @param targetDate 対象年月 (yyyy-mm形式)
 * @returns 対象年月の初月日と月末
 */
export const calculateTargetPeriod = (
  targetDate: string
): {
  startDate: Date;
  endDate: Date;
} => {
  const [year, month] = targetDate.split('-').map(Number);
  const startDate = new Date(year, month - 1, 1); // 月は0ベースなので-1
  const endDate = new Date(year, month, 0); // 翌月の0日目 = 今月の最終日
  return { startDate, endDate };
};
