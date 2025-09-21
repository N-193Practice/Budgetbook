import { Request, Response } from 'express';
import { MESSAGES } from '../utils/message';
import { getCategory as getCategories } from '../services/categoryService';
import { destroySession } from '../utils/destroySession';

/**
 * APIURL /api/category/*で利用するコントローラー
 * 非同期処理のアロー関数式でBEを定義し、returnに定義した関数を追記する方法で実装する
 */
export function categoryController() {
  /**
   * BF-12 カテゴリ情報取得API
   * @param { Request } req expressのリクエスト
   * @param { Response } res expressのレスポンス
   * @returns { Promise<Response<void>> } 何も返さない
   */
  const getCategory = async (req: Request, res: Response): Promise<void> => {
    try {
      /**
       * サービス層からカテゴリ情報を取得
       *  */
      const { incomeCategories, expenseCategories } = await getCategories();

      /**
       * 成功時はデータを返却する
       *  */
      res.status(200).json({
        statusCode: 200,
        message: MESSAGES.M01,
        income_category_list: incomeCategories,
        expense_category_list: expenseCategories,
      });
      return;
    } catch (error) {
      /**
       * エラーの場合はセッション破棄を行う
       *  */
      destroySession(req, res, error);
      return;
    }
  };

  return {
    getCategory,
  };
}
