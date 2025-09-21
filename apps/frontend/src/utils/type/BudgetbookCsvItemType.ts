/**
 * 家計簿データ型
 */
export type BudgetbookCsvItemType = {
  occurred_date: string;
  type_id: number;
  category: string;
  amount: number;
  comment: string | null;
};
