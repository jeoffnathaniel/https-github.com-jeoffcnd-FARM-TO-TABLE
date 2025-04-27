import { saveUser, getUser, removeUser, loginUser, getAllUsers, saveUserTest } from '../controllers/userController.js';

const router = (app) => {
    
    // register user
    app.post('/register', saveUser);

    // test user
    app.post('/register/test', saveUserTest);

    // login user
    app.post('/login', loginUser);

    // get user
    app.get('/getUser', getUser);

    // remove user by email
    app.delete('/removeUser', removeUser);

    // get all users (by admin, not yet modified)
    app.get('/getAllUsers', getAllUsers);
}

export default router;
