import { Request, Response } from 'express';
import {
  validateUserName,
  validateEmail,
  validatePassword,
} from '../utils/validation';
import { MESSAGES } from '../utils/message';
import { findUserByEmail, registerUser } from '../services/authService';
import { encrypt, decrypt } from '../utils/crypto';
import { SESSION_CONSTANTS } from '../utils/sessionConstants';
import { destroySession } from '../utils/destroySession';
/**
 * APIURL /api/auth/*で利用するコントローラー
 * 非同期処理のアロー関数式でBEを定義し、returnに定義した関数を追記する方法で実装する
 */
export function authController() {
  /**
   * BF-01 ユーザーログインAPI
   * @param { Request } req expressのリクエスト
   * @param { Response } res expressのレスポンス
   * @returns { Promise<void> } 何も返さない
   */
  const handleLogin = async (req: Request, res: Response): Promise<void> => {
    try {
      const { email, password } = req.body;
      /**
       * バリデーションチェック
       */
      if (validateEmail(email).success == false) {
        destroySession(req, res, `${MESSAGES.M03}(メールアドレス)`);
        return;
      }
      if (validatePassword(password).success == false) {
        destroySession(req, res, `${MESSAGES.M03}(パスワード)`);
        return;
      }

      /**
       * 認証チェック
       * メールアドレス -> パスワードの順で照合を行う
       */
      const getUserData = await findUserByEmail(email);
      if (!getUserData) {
        res.status(422).json({
          statusCode: 422,
          message: MESSAGES.M04,
        });
        return;
      } else {
        /**
         * パスワードの照合
         * 入力値のパスワードと暗号化されたパスワードが同じ値かを確認し真偽値を返す
         */
        const decryptedPassword = decrypt(getUserData.password_hash);
        if (password !== decryptedPassword) {
          res.status(422).json({
            statusCode: 422,
            message: MESSAGES.M04,
          });
          return;
        } else {
          /**
           * セッション作成
           */
          req.session.user_id = getUserData.id;
          
          // セッションを明示的に保存
          req.session.save((err) => {
            if (err) {
              console.error('Session save error:', err);
              destroySession(req, res, 'セッションの保存に失敗しました');
              return;
            }
            res.status(200).json({ statusCode: 200, message: MESSAGES.M01 });
          });
          return;
        }
      }
    } catch (error) {
      destroySession(req, res, error);
    }
  };
  /**
   * BF-02 ユーザーログアウト
   * @param { Request } req expressのリクエスト
   * @param { Response } res expressのレスポンス
   * @returns { void } 何も返さない
   *
   */
  const handleLogout = (req: Request, res: Response): void => {
    try {
      req.session.destroy((error) => {
        if (error) {
          destroySession(req, res, error, 500);
          return;
        }
        res.clearCookie('connect.sid', {
          path: '/',
          httpOnly: true,
          secure: false,
          sameSite: 'lax',
        });
        res.status(200).json({ statusCode: 200, message: MESSAGES.M01 });
        return;
      });
    } catch (error) {
      destroySession(req, res, error);
      return;
    }
  };
  /**
   * BF-03 ユーザー新規登録API
   * @param { Request } req expressのリクエスト
   * @param { Response } res expressのレスポンス
   * @returns { Promise<void> } 何も返さない
   */
  const handleRegisterUser = async (
    req: Request,
    res: Response
  ): Promise<void> => {
    try {
      const { user_name, email, password } = req.body;
      const trimUserName = user_name.trim();
      /**
       * バリデーションチェック
       */
      if (validateUserName(trimUserName).success == false) {
        destroySession(req, res, `${MESSAGES.M03}(ユーザー名)`);
        return;
      }
      if (validateEmail(email).success == false) {
        destroySession(req, res, `${MESSAGES.M03}(メールアドレス)`);
        return;
      }
      if (validatePassword(password).success == false) {
        destroySession(req, res, `${MESSAGES.M03}(パスワード)`);
        return;
      }

      /**
       * メールアドレス一意チェック
       */
      const duplicationAddress = await findUserByEmail(email);
      if (duplicationAddress) {
        res.status(422).json({ statusCode: 422, message: MESSAGES.M05 });
        return;
      } else {
        /**
         * レコードの登録
         */
        const password_hash = encrypt(password);
        const registerResult = await registerUser(
          trimUserName,
          email,
          password_hash
        );
        if (registerResult !== null) {
          destroySession(req, res, registerResult);
          return;
        }
        res.status(200).json({ statusCode: 200, message: MESSAGES.M01 });
        return;
      }
    } catch (error) {
      destroySession(req, res, error);
    }
  };
  /**
   * BF-13 セッション確認API
   * @param { Request } req expressのリクエスト
   * @param { Response } res expressのレスポンス
   * @returns { Promise<void> } 何も返さない
   */
  const checkSession = (req: Request, res: Response): void => {
    try {
      if (!req.session.user_id) {
        res.status(401).json({ statusCode: 401, message: MESSAGES.M02 });
        return;
      }

      /** ブラウザCookie更新（Max-Age / Expires を両方触る）**/
      req.session.cookie.maxAge = SESSION_CONSTANTS.IDLE_TIMEOUT_MS;
      // Expires も直接更新（ブラウザ実装差分対策）
      req.session.cookie.expires = new Date(
        Date.now() + SESSION_CONSTANTS.IDLE_TIMEOUT_MS
      );

      /** ストアTTLを延長 **/
      req.session.touch();

      /**
       * 「セッションが変わった」と明示して Set-Cookie を必ず出させる
       * （storeやバージョンによって cookie 更新だけだとヘッダが出ないケースの保険）
       */
      (req.session as any)[SESSION_CONSTANTS.RENEWED_KEY] = Date.now();

      /** 保存して Set-Cookie を送る **/
      req.session.save((error) => {
        if (error) {
          destroySession(req, res, error);
          return;
        }
        res.status(200).json({
          statusCode: 200,
          message: MESSAGES.M01,
          renewedMaxAgeMs: SESSION_CONSTANTS.IDLE_TIMEOUT_MS,
          renewedUntil: Date.now() + SESSION_CONSTANTS.IDLE_TIMEOUT_MS,
        });
      });
    } catch (error) {
      destroySession(req, res, error);
    }
  };
  return {
    handleLogin,
    handleLogout,
    handleRegisterUser,
    checkSession,
  };
}
