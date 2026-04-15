const Job = require('../models/JobModel');
const User = require('../models/UserModel');
const Application = require('../models/AppModel');

const mongoose = require('mongoose');


// Creates a new application
exports.createApplication = async (req, res) => {
    try {
        const job = await Job.findById(req.params.id);

        if (!job) {
            return res.status(404).json({
                success: false,
                message: "Job not found"
            });
        }

        const user = await User.findById(req.user._id);

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        if (user.appliedJobs.includes(job._id)) {
            return res.status(400).json({
                success: false,
                message: "You have already applied for this job"
            });
        }

        if (!user.resume || !user.resume.url) {
            return res.status(400).json({
                success: false,
                message: "Please upload a resume before applying"
            });
        }

        const application = await Application.create(
            {
                job: job._id,
                applicant: user._id,
                applicantResume: {
                    public_id: user.resume.public_id,
                    url: user.resume.url
                }
            }
        );
        user.appliedJobs.push(job._id);
        await user.save();

        res.status(201).json({
            success: true,
            message: "Application created",
            application
        });


    } catch (err) {
        res.status(500).json({
            success: false,
            message: err.message
        });
    }

};


// Get a single application
exports.getSingleApplication = async (req, res) => {
    try {
        const application = await Application.findById(req.params.id).populate('job applicant');

        if (!application) {
            return res.status(404).json({
                success: false,
                message: "Application not found"
            });
        }

        // Ensure user can only see their own applications
        if (application.applicant._id.toString() !== req.user._id.toString()) {
            return res.status(403).json({
                success: false,
                message: "You are not authorized to view this application"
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


// Gets all applications of a user
exports.getUsersAllApplications = async (req, res) => {
    try {
        const allApplications = await Application.find({ applicant: req.user._id }).populate('job')
            .populate('applicant');

        res.status(200).json({
            success: true,
            allApplications
        });


    } catch (err) {
        res.status(500).json({
            success: false,
            message: err.message
        });
    }
};

// Delete application 
exports.deleteApplication = async (req, res) => {
    try {
        const user = await User.findById(req.user._id);

        const application = await Application.findById(req.params.id);

        if (!application) {
            return res.status(404).json({
                success: false,
                message: "Application not found"
            });
        }

        // Ensure user can only delete their own applications
        if (application.applicant.toString() !== req.user._id.toString()) {
            return res.status(403).json({
                success: false,
                message: "You are not authorized to delete this application"
            });
        }

        await Application.findByIdAndDelete(req.params.id);

        const jobId = application.job;
        const MongooseObjectId = new mongoose.Types.ObjectId(jobId);

        const newAppliedJobs = user.appliedJobs.filter((e) => (
            e.toString() !== MongooseObjectId.toString()
        ));

        user.appliedJobs = newAppliedJobs;
        await user.save();

        res.status(200).json({
            success: true,
            message: "Application deleted"
        });
    } catch (err) {
        res.status(500).json({
            success: false,
            message: err.message
        });
    }

};