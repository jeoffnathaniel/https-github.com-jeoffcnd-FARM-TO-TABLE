import express from 'express';
import { getUser, removeUser, getAllUsers, getUserCount } from '../controllers/userController.js';
import { authMiddleware, adminMiddleware } from '../middleware/middleware.js';

const router = express.Router();

// for admins
router.get('/count', authMiddleware, adminMiddleware, getUserCount);
router.get('/getUser', authMiddleware, adminMiddleware, getUser);
// router.delete('/deleteUser', authMiddleware, adminMiddleware, removeUser);
router.post('/deleteUser', authMiddleware, adminMiddleware, removeUser);
router.get('/getAllUsers', authMiddleware, adminMiddleware, getAllUsers);

export default router;