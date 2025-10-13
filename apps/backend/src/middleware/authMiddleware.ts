import { Request, Response, NextFunction } from 'express';
import { verifyToken, getTokenFromRequest } from '../utils/jwt';

/**
 * JWT認証ミドルウェア
 */
export function authMiddleware(req: Request, res: Response, next: NextFunction): void {
  const token = getTokenFromRequest(req);
  
  // デバッグログを追加
  console.log('🔍 Auth Debug:', {
    url: req.url,
    method: req.method,
    hasToken: !!token,
    tokenPreview: token ? token.substring(0, 20) + '...' : null,
    jwtSecret: process.env.JWT_SECRET ? 'SET' : 'NOT_SET',
    authorization: req.headers.authorization ? 'Bearer token provided' : 'No authorization header'
  });
  
  if (!token) {
    console.log('❌ No token provided');
    res.status(401).json({
      statusCode: 401,
      message: '認証トークンが提供されていません'
    });
    return;
  }

  const payload = verifyToken(token);
  console.log('🔍 Token Verification:', {
    isValid: !!payload,
    payload: payload ? { user_id: payload.user_id, email: payload.email } : null
  });
  
  if (!payload) {
    console.log('❌ Invalid token');
    res.status(401).json({
      statusCode: 401,
      message: '無効な認証トークンです'
    });
    return;
  }

  console.log('✅ Token verified successfully');
  // リクエストオブジェクトにユーザー情報を追加
  (req as any).user = payload;
  next();
}
