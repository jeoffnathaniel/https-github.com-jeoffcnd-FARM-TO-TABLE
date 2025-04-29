import { getUser, removeUser, getAllUsers, getUserCount } from '../controllers/userController.js';
import { authMiddleware, adminMiddleware } from '../middleware/middleware.js';
const router = (app) => {

    // for admins
    
    app.get('/users/count', authMiddleware, adminMiddleware, getUserCount);
    // get user
    app.get('/users/getUser', authMiddleware, adminMiddleware, getUser);

    // remove user by email
    app.delete('/users/removeUser', authMiddleware, adminMiddleware, removeUser);

    // get all users (by admin, not yet modified)
    app.get('/users/getAllUsers', authMiddleware, adminMiddleware, getAllUsers);
  
}

export default router;
