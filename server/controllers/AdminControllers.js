const Job = require('../models/JobModel');
const User = require('../models/UserModel');
const Application = require('../models/AppModel');
const cloudinary = require('cloudinary');


// Get all jobs
exports.getAllJobs = async (req, res) => {
    try {
        const jobs = await Job.find();

        res.status(200).json({
            success: true,
            jobs
        });

    } catch (err) {
        res.status(500).json({
            success: false,
            message: err.message
        });
    }
};

// Get all Users
exports.getAllUsers = async (req, res) => {
    try {
        const users = await User.find().select('-password');

        res.status(200).json({
            success: true,
            users
        });

    } catch (err) {
        res.status(500).json({
            success: false,
            message: err.message
        });
    }
};

// Get all applications
exports.getAllApp = async (req, res) => {
    try {
        const applications = await Application.find().populate("job applicant");

        res.status(200).json({
            success: true,
            applications
        });

    } catch (err) {
        res.status(500).json({
            success: false,
            message: err.message
        });
    }
};

// Update Application Status
exports.updateApplication = async (req, res) => {
    try {
        const application = await Application.findById(req.params.id);

        if (!application) {
            return res.status(404).json({
                success: false,
                message: "Application not found"
            });
        }

        // Only allow valid status values
        const validStatuses = ['pending', 'accepted', 'rejected'];
        if (!validStatuses.includes(req.body.status)) {
            return res.status(400).json({
                success: false,
                message: "Invalid status value"
            });
        }

        application.status = req.body.status;
        await application.save();

        res.status(200).json({
            success: true,
            message: "Application Updated"
        });

    } catch (err) {
        res.status(500).json({
            success: false,
            message: err.message
        });
    }
};

// Delete Application
exports.deleteApplication = async (req, res) => {
    try {
        const application = await Application.findByIdAndDelete(req.params.id);

        if (!application) {
            return res.status(404).json({
                success: false,
                message: "Application not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Application Deleted"
        });

    } catch (err) {
        res.status(500).json({
            success: false,
            message: err.message
        });
    }
};

// Get Application
exports.getApplication = async (req, res) => {
    try {
        const application = await Application.findById(req.params.id).populate("job applicant");

        if (!application) {
            return res.status(404).json({
                success: false,
                message: "Application not found"
            });
        }

        res.status(200).json({
            success: true,
            application
        });

    } catch (err) {
        res.status(500).json({
            success: false,
            message: err.message
        });
    }
};


// Update User Role
exports.updateUser = async (req, res) => {
    try {
        const user = await User.findById(req.params.id);

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        // Only allow valid role values
        const validRoles = ['applicant', 'admin'];
        if (!validRoles.includes(req.body.role)) {
            return res.status(400).json({
                success: false,
                message: "Invalid role value"
            });
        }

        user.role = req.body.role;
        await user.save();

        res.status(200).json({
            success: true,
            message: "User Updated"
        });

    } catch (err) {
        res.status(500).json({
            success: false,
            message: err.message
        });
    }
};

// Delete User
exports.deleteUser = async (req, res) => {
    try {
        const user = await User.findById(req.params.id);

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        // Clean up cloudinary assets
        if (user.avatar && user.avatar.public_id) {
            await cloudinary.v2.uploader.destroy(user.avatar.public_id);
        }
        if (user.resume && user.resume.public_id) {
            await cloudinary.v2.uploader.destroy(user.resume.public_id);
        }

        await User.findByIdAndDelete(req.params.id);

        res.status(200).json({
            success: true,
            message: "User Deleted"
        });

    } catch (err) {
        res.status(500).json({
            success: false,
            message: err.message
        });
    }
};

// Get User
exports.getUser = async (req, res) => {
    try {
        const user = await User.findById(req.params.id).select('-password');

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


// Update Job
exports.updateJob = async (req, res) => {
    try {
        const job = await Job.findById(req.params.id);

        if (!job) {
            return res.status(404).json({
                success: false,
                message: "Job not found"
            });
        }

        const logoToDelete_Id = job.companyLogo.public_id;
        await cloudinary.v2.uploader.destroy(logoToDelete_Id);

        const logo = req.body.companyLogo;

        const myCloud = await cloudinary.v2.uploader.upload(logo, {
            folder: 'logo',
            crop: "scale",
        });

        // Whitelist allowed fields to prevent mass assignment
        const allowedFields = {
            title: req.body.title,
            description: req.body.description,
            companyName: req.body.companyName,
            companyLogo: {
                public_id: myCloud.public_id,
                url: myCloud.secure_url
            },
            location: req.body.location,
            skillsRequired: req.body.skillsRequired,
            experience: req.body.experience,
            category: req.body.category,
            salary: req.body.salary,
            employmentType: req.body.employmentType
        };

        const updatedJob = await Job.findByIdAndUpdate(req.params.id, allowedFields, { new: true, runValidators: true });

        res.status(200).json({
            success: true,
            message: "Job Updated"
        });

    } catch (err) {
        res.status(500).json({
            success: false,
            message: err.message
        });
    }
};


// Get Single Job
exports.getJob = async (req, res) => {
    try {
        const job = await Job.findById(req.params.id);

        if (!job) {
            return res.status(404).json({
                success: false,
                message: "Job not found"
            });
        }

        res.status(200).json({
            success: true,
            job
        });

    } catch (err) {
        res.status(500).json({
            success: false,
            message: err.message
        });
    }
};


// Delete Single Job
exports.deleteJob = async (req, res) => {
    try {
        const job = await Job.findById(req.params.id);

        if (!job) {
            return res.status(404).json({
                success: false,
                message: "Job not found"
            });
        }

        // Clean up cloudinary logo
        if (job.companyLogo && job.companyLogo.public_id) {
            await cloudinary.v2.uploader.destroy(job.companyLogo.public_id);
        }

        await Job.findByIdAndDelete(req.params.id);

        res.status(200).json({
            success: true,
            message: "Job Deleted"
        });

    } catch (err) {
        res.status(500).json({
            success: false,
            message: err.message
        });
    }
};