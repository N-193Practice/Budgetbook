import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'your-jwt-secret-key-change-in-production';
const JWT_EXPIRES_IN = '1h';

export interface JWTPayload {
  user_id: number;
  email: string;
}

/**
 * JWTトークンを生成する
 * @param payload JWTペイロード
 * @returns JWTトークン
 */
export function generateToken(payload: JWTPayload): string {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: JWT_EXPIRES_IN });
}

/**
 * JWTトークンを検証する
 * @param token JWTトークン
 * @returns 検証されたペイロードまたはnull
 */
export function verifyToken(token: string): JWTPayload | null {
  try {
    return jwt.verify(token, JWT_SECRET) as JWTPayload;
  } catch (error) {
    return null;
  }
}

/**
 * リクエストからJWTトークンを取得する
 * @param req Expressリクエスト
 * @returns JWTトークンまたはnull
 */
export function getTokenFromRequest(req: any): string | null {
  const authHeader = req.headers.authorization;
  if (authHeader && authHeader.startsWith('Bearer ')) {
    return authHeader.substring(7);
  }
  return null;
}
