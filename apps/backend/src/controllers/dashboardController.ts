import { Request, Response } from 'express';
import {
  findUserById,
  getBudgetbookWithCategoryByPeriod,
  generateDashboardData,
} from '../services/dashboardService';
import { calculateTargetPeriod } from '../utils/calculateTargetPeriod';
import { MESSAGES, ERROR_MESSAGES } from '../utils/message';
import { res.status(422).json({
          statusCode: 422,
          message: 'バリデーションエラー'
        });
        return; } from '../utils/res.status(422).json({
          statusCode: 422,
          message: 'バリデーションエラー'
        });
        return;';

export function dashboardController() {
  /**
   * ダッシュボード情報を取得する
   * BF-07 ダッシュボード情報取得
   * @param { Request } req expressのリクエスト
   * @param { Response } res expressのレスポンス
   * @returns { Promise<Response<void>> } 何も返さない
   */
  const getDashboard = async (req: Request, res: Response): Promise<void> => {
    try {
      /**
       *セッションからユーザーIDを取得する
       */
      const userId = (req as any).user?.user_id;

      if (!userId) {
        res.status(422).json({
          statusCode: 422,
          message: 'バリデーションエラー'
        });
        return;(req, res, ERROR_MESSAGES.SESSION);
        return;
      }

      /**
       *ユーザーIDをもとにDBからユーザー情報を取得する
       */
      const user = await findUserById(userId);
      if (!user) {
        // ユーザー情報が取得できなかった場合
        res.status(409).json({
          statusCode: 409,
          message: MESSAGES.M02,
        });
        return;
      }

      /**
       *年月を取得し、期間の計算をする
       */
      const { date } = req.body;

      const { startDate, endDate } = calculateTargetPeriod(date as string);

      const budgetBooks = await getBudgetbookWithCategoryByPeriod(
        userId,
        startDate,
        endDate
      );

      /**
       * 整形したデータを返却する
       */
      const dashboardData = generateDashboardData(budgetBooks);

      res.status(200).json({
        statusCode: 200,
        message: MESSAGES.M01,
        ...dashboardData,
      });
      return;
    } catch (error) {
      res.status(422).json({
          statusCode: 422,
          message: 'バリデーションエラー'
        });
        return;(req, res, error);
      return;
    }
  };

  return {
    getDashboard,
  };
}
