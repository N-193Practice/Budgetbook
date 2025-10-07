import express from 'express';
import { categoryController } from '../controllers/categoryController';
import { authMiddleware } from '../middleware/authMiddleware';

const router = express.Router();
const { getCategory } = categoryController();

// BF-12 カテゴリ情報取得（認証が必要）
router.get('/get', authMiddleware, getCategory);

export default router;
