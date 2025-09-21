import express from 'express';
import { categoryController } from '../controllers/categoryController';

const router = express.Router();
const { getCategory } = categoryController();

// BF-12 カテゴリ情報取得
router.get('/get', getCategory);

export default router;
