/**
 * カテゴリ情報の型定義
 * バックエンドとフロントエンドで共通使用
 */
export type CategoryData = {
  category_id: number;
  category: string;
};

/**
 * カテゴリ情報取得APIのレスポンス型
 */
export type CategoryResponse = {
  statusCode: number;
  message: string;
  income_category_list: CategoryData[];
  expense_category_list: CategoryData[];
};

