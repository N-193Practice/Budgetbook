import express from 'express';
import { userController } from '../controllers/userController';
import { authMiddleware } from '../middleware/authMiddleware';

const router = express.Router();

const { getUser, handleEditUser, handleDeleteUser } = userController();

// すべてのユーザールートに認証を適用
router.get('/get', authMiddleware, getUser);
router.patch('/edit', authMiddleware, handleEditUser);
router.delete('/delete', authMiddleware, handleDeleteUser);

export default router;
