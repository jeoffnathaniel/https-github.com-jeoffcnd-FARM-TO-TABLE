import jwt from 'jsonwebtoken';

const authMiddleware = (req, res, next) => { // user should be logged, with token
    const token = req.header('Authorization') && req.header('Authorization').split(' ')[1];

    if (!token) {
        return res.status(401).json({ message: 'No token, authorization denied' });
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded; 
        next();
    } catch (err) {
        return res.status(400).json({ message: 'Token is not valid' });
    }
};

const adminMiddleware = (req, res, next) => { // for admins only
    if (req.user?.userType !== 'merchant') {
        return res.status(403).json({ message: 'Access denied: Admins only' });
    }
    next();
};

const customerMiddleware = (req, res, next) => {  // for customers only
    if (req.user?.userType !== 'customer') {
        return res.status(403).json({ message: 'Access denied: Customers only' });
    }
    next();
};

export { authMiddleware, adminMiddleware, customerMiddleware };