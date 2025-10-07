import express from 'express';
import { budgetbookController } from '../controllers/budgetbookController';
import { authMiddleware } from '../middleware/authMiddleware';

const router = express.Router();

const {
  handleRegisterBudgetbook,
  getBudgetbook,
  handleEditBudgetbook,
  handleDeleteBudgetbook,
} = budgetbookController();

// すべての家計簿ルートに認証を適用
router.post('/register', authMiddleware, handleRegisterBudgetbook);
router.post('/get', authMiddleware, getBudgetbook);
router.patch('/edit/:id', authMiddleware, handleEditBudgetbook);
router.delete('/delete', authMiddleware, handleDeleteBudgetbook);

export default router;
