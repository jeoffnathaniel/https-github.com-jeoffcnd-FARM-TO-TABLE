import User from '../models/User.js';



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
    
    // create new user
    const newUser = new User({ email, firstName, middleName, lastName, password, userType });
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

const updateUser = async (req, res) => {
    
    
   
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

const getAllUsers = async (req, res) => {
    // get all users
  const users = await User.find();
  res.json(users);
};

export { saveUser, getUser, updateUser, removeUser, getAllUsers, saveUserTest };
