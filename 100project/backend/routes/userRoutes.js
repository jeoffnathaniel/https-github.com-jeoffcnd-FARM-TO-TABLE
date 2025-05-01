import express from 'express';
import { getUser, removeUser, getAllUsers, getUserCount } from '../controllers/userController.js';
import { authMiddleware, adminMiddleware } from '../middleware/middleware.js';

const router = express.Router();

// for admins
router.get('/users/count', /* authMiddleware, adminMiddleware, */ getUserCount);
router.get('/users/getUser', /* authMiddleware, adminMiddleware, */ getUser);
router.delete('/users/deleteUser', /* authMiddleware, adminMiddleware, */ removeUser);
router.get('/users/getAllUsers', /* authMiddleware, adminMiddleware, */ getAllUsers);

export default router;