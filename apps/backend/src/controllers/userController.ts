import { Request, Response } from 'express';
import {
  findUserById,
  findUserByEmail,
  updateUserById,
  deleteBudgetbookWithUser,
} from '../services/userService';
import {
  validateUserName,
  validateEmail,
  validatePassword,
} from '../utils/validation';
import { MESSAGES, ERROR_MESSAGES } from '../utils/message';
import { encrypt, decrypt } from '../utils/crypto';
import { res.status(422).json({
          statusCode: 422,
          message: 'バリデーションエラー'
        });
        return; } from '../utils/res.status(422).json({
          statusCode: 422,
          message: 'バリデーションエラー'
        });
        return;';

/**
 * BF-04 ユーザー情報取得API（マイページ表示用）
 */
export function userController() {
  /**
   * BF-04 ユーザー情報取得API
   * @param { Request } req expressのリクエスト
   * @param { Response } res expressのレスポンス
   * @returns { Promise<void> } 何も返さない
   */
  const getUser = async (req: Request, res: Response): Promise<void> => {
    try {
      // 「誰が」リクエストしたか識別するのにセッション から userId を取得
      const userId = (req as any).user?.user_id;

      if (!userId) {
        res.status(422).json({
          statusCode: 422,
          message: 'バリデーションエラー'
        });
        return;(req, res, ERROR_MESSAGES.SESSION);
        return;
      }

      // DBからユーザー情報を取得
      const user = await findUserById(userId);

      // 該当ユーザーが存在しなければ 409 を返す
      if (!user) {
        res.status(409).json({
          statusCode: 409,
          message: MESSAGES.M02,
          user: null,
        });
        return;
      }

      // 正常取得した場合
      res.status(200).json({
        statusCode: 200,
        message: MESSAGES.M01,
        user: {
          user_name: user.user_name,
          mail: user.email,
          password: decrypt(user.password_hash),
        },
      });
    } catch (error) {
      res.status(422).json({
          statusCode: 422,
          message: 'バリデーションエラー'
        });
        return;(req, res, error);
    }
  };

  /**
   * BF-05 ユーザー情報編集API
   * @param { Request } req expressのリクエスト
   * @param { Response } res expressのレスポンス
   * @returns { Promise<void> } 何も返さない
   */
  const handleEditUser = async (req: Request, res: Response): Promise<void> => {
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

      const { user_name, email, password } = req.body;

      // 各バリデーション
      const usernameResult = validateUserName(user_name);
      const emailResult = validateEmail(email);
      const passwordResult = validatePassword(password);

      if (!usernameResult.success) {
        res.status(422).json({
          statusCode: 422,
          message: 'バリデーションエラー'
        });
        return;(req, res, `${MESSAGES.M03}(ユーザー名)`);
        return;
      }

      if (!emailResult.success) {
        res.status(422).json({
          statusCode: 422,
          message: 'バリデーションエラー'
        });
        return;(req, res, `${MESSAGES.M03}(メールアドレス)`);
        return;
      }

      if (!passwordResult.success) {
        res.status(422).json({
          statusCode: 422,
          message: 'バリデーションエラー'
        });
        return;(req, res, `${MESSAGES.M03}(パスワード)`);
        return;
      }

      // メールアドレスをもとにユーザー情報を取得
      const existingUser = await findUserByEmail(email);

      // メールアドレスが変更されている場合の一意チェック
      if (existingUser && existingUser.id !== userId) {
        res.status(422).json({ statusCode: 422, message: MESSAGES.M05 });
        return;
      }

      // 現在のユーザー情報を取得（差分チェック用）
      const currentUser = await findUserById(userId);
      if (!currentUser) {
        res.status(409).json({ statusCode: 409, message: MESSAGES.M02 });
        return;
      }

      // 差分チェック
      const updated: {
        user_name?: string;
        email?: string;
        password_hash?: string;
      } = {};
      if (user_name !== currentUser.user_name) updated.user_name = user_name;
      if (email !== currentUser.email) updated.email = email;
      if (password !== decrypt(currentUser.password_hash)) {
        updated.password_hash = encrypt(password);
      }

      if (Object.keys(updated).length > 0) {
        await updateUserById(userId, updated);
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

  /**
   * BF-06 ユーザー退会API
   * @param { Request } req expressのリクエスト
   * @param { Response } res expressのレスポンス
   * @returns { Promise<void> } 何も返さない
   */
  const handleDeleteUser = async (
    req: Request,
    res: Response
  ): Promise<void> => {
    try {
      //セッション取得・確認
      const userId = (req as any).user?.user_id;
      if (!userId) {
        res.status(422).json({
          statusCode: 422,
          message: 'バリデーションエラー'
        });
        return;(req, res, ERROR_MESSAGES.SESSION);
        return;
      }
      //ユーザー情報の取得
      const user = await findUserById(userId);
      if (!user) {
        res.status(422).json({
          statusCode: 422,
          message: 'バリデーションエラー'
        });
        return;(req, res, ERROR_MESSAGES.SESSION);
        return;
      }
      //家計簿データの削除
      const deleteUserDataResult = await deleteBudgetbookWithUser(userId);
      if (deleteUserDataResult !== null) {
        res.status(422).json({
          statusCode: 422,
          message: 'バリデーションエラー'
        });
        return;(req, res, deleteUserDataResult);
        return;
      }
      //セッションの削除
      req.session.destroy((error) => {
        if (error) {
          res.status(422).json({
          statusCode: 422,
          message: 'バリデーションエラー'
        });
        return;(req, res, error);
          return;
        }
        res.clearCookie('connect.sid', {
          path: '/',
          httpOnly: true,
          secure: false,
          sameSite: 'lax',
        });
        res.status(200).json({ statusCode: 200, message: MESSAGES.M01 });
      });
    } catch (error) {
      res.status(422).json({
          statusCode: 422,
          message: 'バリデーションエラー'
        });
        return;(req, res, error);
    }
  };
  // 関数群を返す
  return {
    getUser,
    handleEditUser,
    handleDeleteUser,
  };
}
