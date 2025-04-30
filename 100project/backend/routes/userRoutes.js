import { getUser, removeUser, getAllUsers, getUserCount } from '../controllers/userController.js';
import { authMiddleware, adminMiddleware } from '../middleware/middleware.js';
const router = (app) => {

    // for admins
    
    app.get('/users/count', authMiddleware, adminMiddleware, getUserCount);  // working
    // get user
    app.get('/users/getUser', authMiddleware, adminMiddleware, getUser); // working

    // delete user by email
    app.delete('/users/deleteUser', authMiddleware, adminMiddleware, removeUser); // working

    // get all users (by admin, not yet modified)
    app.get('/users/getAllUsers', authMiddleware, adminMiddleware, getAllUsers); // working
  
}

export default router;
