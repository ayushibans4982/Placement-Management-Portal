const Job = require("../models/Job");

// Create Job
const createJob = async (req, res) => {

    try {

        const {
            jobTitle,
            jobDescription,
            location,
            salary,
            jobType,
            skillsRequired,
            deadline
        } = req.body;

        const job = new Job({
            company: req.company.id,
            jobTitle,
            jobDescription,
            location,
            salary,
            jobType,
            skillsRequired,
            deadline
        });

        await job.save();

        res.status(201).json({
            message: "Job Created Successfully",
            job
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};
// Get All Jobs
const getAllJobs = async (req, res) => {

    try {

        const jobs = await Job.find()
            .populate("company", "companyName logo location");

        res.status(200).json({
            count: jobs.length,
            jobs
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};

// Get Single Job
const getSingleJob = async (req, res) => {

    try {

        const job = await Job.findById(req.params.id)
            .populate("company", "companyName logo location");

        if (!job) {
            return res.status(404).json({
                message: "Job not found"
            });
        }

        res.status(200).json(job);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};
// Update Job
const updateJob = async (req, res) => {

    try {

        const job = await Job.findById(req.params.id);

        if (!job) {
            return res.status(404).json({
                message: "Job not found"
            });
        }

        if (job.company.toString() !== req.company.id) {
            return res.status(403).json({
                message: "Unauthorized"
            });
        }

        const updatedJob = await Job.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        res.status(200).json({
            message: "Job Updated Successfully",
            job: updatedJob
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};
// Delete Job
const deleteJob = async (req, res) => {

    try {

        const job = await Job.findById(req.params.id);

        if (!job) {
            return res.status(404).json({
                message: "Job not found"
            });
        }

        if (job.company.toString() !== req.company.id) {
            return res.status(403).json({
                message: "Unauthorized"
            });
        }

        await Job.findByIdAndDelete(req.params.id);

        res.status(200).json({
            message: "Job Deleted Successfully"
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};
// Get Jobs Posted By Logged In Company
const getCompanyJobs = async (req, res) => {

    try {

        const jobs = await Job.find({
            company: req.company.id
        });

        res.status(200).json({
            count: jobs.length,
            jobs
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};
module.exports = {
    createJob,
    getAllJobs,
    getSingleJob,
    updateJob,
    deleteJob,
    getCompanyJobs
};
