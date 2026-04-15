const jwt = require('jsonwebtoken');
const User = require('../models/UserModel');


exports.createToken = (id, email) => {
    if (!process.env.SECRET) {
        throw new Error('JWT SECRET is not defined in environment variables');
    }

    const token = jwt.sign(
        { id, email },
        process.env.SECRET,
        { expiresIn: '5d' }
    );

    return token;
};



exports.isAuthenticated = async (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;

        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            return res.status(401).json({
                success: false,
                isLogin: false,
                message: "Please login to access this resource"
            });
        }

        const token = authHeader.split(' ')[1];

        if (!token || token === 'null' || token === 'undefined') {
            return res.status(401).json({
                success: false,
                isLogin: false,
                message: "Invalid token provided"
            });
        }

        const decoded = jwt.verify(token, process.env.SECRET);

        const user = await User.findById(decoded.id);

        if (!user) {
            return res.status(401).json({
                success: false,
                isLogin: false,
                message: "User not found"
            });
        }

        req.user = user;
        next();

    } catch (err) {
        if (err.name === 'TokenExpiredError') {
            return res.status(401).json({
                success: false,
                isLogin: false,
                message: "Token has expired, please login again"
            });
        }
        if (err.name === 'JsonWebTokenError') {
            return res.status(401).json({
                success: false,
                isLogin: false,
                message: "Invalid token"
            });
        }
        return res.status(500).json({
            success: false,
            message: "Authentication error"
        });
    }
};




exports.authorizationRoles = (...roles) => {
    return (req, res, next) => {
        if (!roles.includes(req.user.role)) {
            return res.status(403).json({
                success: false,
                message: `Role ${req.user.role} is not allowed to access this resource`
            });
        }

        next();
    };
};