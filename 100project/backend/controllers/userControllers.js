import User from '../models/User.js';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';



const saveUser = async (req, res) => {
    // get details
    const { email, firstName, middleName, lastName, password, userType } = req.body;

    if (!email || !firstName || !lastName || !password || !userType) {
      // since middle name is not req, hindi mo na siya lagay here
        return res.json({ inserted: false, message: "Missing fields" });
    }

    if (await User.findOne({ email })) {
      // if may nahanap ka na existing email already, bawal dagdag
        return res.json({ inserted: false, message: "User already exists" });
    }

    // password bcrypt
    // https://www.npmjs.com/package/bcryptjs
    const hiddenpassword = await bcrypt.hash(password, 10);
    
    // create new user
    const newUser = new User({ email, firstName, middleName, lastName, password: hiddenpassword, userType });
    await newUser.save();
    res.json({ inserted: true, user: newUser });
};

const saveUserTest = async (req) => {
    // get details
    const { email, firstName, middleName, lastName, password, userType } = req;

    if (!email || !firstName || !lastName || !password || !userType) {
      // since middle name is not req, hindi mo na siya lagay here
        return;
    }

    if (await User.findOne({ email })) {
      // if may nahanap ka na existing email already, bawal dagdag
        return;
    }
    
    // create new user
    const newUser = new User({ email, firstName, middleName, lastName, password, userType });
    await newUser.save();
};

const getUser = async (req, res) => {
    // get user by email
    const { email } = req.query;
    
    // if walang email lumabas, return none
    if (!email) {
        return res.json({ message: "No email existing" });
    }

    // if meron nahanap, edi ireturn mo
    const user = await User.findOne({ email });
    if (user) {
        res.json(user);
    }

    else {
        res.json({message: "No email existing"});
    }
};

const removeUser = async (req, res) => {

    // delete by email since unique naman siya
    const { email } = req.body;
    const deleted = await User.deleteOne({ email }); 

    
    if (deleted.deletedCount != 0) { 
        res.json({ deleted: true });
        // deleted
    }
    else {
        // not deleted
        res.json({ deleted: false, message: "User not found" });
    }
};


// https://dvmhn07.medium.com/jwt-authentication-in-node-js-a-practical-guide-c8ab1b432a49
const loginUser = async (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({ message: "Missing fields" });
    }

    const user = await User.findOne({ email });
    if (!user) {
        return res.status(401).json({ message: "Invalid credentials" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
        return res.status(401).json({ message: "Invalid credentials" });
    }

    const token = jwt.sign(
        { _id: user._id, userType: user.userType },
        process.env.JWT_SECRET,
        { expiresIn: '1h' } 
    );

    res.json({ token });
};

// https://www.geeksforgeeks.org/how-to-create-and-verify-jwts-with-node-js/
// not sure yet
// lagay ko na lang sa middleware
// const isAdmin = async (req, res, next) => {

//     const token = req.headers.authorization && req.headers.authorization.split(' ')[1]; 
//     if (!token) {
//         return res.status(403).json({
//             login: false,
//             message: "Authorization token is required",
//         });
//     }

//     try {
       
//         const checker = jwt.verify(token, process.env.JWT_SECRET);

      
//         // if admin ba ung type
//         if (checker.userType !== 'admin') {
//             // if no
//             return res.status(403).json({
//                 login: false,
//                 message: "Only admin can have access into this feature",
//             });
//         }

//         // else (admin)
//         req.user = checker;
//         next(); 

//     } catch (error) {
//         return res.status(401).json({
//             // error handler
//             login: false,
//             message: "Invalid",
//         });
//     }
// };


const getAllUsers = async (req, res) => {
    // get all users

    // INPUT DAPAT NA ADMIN LANG MAKAKAPAG ACCESS NG LAHAT
  const users = await User.find();
  res.json(users);
};

// https://www.mongodb.com/docs/drivers/node/current/usage-examples/count/
const getUserCount = async (req, res) => {
    const userCount = await User.countDocuments();
    res.json({ userCount });
}

export { saveUser, getUser, loginUser, removeUser, getAllUsers, saveUserTest, getUserCount };
