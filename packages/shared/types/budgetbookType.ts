/**
 * 家計簿データの型定義
 * バックエンドとフロントエンドで共通使用
 * 編集時はid, user_id, created_at, updated_atは不要
 */
export type budgetbookType = {
  id?: number;
  user_id?: number;
  type_id: number;
  category_id: number;
  category?: string;
  amount: number;
  comment: string | null;
  occurred_date: string;
  created_at?: string;
  updated_at?: string;
};

