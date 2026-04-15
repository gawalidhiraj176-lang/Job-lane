const User = require('../models/UserModel');
const bcrypt = require('bcrypt');
const { createToken } = require('../middlewares/auth');
const cloudinary = require('cloudinary');


exports.register = async (req, res) => {
    try {
        const { name, email, password, avatar, skills, resume } = req.body;

        // Check if user already exists
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({
                success: false,
                message: "User with this email already exists"
            });
        }

        const myCloud = await cloudinary.v2.uploader.upload(avatar, {
            folder: 'avatar',
            crop: "scale",
        });

        const myCloud2 = await cloudinary.v2.uploader.upload(resume, {
            folder: 'resume',
            crop: "fit",
        });

        const hashPass = await bcrypt.hash(password, 10);
        const user = await User.create({
            name,
            email,
            password: hashPass,
            avatar: {
                public_id: myCloud.public_id,
                url: myCloud.secure_url
            },
            skills,
            resume: {
                public_id: myCloud2.public_id,
                url: myCloud2.secure_url
            }
        });

        const token = createToken(user._id, user.email);

        // Return user without password
        const userResponse = user.toObject();
        delete userResponse.password;

        res.status(201).json({
            success: true,
            message: "User Created",
            user: userResponse,
            token
        });
    } catch (err) {
        res.status(500).json({
            success: false,
            message: err.message
        });
    }
};


exports.login = async (req, res) => {
    try {
        const { email, password } = req.body;

        const user = await User.findOne({ email });

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "Invalid email or password"
            });
        }

        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password"
            });
        }

        const token = createToken(user._id, user.email);

        res.status(200).json({
            success: true,
            message: "User logged In Successfully",
            token
        });

    } catch (err) {
        res.status(500).json({
            success: false,
            message: err.message
        });
    }
};


exports.isLogin = async (req, res) => {
    try {
        const user = await User.findById(req.user._id);

        if (user) {
            return res.status(200).json({
                success: true,
                isLogin: true
            });
        } else {
            return res.status(200).json({
                success: true,
                isLogin: false
            });
        }

    } catch (err) {
        res.status(500).json({
            success: false,
            message: err.message
        });
    }
};

exports.me = async (req, res) => {
    try {
        const user = await User.findById(req.user._id).select('-password');

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        res.status(200).json({
            success: true,
            user
        });

    } catch (err) {
        res.status(500).json({
            success: false,
            message: err.message
        });
    }
};

exports.changePassword = async (req, res) => {
    try {
        const { oldPassword, newPassword, confirmPassword } = req.body;

        const user = await User.findById(req.user._id);

        const userPassword = user.password;

        const isMatch = await bcrypt.compare(oldPassword, userPassword);

        if (!isMatch) {
            return res.status(401).json({
                success: false,
                message: "Old password is wrong"
            });
        }

        if (newPassword === oldPassword) {
            return res.status(400).json({
                success: false,
                message: "New password is same as old Password"
            });
        }

        if (newPassword !== confirmPassword) {
            return res.status(400).json({
                success: false,
                message: "New Password and Confirm Password are not matching"
            });
        }

        if (newPassword.length < 6) {
            return res.status(400).json({
                success: false,
                message: "Password must be at least 6 characters"
            });
        }

        const hashPass = await bcrypt.hash(newPassword, 10);

        user.password = hashPass;

        await user.save();

        res.status(200).json({
            success: true,
            message: "User password changed"
        });

    } catch (err) {
        res.status(500).json({
            success: false,
            message: err.message
        });
    }
};

exports.updateProfile = async (req, res) => {
    try {
        const { newName, newEmail, newAvatar, newResume, newSkills } = req.body;

        const user = await User.findById(req.user._id);

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        const avatarId = user.avatar.public_id;
        const resumeId = user.resume.public_id;

        await cloudinary.v2.uploader.destroy(avatarId);
        await cloudinary.v2.uploader.destroy(resumeId);


        const myCloud1 = await cloudinary.v2.uploader.upload(newAvatar, {
            folder: 'avatar',
            crop: "scale",
        });

        const myCloud2 = await cloudinary.v2.uploader.upload(newResume, {
            folder: 'resume',
            crop: "fit",
        });


        user.name = newName;
        user.email = newEmail;
        user.skills = newSkills;
        user.avatar = {
            public_id: myCloud1.public_id,
            url: myCloud1.secure_url
        };
        user.resume = {
            public_id: myCloud2.public_id,
            url: myCloud2.secure_url
        };

        await user.save();

        res.status(200).json({
            success: true,
            message: "Profile Updated"
        });


    } catch (err) {
        res.status(500).json({
            success: false,
            message: err.message
        });
    }
};


exports.deleteAccount = async (req, res) => {
    try {
        const user = await User.findById(req.user._id);

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        const isMatch = await bcrypt.compare(req.body.password, user.password);

        if (isMatch) {
            // Clean up cloudinary assets
            if (user.avatar && user.avatar.public_id) {
                await cloudinary.v2.uploader.destroy(user.avatar.public_id);
            }
            if (user.resume && user.resume.public_id) {
                await cloudinary.v2.uploader.destroy(user.resume.public_id);
            }
            await User.findByIdAndDelete(req.user._id);
        } else {
            return res.status(400).json({
                success: false,
                message: "Password does not match!"
            });
        }

        res.status(200).json({
            success: true,
            message: "Account Deleted"
        });

    } catch (err) {
        res.status(500).json({
            success: false,
            message: err.message
        });
    }
};