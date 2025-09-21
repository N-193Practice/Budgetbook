import getCategoryColor from './getCategoryColorFunction';

/**
 * 収入・支出のカテゴリ別データを円グラフ用に変換する関数
 * @param items - カテゴリと合計金額の配列
 * @returns 円グラフ用のデータ配列
 */
export function transformToPieChartData(
  items: { category_id: number; category: string; total_amount: number }[]
) {
  return items.map((item) => {
    const category = item.category.trim();
    const color = getCategoryColor(item.category_id) ?? '#ccc';

    if (color === '#ccc') {
      console.warn(`未定義カテゴリ色: ${category}`);
    }

    return {
      name: category,
      value: Math.abs(item.total_amount),
      color,
    };
  });
}
