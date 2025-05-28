import express from 'express';
import { getUser, removeUser, getAllUsers, getUserCount, getMe, updateMe } from '../controllers/userController.js';
import { authMiddleware, adminMiddleware, customerMiddleware } from '../middleware/middleware.js';

const router = express.Router();

// for admins
router.get('/count', authMiddleware, adminMiddleware, getUserCount);
// router.delete('/deleteUser', authMiddleware, adminMiddleware, removeUser);
router.post('/deleteUser', authMiddleware, adminMiddleware, removeUser);
router.get('/getAllUsers', authMiddleware, adminMiddleware, getAllUsers);

router.get('/getUser', authMiddleware, customerMiddleware, getUser);
router.get('/me', authMiddleware, getMe);
router.put('/me', authMiddleware, updateMe);

export default router;