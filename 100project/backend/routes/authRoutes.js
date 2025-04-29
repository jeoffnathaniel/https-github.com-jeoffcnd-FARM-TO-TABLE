import { saveUser, loginUser, saveUserTest } from '../controllers/userController.js';

const router = (app) => {
    
    // no middleware because the user isn’t authenticated yet

    // register user
    app.post('/register', saveUser);

    // test user
    app.post('/register/test', saveUserTest);

    // login user
    app.post('/login', loginUser);

}

export default router;
