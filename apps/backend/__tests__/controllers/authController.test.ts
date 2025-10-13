import { Request, Response } from 'express';
import { authController } from '../../src/controllers/authController';
import * as authService from '../../src/services/authService';
import * as crypto from '../../src/utils/crypto';
import * as jwt from '../../src/utils/jwt';
import { MESSAGES } from '../../src/utils/message';

// モックの設定
jest.mock('../../src/services/authService');
jest.mock('../../src/utils/crypto');
jest.mock('../../src/utils/jwt');

describe('authController', () => {
  let mockRequest: Partial<Request>;
  let mockResponse: Partial<Response>;
  const controller = authController();

  beforeEach(() => {
    mockRequest = {
      body: {},
    };
    mockResponse = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn().mockReturnThis(),
    };
    jest.clearAllMocks();
  });

  describe('handleLogin', () => {
    it('正しい認証情報でログインに成功する', async () => {
      const mockUser = {
        id: 1,
        email: 'test@example.com',
        user_name: 'testuser',
        password_hash: 'encrypted:hash',
      };

      mockRequest.body = {
        email: 'test@example.com',
        password: 'password123',
      };

      (authService.findUserByEmail as jest.Mock).mockResolvedValue(mockUser);
      (crypto.decrypt as jest.Mock).mockReturnValue('password123');
      (jwt.generateToken as jest.Mock).mockReturnValue('mock.jwt.token');

      await controller.handleLogin(
        mockRequest as Request,
        mockResponse as Response
      );

      expect(mockResponse.status).toHaveBeenCalledWith(200);
      expect(mockResponse.json).toHaveBeenCalledWith({
        statusCode: 200,
        message: MESSAGES.M01,
        token: 'mock.jwt.token',
      });
    });

    it('存在しないメールアドレスでログインに失敗する', async () => {
      mockRequest.body = {
        email: 'nonexistent@example.com',
        password: 'password123',
      };

      (authService.findUserByEmail as jest.Mock).mockResolvedValue(null);

      await controller.handleLogin(
        mockRequest as Request,
        mockResponse as Response
      );

      expect(mockResponse.status).toHaveBeenCalledWith(422);
      expect(mockResponse.json).toHaveBeenCalledWith({
        statusCode: 422,
        message: MESSAGES.M04,
      });
    });

    it('パスワードが間違っている場合、ログインに失敗する', async () => {
      const mockUser = {
        id: 1,
        email: 'test@example.com',
        user_name: 'testuser',
        password_hash: 'encrypted:hash',
      };

      mockRequest.body = {
        email: 'test@example.com',
        password: 'wrongpassword',
      };

      (authService.findUserByEmail as jest.Mock).mockResolvedValue(mockUser);
      (crypto.decrypt as jest.Mock).mockReturnValue('correctpassword');

      await controller.handleLogin(
        mockRequest as Request,
        mockResponse as Response
      );

      expect(mockResponse.status).toHaveBeenCalledWith(422);
      expect(mockResponse.json).toHaveBeenCalledWith({
        statusCode: 422,
        message: MESSAGES.M04,
      });
    });

    it('JWTトークンが生成される', async () => {
      const mockUser = {
        id: 1,
        email: 'test@example.com',
        user_name: 'testuser',
        password_hash: 'encrypted:hash',
      };

      mockRequest.body = {
        email: 'test@example.com',
        password: 'password123',
      };

      (authService.findUserByEmail as jest.Mock).mockResolvedValue(mockUser);
      (crypto.decrypt as jest.Mock).mockReturnValue('password123');
      (jwt.generateToken as jest.Mock).mockReturnValue('generated.jwt.token');

      await controller.handleLogin(
        mockRequest as Request,
        mockResponse as Response
      );

      expect(jwt.generateToken).toHaveBeenCalledWith({
        user_id: mockUser.id,
        email: mockUser.email,
      });
    });
  });

  describe('handleLogout', () => {
    it('ログアウトが成功する', () => {
      controller.handleLogout(
        mockRequest as Request,
        mockResponse as Response
      );

      expect(mockResponse.status).toHaveBeenCalledWith(200);
      expect(mockResponse.json).toHaveBeenCalledWith({
        statusCode: 200,
        message: MESSAGES.M01,
      });
    });
  });

  describe('handleRegisterUser', () => {
    it('新しいユーザーの登録に成功する', async () => {
      mockRequest.body = {
        user_name: 'newuser',
        email: 'newuser@example.com',
        password: 'password123',
      };

      (authService.findUserByEmail as jest.Mock).mockResolvedValue(null);
      (crypto.encrypt as jest.Mock).mockReturnValue('encrypted:hash');
      (authService.registerUser as jest.Mock).mockResolvedValue(null);

      await controller.handleRegisterUser(
        mockRequest as Request,
        mockResponse as Response
      );

      expect(mockResponse.status).toHaveBeenCalledWith(200);
      expect(mockResponse.json).toHaveBeenCalledWith({
        statusCode: 200,
        message: MESSAGES.M01,
      });
    });

    it('既に登録されているメールアドレスで登録に失敗する', async () => {
      const mockUser = {
        id: 1,
        email: 'existing@example.com',
        user_name: 'existinguser',
        password_hash: 'encrypted:hash',
      };

      mockRequest.body = {
        user_name: 'newuser',
        email: 'existing@example.com',
        password: 'password123',
      };

      (authService.findUserByEmail as jest.Mock).mockResolvedValue(mockUser);

      await controller.handleRegisterUser(
        mockRequest as Request,
        mockResponse as Response
      );

      expect(mockResponse.status).toHaveBeenCalledWith(422);
      expect(mockResponse.json).toHaveBeenCalledWith({
        statusCode: 422,
        message: MESSAGES.M05,
      });
    });

    it('パスワードが暗号化される', async () => {
      mockRequest.body = {
        user_name: 'newuser',
        email: 'newuser@example.com',
        password: 'password123',
      };

      (authService.findUserByEmail as jest.Mock).mockResolvedValue(null);
      (crypto.encrypt as jest.Mock).mockReturnValue('encrypted:hash');
      (authService.registerUser as jest.Mock).mockResolvedValue(null);

      await controller.handleRegisterUser(
        mockRequest as Request,
        mockResponse as Response
      );

      expect(crypto.encrypt).toHaveBeenCalledWith('password123');
    });

    it('ユーザー名の前後の空白がトリムされる', async () => {
      mockRequest.body = {
        user_name: '  newuser  ',
        email: 'newuser@example.com',
        password: 'password123',
      };

      (authService.findUserByEmail as jest.Mock).mockResolvedValue(null);
      (crypto.encrypt as jest.Mock).mockReturnValue('encrypted:hash');
      (authService.registerUser as jest.Mock).mockResolvedValue(null);

      await controller.handleRegisterUser(
        mockRequest as Request,
        mockResponse as Response
      );

      expect(authService.registerUser).toHaveBeenCalledWith(
        'newuser',
        'newuser@example.com',
        'encrypted:hash'
      );
    });
  });

  describe('checkSession', () => {
    it('認証済みユーザーのセッションチェックが成功する', () => {
      (mockRequest as any).user = {
        user_id: 1,
        email: 'test@example.com',
      };

      controller.checkSession(
        mockRequest as Request,
        mockResponse as Response
      );

      expect(mockResponse.status).toHaveBeenCalledWith(200);
      expect(mockResponse.json).toHaveBeenCalledWith({
        statusCode: 200,
        message: MESSAGES.M01,
        user_id: 1,
        email: 'test@example.com',
      });
    });

    it('ユーザー情報がない場合、401エラーを返す', () => {
      (mockRequest as any).user = null;

      controller.checkSession(
        mockRequest as Request,
        mockResponse as Response
      );

      expect(mockResponse.status).toHaveBeenCalledWith(401);
      expect(mockResponse.json).toHaveBeenCalledWith({
        statusCode: 401,
        message: MESSAGES.M02,
      });
    });
  });
});



