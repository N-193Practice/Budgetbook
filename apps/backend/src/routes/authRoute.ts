import express from 'express';
import { authController } from '../controllers/authController';
import { authMiddleware } from '../middleware/authMiddleware';

const router = express.Router();

const { handleLogin, handleLogout, handleRegisterUser, checkSession } =
  authController();

// 認証不要のルート
router.post('/auth/login', handleLogin);
router.post('/auth/logout', handleLogout);
router.post('/auth/register', handleRegisterUser);

// 認証が必要なルート
router.post('/auth/check', authMiddleware, checkSession);

export default router;
