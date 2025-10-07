import express from 'express';
import { dashboardController } from '../controllers/dashboardController';
import { authMiddleware } from '../middleware/authMiddleware';

const router = express.Router();
const { getDashboard } = dashboardController();

// ダッシュボード情報取得（認証が必要）
router.post('/get', authMiddleware, getDashboard);

export default router;
