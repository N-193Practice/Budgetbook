import express from 'express';
import { budgetbookController } from '../controllers/budgetbookController';

const router = express.Router();

const {
  handleRegisterBudgetbook,
  getBudgetbook,
  handleEditBudgetbook,
  handleDeleteBudgetbook,
} = budgetbookController();
router.post('/register', handleRegisterBudgetbook);
router.post('/get', getBudgetbook);
router.patch('/edit/:id', handleEditBudgetbook);
router.delete('/delete', handleDeleteBudgetbook);

export default router;
