import { Request, Response, NextFunction } from 'express';
import { authMiddleware } from '../../src/middleware/authMiddleware';
import { generateToken } from '../../src/utils/jwt';

describe('authMiddleware', () => {
  let mockRequest: Partial<Request>;
  let mockResponse: Partial<Response>;
  let nextFunction: NextFunction;

  beforeEach(() => {
    mockRequest = {
      headers: {},
    };
    mockResponse = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn().mockReturnThis(),
    };
    nextFunction = jest.fn();
  });

  describe('トークン検証', () => {
    it('有効なトークンでnextが呼ばれる', () => {
      const token = generateToken({ user_id: 1, email: 'test@example.com' });
      mockRequest.headers = {
        authorization: `Bearer ${token}`,
      };

      authMiddleware(
        mockRequest as Request,
        mockResponse as Response,
        nextFunction
      );

      expect(nextFunction).toHaveBeenCalled();
      expect(mockResponse.status).not.toHaveBeenCalled();
    });

    it('有効なトークンでユーザー情報がリクエストに追加される', () => {
      const payload = { user_id: 1, email: 'test@example.com' };
      const token = generateToken(payload);
      mockRequest.headers = {
        authorization: `Bearer ${token}`,
      };

      authMiddleware(
        mockRequest as Request,
        mockResponse as Response,
        nextFunction
      );

      expect((mockRequest as any).user).toBeDefined();
      expect((mockRequest as any).user.user_id).toBe(payload.user_id);
      expect((mockRequest as any).user.email).toBe(payload.email);
    });

    it('トークンがない場合、401エラーを返す', () => {
      mockRequest.headers = {};

      authMiddleware(
        mockRequest as Request,
        mockResponse as Response,
        nextFunction
      );

      expect(mockResponse.status).toHaveBeenCalledWith(401);
      expect(mockResponse.json).toHaveBeenCalledWith({
        statusCode: 401,
        message: '認証トークンが提供されていません',
      });
      expect(nextFunction).not.toHaveBeenCalled();
    });

    it('無効なトークンで401エラーを返す', () => {
      mockRequest.headers = {
        authorization: 'Bearer invalid.token.here',
      };

      authMiddleware(
        mockRequest as Request,
        mockResponse as Response,
        nextFunction
      );

      expect(mockResponse.status).toHaveBeenCalledWith(401);
      expect(mockResponse.json).toHaveBeenCalledWith({
        statusCode: 401,
        message: '無効な認証トークンです',
      });
      expect(nextFunction).not.toHaveBeenCalled();
    });

    it('Bearer形式でないトークンで401エラーを返す', () => {
      const token = generateToken({ user_id: 1, email: 'test@example.com' });
      mockRequest.headers = {
        authorization: `Basic ${token}`,
      };

      authMiddleware(
        mockRequest as Request,
        mockResponse as Response,
        nextFunction
      );

      expect(mockResponse.status).toHaveBeenCalledWith(401);
      expect(nextFunction).not.toHaveBeenCalled();
    });

    it('空のAuthorizationヘッダーで401エラーを返す', () => {
      mockRequest.headers = {
        authorization: '',
      };

      authMiddleware(
        mockRequest as Request,
        mockResponse as Response,
        nextFunction
      );

      expect(mockResponse.status).toHaveBeenCalledWith(401);
      expect(nextFunction).not.toHaveBeenCalled();
    });

    it('改ざんされたトークンで401エラーを返す', () => {
      const token = generateToken({ user_id: 1, email: 'test@example.com' });
      const tamperedToken = token.slice(0, -5) + 'xxxxx';
      mockRequest.headers = {
        authorization: `Bearer ${tamperedToken}`,
      };

      authMiddleware(
        mockRequest as Request,
        mockResponse as Response,
        nextFunction
      );

      expect(mockResponse.status).toHaveBeenCalledWith(401);
      expect(mockResponse.json).toHaveBeenCalledWith({
        statusCode: 401,
        message: '無効な認証トークンです',
      });
      expect(nextFunction).not.toHaveBeenCalled();
    });
  });

  describe('複数のユーザー', () => {
    it('異なるユーザーのトークンを正しく処理できる', () => {
      const user1 = { user_id: 1, email: 'user1@example.com' };
      const user2 = { user_id: 2, email: 'user2@example.com' };

      // User 1
      const token1 = generateToken(user1);
      mockRequest.headers = {
        authorization: `Bearer ${token1}`,
      };

      authMiddleware(
        mockRequest as Request,
        mockResponse as Response,
        nextFunction
      );

      expect((mockRequest as any).user.user_id).toBe(user1.user_id);
      expect(nextFunction).toHaveBeenCalledTimes(1);

      // Reset
      nextFunction = jest.fn();
      mockRequest = { headers: {} };

      // User 2
      const token2 = generateToken(user2);
      mockRequest.headers = {
        authorization: `Bearer ${token2}`,
      };

      authMiddleware(
        mockRequest as Request,
        mockResponse as Response,
        nextFunction
      );

      expect((mockRequest as any).user.user_id).toBe(user2.user_id);
      expect(nextFunction).toHaveBeenCalledTimes(1);
    });
  });
});



