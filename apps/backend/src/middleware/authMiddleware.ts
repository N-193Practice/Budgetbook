import { Request, Response, NextFunction } from 'express';
import { verifyToken, getTokenFromRequest } from '../utils/jwt';

/**
 * JWT認証ミドルウェア
 */
export function authMiddleware(req: Request, res: Response, next: NextFunction): void {
  const token = getTokenFromRequest(req);
  
  if (!token) {
    res.status(401).json({
      statusCode: 401,
      message: '認証トークンが提供されていません'
    });
    return;
  }

  const payload = verifyToken(token);
  if (!payload) {
    res.status(401).json({
      statusCode: 401,
      message: '無効な認証トークンです'
    });
    return;
  }

  // リクエストオブジェクトにユーザー情報を追加
  (req as any).user = payload;
  next();
}
