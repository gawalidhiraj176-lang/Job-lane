const Job = require('../models/JobModel');
const User = require('../models/UserModel');
const cloudinary = require('cloudinary');
const mongoose = require('mongoose');


exports.createJob = async (req, res) => {
    try {
        const { title, description, companyName, location, logo, skillsRequired, experience, salary, category, employmentType } = req.body;

        const myCloud = await cloudinary.v2.uploader.upload(logo, {
            folder: 'logo',
            crop: "scale",
        });

        const newJob = await Job.create(
            {
                title,
                description,
                companyName,
                companyLogo: {
                    public_id: myCloud.public_id,
                    url: myCloud.secure_url
                },
                location,
                skillsRequired,
                experience,
                category,
                salary,
                employmentType,
                postedBy: req.user._id
            }
        );

        res.status(201).json({
            success: true,
            message: "Job created successfully",
            newJob
        });

    } catch (err) {
        res.status(500).json({
            success: false,
            message: err.message
        });
    }
};


exports.allJobs = async (req, res) => {
    try {
        const Jobs = await Job.find().sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            Jobs
        });

    } catch (err) {
        res.status(500).json({
            success: false,
            message: err.message
        });
    }
};


exports.oneJob = async (req, res) => {
    try {
        const job = await Job.findById(req.params.id).populate('postedBy');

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


exports.saveJob = async (req, res) => {
    try {
        const user = await User.findById(req.user._id);

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        const JobId = req.params.id;

        // Verify the job exists
        const jobExists = await Job.findById(JobId);
        if (!jobExists) {
            return res.status(404).json({
                success: false,
                message: "Job not found"
            });
        }

        if (user.savedJobs.includes(JobId)) {
            const jobIdObjectId = new mongoose.Types.ObjectId(JobId);
            const arr = user.savedJobs.filter(jobid => jobid.toString() !== jobIdObjectId.toString());

            user.savedJobs = arr;
            await user.save();

            res.status(200).json({
                success: true,
                message: "Job UnSaved"
            });

        } else {
            const jobIdObjectId = new mongoose.Types.ObjectId(JobId);
            user.savedJobs.push(jobIdObjectId);
            await user.save();
            res.status(200).json({
                success: true,
                message: "Job saved"
            });
        }

    } catch (err) {
        res.status(500).json({
            success: false,
            message: err.message
        });
    }
};

exports.getSavedJobs = async (req, res) => {
    try {
        const user = await User.findById(req.user._id).populate('savedJobs');

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        res.status(200).json({
            success: true,
            savedJob: user.savedJobs
        });

    } catch (err) {
        res.status(500).json({
            success: false,
            message: err.message
        });
    }
};