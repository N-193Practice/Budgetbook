import { Request, Response } from 'express';
import {
  validateDate,
  validateAmount,
  validateComment,
} from '../utils/validation';
import { MESSAGES, ERROR_MESSAGES } from '../utils/message';
import { calculateTargetPeriod } from '../utils/calculateTargetPeriod';
import {
  findUserById,
  registerBudgetbook,
  getBudgetbookByPeriod,
  getBudgetbookWithCategoryById,
  findBudgetbookById,
  updateBudgetbookById,
  deleteBudgetbookByIds,
} from '../services/budgetbookService';
import { res.status(422).json({
          statusCode: 422,
          message: 'バリデーションエラー'
        });
        return; } from '../utils/res.status(422).json({
          statusCode: 422,
          message: 'バリデーションエラー'
        });
        return;';

export function budgetbookController() {
  /**
   * BF-04 ユーザー情報取得API
   * @param { Request } req expressのリクエスト
   * @param { Response } res expressのレスポンス
   * @returns { Promise<void> } 何も返さない
   */
  const handleRegisterBudgetbook = async (
    req: Request,
    res: Response
  ): Promise<void> => {
    try {
      const { budgetbook_array } = req.body;
      /**
       * バリデーション処理
       * ループ処理でバリデーションを確認する
       * エラーが発生したらエラーの内容をレスポンスで返しループ処理を中止、handleRegisterBudgetbookの処理を終了する
       */
      for (const validateArray of budgetbook_array) {
        if (validateDate(validateArray.occurred_date).success == false) {
          res.status(422).json({
            statusCode: 422,
            message: `${MESSAGES.M03}(日付)`
          });
          return;
        }
        if (validateAmount(validateArray.amount).success == false) {
          res.status(422).json({
            statusCode: 422,
            message: `${MESSAGES.M03}(金額)`
          });
          return;
        }
        if (validateComment(validateArray.comment).success == false) {
          res.status(422).json({
            statusCode: 422,
            message: `${MESSAGES.M03}(備考)`
          });
          return;
        }
      }
      /**
       * JWT認証確認
       */
      const user = (req as any).user;
      if (!user || !user.user_id) {
        res.status(401).json({
          statusCode: 401,
          message: '認証が必要です'
        });
        return;
      }
      const userId = user.user_id;
      /**
       * ユーザー情報取得
       */
      const currentUser = await findUserById(userId);
      if (!currentUser) {
        res.status(409).json({ statusCode: 409, message: MESSAGES.M02 });
        return;
      }
      /**
       * 登録処理
       * トランザクションを使用して家計簿データの一括登録をする
       * エラーが発生したらエラーの内容をレスポンスで返し、トランザクションをロールバックする
       */
      const transactionResult = await registerBudgetbook(
        userId,
        budgetbook_array
      );
      if (transactionResult !== null) {
        res.status(422).json({
          statusCode: 422,
          message: 'バリデーションエラー'
        });
        return;(req, res, transactionResult);
        return;
      }
      res.status(200).json({ statusCode: 200, message: MESSAGES.M01 });
      return;
    } catch (error) {
      res.status(422).json({
          statusCode: 422,
          message: 'バリデーションエラー'
        });
        return;(req, res, error);
    }
  };
  /**
   * BF-08 家計簿情報取得API
   * @param { Request } req expressのリクエスト
   * @param { Response } res expressのレスポンス
   * @returns { Promise<void> } 何も返さない
   */
  const getBudgetbook = async (req: Request, res: Response): Promise<void> => {
    try {
      const userId = (req as any).user?.user_id;
      if (!userId) {
        res.status(422).json({
          statusCode: 422,
          message: 'バリデーションエラー'
        });
        return;(req, res, ERROR_MESSAGES.SESSION);
        return;
      }
      const { date, id } = req.body;
      /**
       * ユーザー情報取得
       */
      const currentUser = await findUserById(userId);
      if (!currentUser) {
        res.status(409).json({ statusCode: 409, message: MESSAGES.M02 });
        return;
      }
      /**
       * 入力値にdateとid両方入っていないか確認する
       */
      if (
        (date !== undefined && id !== undefined) ||
        (date == undefined && id == undefined)
      ) {
        res.status(422).json({
          statusCode: 422,
          message: 'バリデーションエラー'
        });
        return;(req, res, ERROR_MESSAGES.DUPLICATE_INPUT);
        return;
      }
      /**
       * 年月(date)から取得
       */
      if (date) {
        const { startDate, endDate } = calculateTargetPeriod(date);
        const data = await getBudgetbookByPeriod(userId, startDate, endDate);
        if (!data) {
          res.status(409).json({ statusCode: 409, message: MESSAGES.M02 });
          return;
        }
        res.status(200).json({
          statusCode: 200,
          message: MESSAGES.M01,
          budgetbook_array: data,
        });
      }
      /**
       * 家計簿ID(id)から取得
       */
      if (id) {
        const data = await getBudgetbookWithCategoryById(userId, id);
        if (!data) {
          res.status(409).json({ statusCode: 409, message: MESSAGES.M02 });
          return;
        }
        res.status(200).json({
          statusCode: 200,
          message: MESSAGES.M01,
          budgetbook_array: data,
        });
      }
    } catch (error) {
      res.status(422).json({
          statusCode: 422,
          message: 'バリデーションエラー'
        });
        return;(req, res, error);
    }
  };

  /**
   * BF-10 家計簿情報編集API
   * @param { Request } req expressのリクエスト
   * @param { Response } res expressのレスポンス
   * @returns { Promise<void> } 何も返さない
   */
  const handleEditBudgetbook = async (
    req: Request,
    res: Response
  ): Promise<void> => {
    try {
      const { id } = req.params;
      const { type_id, category_id, amount, comment, occurred_date } = req.body;

      /**
       * バリデーション処理
       */
      const dateResult = validateDate(occurred_date);
      if (!dateResult.success) {
        res.status(422).json({
          statusCode: 422,
          message: 'バリデーションエラー'
        });
        return;(req, res, `${MESSAGES.M03}(日付)`);
        return;
      }

      const amountResult = validateAmount(amount);
      if (!amountResult.success) {
        res.status(422).json({
          statusCode: 422,
          message: 'バリデーションエラー'
        });
        return;(req, res, `${MESSAGES.M03}(金額)`);
        return;
      }

      const commentResult = validateComment(comment);
      if (!commentResult.success) {
        res.status(422).json({
          statusCode: 422,
          message: `${MESSAGES.M03}(備考)`
        });
        return;
      }

      /**
       * セッションからユーザーIDを取得する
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
       * ユーザーIDをもとにDBからユーザー情報取得する
       */
      const currentUser = await findUserById(userId);
      if (!currentUser) {
        res.status(409).json({ statusCode: 409, message: MESSAGES.M02 });
        return;
      }

      /**
       * 文字列のIDを数値に変換し、対象ユーザーの家計簿情報を編集する準備
       */
      const budgetbookId = parseInt(id);
      const currentBudgetbook = await findBudgetbookById(budgetbookId, userId);
      if (!currentBudgetbook) {
        res.status(409).json({ statusCode: 409, message: MESSAGES.M02 });
        return;
      }

      /**
       * 差分と更新日時のみ更新する
       */
      const updateData: {
        type_id?: number;
        category_id?: number;
        amount?: number;
        comment?: string;
        occurred_date?: Date;
      } = {};

      if (type_id !== currentBudgetbook.type_id) {
        updateData.type_id = parseInt(type_id);
      }
      if (category_id !== currentBudgetbook.category_id) {
        updateData.category_id = parseInt(category_id);
      }
      if (amount !== currentBudgetbook.amount) {
        updateData.amount = parseInt(amount);
      }
      if (comment !== currentBudgetbook.comment) {
        updateData.comment = comment;
      }
      if (
        new Date(occurred_date).getTime() !==
        currentBudgetbook.occurred_date.getTime()
      ) {
        updateData.occurred_date = new Date(occurred_date);
      }

      if (Object.keys(updateData).length > 0) {
        const updateResult = await updateBudgetbookById(
          budgetbookId,
          userId,
          updateData
        );
        if (updateResult !== null) {
          res.status(422).json({
          statusCode: 422,
          message: 'バリデーションエラー'
        });
        return;(req, res, updateResult);
          return;
        }
      }

      /**
       * データを返却する
       */
      res.status(200).json({ statusCode: 200, message: MESSAGES.M01 });
    } catch (error) {
      res.status(422).json({
          statusCode: 422,
          message: 'バリデーションエラー'
        });
        return;(req, res, error);
    }
  };

  /**
   * BF-11 家計簿情報削除API
   * @param { Request } req expressのリクエスト
   * @param { Response } res expressのレスポンス
   * @returns { Promise<void> } 何も返さない
   */
  const handleDeleteBudgetbook = async (
    req: Request,
    res: Response
  ): Promise<void> => {
    try {
      const { budgetbook_id_array } = req.body;

      /**
       * セッションからユーザーIDを取得する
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
       * ユーザーIDをもとにDBからユーザー情報取得する
       */
      const currentUser = await findUserById(userId);
      if (!currentUser) {
        res.status(409).json({ statusCode: 409, message: MESSAGES.M02 });
        return;
      }

      /**
       * 削除対象のレコードを削除する処理
       */
      const deleteBudgetbookResult = await deleteBudgetbookByIds(
        budgetbook_id_array,
        userId
      );
      if (deleteBudgetbookResult !== null) {
        res.status(422).json({
          statusCode: 422,
          message: 'バリデーションエラー'
        });
        return;(req, res, deleteBudgetbookResult);
        return;
      }

      res.status(200).json({ statusCode: 200, message: MESSAGES.M01 });
    } catch (error) {
      res.status(422).json({
          statusCode: 422,
          message: 'バリデーションエラー'
        });
        return;(req, res, error);
    }
  };

  return {
    handleRegisterBudgetbook,
    getBudgetbook,
    handleEditBudgetbook,
    handleDeleteBudgetbook,
  };
}
