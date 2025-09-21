import express from 'express';
import { userController } from '../controllers/userController';

const router = express.Router();

const { getUser, handleEditUser, handleDeleteUser } = userController();

router.get('/get', getUser);
router.patch('/edit', handleEditUser);
router.delete('/delete', handleDeleteUser);

export default router;
