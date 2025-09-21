/**
 * Prismaから取得される家計簿データの型定義
 */
export type BudgetBookWithRelations = {
  id: number;
  user_id: number;
  type_id: number;
  category_id: number;
  amount: number;
  comment: string | null;
  occurred_date: Date;
  created_at: Date;
  updated_at: Date;
  type: {
    id: number;
    type: string;
  };
  category: {
    id: number;
    type_id: number;
    category: string;
  };
};

/**
 * カテゴリ別合計データの型定義
 */
export type CategoryTotal = {
  type_id: number;
  category_id: number;
  category: string;
  total_amount: number;
};

/**
 * 日別収支データの型定義
 */
export type DailySummary = {
  income: number | null;
  expense: number | null;
  occurred_date: string;
};

/**
 * 月次収支サマリーの型定義
 */
export type MonthlySummary = {
  income: number;
  expense: number;
  balance: number;
};

/**
 * カテゴリ配列データの型定義
 */
export type CategoryArrays = {
  income_category_total_array: CategoryTotal[];
  expense_category_total_array: CategoryTotal[];
};

/**
 * ダッシュボードデータの型定義
 * バックエンドとフロントエンドで共通使用
 */
export type DashboardData = {
  /** カテゴリ別集計データ */
  category_arrays: CategoryArrays | null;
  /** 日別収支データ配列 */
  daily_summary_array: DailySummary[] | null;
  /** 月次収支サマリー */
  monthly_summary: MonthlySummary | null;
};

