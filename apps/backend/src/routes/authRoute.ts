import express from 'express';
import { authController } from '../controllers/authController';
const router = express.Router();

const { handleLogin, handleLogout, handleRegisterUser, checkSession } =
  authController();
router.post('/auth/login', handleLogin);
router.post('/auth/logout', handleLogout);
router.post('/auth/register', handleRegisterUser);
router.post('/auth/check', checkSession);

export default router;
