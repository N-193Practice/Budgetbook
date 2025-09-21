import express from 'express';
import { dashboardController } from '../controllers/dashboardController';

const router = express.Router();
const { getDashboard } = dashboardController();

router.post('/get', getDashboard);

export default router;
