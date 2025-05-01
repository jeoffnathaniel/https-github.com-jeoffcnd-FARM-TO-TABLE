import express from 'express';
import { saveUser, loginUser, saveUserTest } from '../controllers/userController.js';

const router = express.Router();

// no middleware because the user isn't authenticated yet
router.post('/register', saveUser);
router.post('/login', loginUser);

export default router;
