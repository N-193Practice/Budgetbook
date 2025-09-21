import { DateTime } from 'luxon';
import Papa from 'papaparse';
import type { BudgetbookCsvItemType } from './type/BudgetbookCsvItemType';
import { getDateInJapanTime } from 'shared';

/**
 * 家計簿データをCSV形式でダウンロードする共通関数
 * @param {BudgetbookCsvItemType[]} data - 家計簿データ配列
 * @param {string} selectedMonth - 対象月（yyyy-MM）
 * @param {() => void} [onFinish] - ダウンロード後に呼ばれるコールバック（例: ポップアップを閉じる）
 */
export function downloadBudgetbookCsv(
  data: BudgetbookCsvItemType[],
  selectedMonth: string,
  onFinish?: () => void
): void {
  const sortedData = [...data].sort(
    (a, b) =>
      new Date(a.occurred_date).getTime() - new Date(b.occurred_date).getTime()
  );

  /**
   * CSVデータのフォーマット
   * 日付はyyyy/MM/dd形式、種別は収入/支出、
   * カテゴリはカテゴリ名、金額は数値、備考は文字列（nullの場合は空文字）
   * @type {Object[]}
   * @property {string} 日付 - 日付（yyyy/MM/dd形式）
   * @property {string} 種別 - '収入'または'支出'
   * @property {string} カテゴリ - カテゴリ名
   * @property {number} 金額 - 金額（数値）
   * @property {string} 備考 - 備考（nullの場合は空文字）
   * @returns {Object[]} CSVデータ配列
   */
  const csvData = sortedData.map((item) => ({
    日付: DateTime.fromISO(item.occurred_date).toFormat('yyyy/MM/dd'),
    種別: item.type_id === 0 ? '収入' : '支出',
    カテゴリ: item.category,
    金額: item.amount,
    備考: item.comment ?? '',
  }));

  let csv = Papa.unparse(csvData, {
    columns: ['日付', '種別', 'カテゴリ', '金額', '備考'],
    newline: '\n',
  });

  const now = getDateInJapanTime();

  const datetimeStr = `${now.getFullYear()}${(now.getMonth() + 1)
    .toString()
    .padStart(2, '0')}${now.getDate().toString().padStart(2, '0')}${now
    .getHours()
    .toString()
    .padStart(2, '0')}${now.getMinutes().toString().padStart(2, '0')}${now
    .getSeconds()
    .toString()
    .padStart(2, '0')}`;
  const formattedMonth = selectedMonth.replace('-', '');
  const filename = `osaifu_export_${formattedMonth}_${datetimeStr}.csv`;

  csv = '\uFEFF' + csv;
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', filename);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  if (onFinish) onFinish();
}
