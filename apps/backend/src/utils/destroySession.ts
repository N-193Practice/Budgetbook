import type { Request, Response } from 'express';

/**
 * セッション破棄の共通処理
 * @param { Request } req expressのリクエスト
 * @param { Response } res expressのレスポンス
 * @param { any } errorMessage エラーメッセージ（オプション）
 * @param { number } statusCode ステータスコード（デフォルト: 500）
 * @returns { void } 何も返さない
 */
export const destroySession = (
  req: Request,
  res: Response,
  errorMessage?: any,
  statusCode: number = 500
): void => {
  req.session.destroy((error) => {
    if (error) {
      res.status(500).json({ statusCode: 500, message: error });
      return;
    }
    res.clearCookie('connect.sid', {
      path: '/',
      httpOnly: true,
      secure: false,
      sameSite: 'lax',
    });
    if (errorMessage) {
      const message =
        typeof errorMessage === 'string' ? errorMessage : String(errorMessage);
      res.status(statusCode).json({ statusCode: statusCode, message: message });
    }
    return;
  });
};
