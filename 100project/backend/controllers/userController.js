import User from '../models/User.js';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import Order from '../models/Order.js';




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
  const { email } = req.body;

  try {
    const pendingOrders = await Order.find({ email, orderStatus: 0 });

    if (pendingOrders.length > 0) {
      return res.status(400).json({
        deleted: false,
        message: 'Cannot delete user with pending orders',
      });
    }

    const deleted = await User.deleteOne({ email });

    if (deleted.deletedCount !== 0) {
      return res.json({ deleted: true });
    } else {
      return res.status(404).json({ deleted: false, message: 'User not found' });
    }
  } catch (error) {
    console.error('Error deleting user:', error);
    return res.status(500).json({ deleted: false, message: 'Server error' });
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
        process.env.JWT_SECRET
    );

    res.json({ token });
};

const getAllUsers = async (req, res) => {
    // get all usersc

    const users = await User.find({userType: { $ne: 'merchant' }});
  res.json(users);
};

// https://www.mongodb.com/docs/drivers/node/current/usage-examples/count/
const getUserCount = async (req, res) => {
    const userCount = await User.countDocuments({ userType: { $ne: 'merchant' } });
    res.json({ userCount });
}

const getMe = async (req, res) => {
    try {
        const userId = req.user?._id;
        if (!userId) {
            return res.status(401).json({ message: 'Unauthorized' });
        }
        const user = await User.findById(userId);
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }
        res.json({
            firstName: user.firstName,
            middleName: user.middleName,
            lastName: user.lastName,
            email: user.email,
            profilePic: user.profilePic || '',
        });
    } catch (err) {
        res.status(500).json({ message: 'Server error' });
    }
};

const updateMe = async (req, res) => {
    try {
        const userId = req.user?._id;
        if (!userId) return res.status(401).json({ message: 'Unauthorized' });

        const { firstName, middleName, lastName, profilePic } = req.body;
        const update = { firstName, middleName, lastName, profilePic };

        const user = await User.findByIdAndUpdate(userId, update, { new: true });
        if (!user) return res.status(404).json({ message: 'User not found' });

        res.json({
            firstName: user.firstName,
            middleName: user.middleName,
            lastName: user.lastName,
            email: user.email,
            profilePic: user.profilePic || '',
        });
    } catch (err) {
        res.status(500).json({ message: 'Server error' });
    }
};

export { saveUser, getUser, loginUser, removeUser, getAllUsers, saveUserTest, getUserCount, getMe, updateMe };
