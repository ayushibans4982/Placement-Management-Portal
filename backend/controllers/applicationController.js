const Application = require("../models/Application");
const Job = require("../models/Job");

// Student Apply for Job
const applyJob = async (req, res) => {

    try {

        const studentId = req.student.id;
        const jobId = req.params.jobId;

        // Check if job exists
        const job = await Job.findById(jobId);

        if (!job) {
            return res.status(404).json({
                message: "Job not found"
            });
        }

        // Check if already applied
        const existingApplication = await Application.findOne({
            student: studentId,
            job: jobId
        });

        if (existingApplication) {
            return res.status(400).json({
                message: "You have already applied for this job"
            });
        }

        // Create application
        const application = await Application.create({
            student: studentId,
            company: job.company,
            job: jobId
        });

        res.status(201).json({
            message: "Application submitted successfully",
            application
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};
// Student - View My Applications
const getMyApplications = async (req, res) => {

    try {

        const applications = await Application.find({
            student: req.student.id
        })
        .populate("job")
        .populate("company", "companyName location logo");

        res.status(200).json({
            count: applications.length,
            applications
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};
// Company - View Applicants for a Job
const getApplicants = async (req, res) => {

    try {

        const { jobId } = req.params;

        const applications = await Application.find({
            job: jobId
        })
        .populate(
            "student",
            "name email phone branch graduationYear cgpa skills resume about"
        );

        res.status(200).json({
            count: applications.length,
            applications
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};
// Company - Update Application Status
const updateApplicationStatus = async (req, res) => {

    try {

        const { applicationId } = req.params;
        const { status } = req.body;

        // Check valid status
        if (!["Pending", "Selected", "Rejected"].includes(status)) {
            return res.status(400).json({
                message: "Invalid status"
            });
        }

        const application = await Application.findById(applicationId);

        if (!application) {
            return res.status(404).json({
                message: "Application not found"
            });
        }

        application.status = status;

        await application.save();

        res.status(200).json({
            message: "Application status updated successfully",
            application
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};
// Student Dashboard Statistics
const getStudentStats = async (req, res) => {

    try {
        console.log("Logged in Student ID:", req.student.id);

        const studentId = req.student.id;

        const totalApplications = await Application.countDocuments({
            student: studentId
        });

        const pending = await Application.countDocuments({
            student: studentId,
            status: "Pending"
        });

        const selected = await Application.countDocuments({
            student: studentId,
            status: "Selected"
        });

        const rejected = await Application.countDocuments({
            student: studentId,
            status: "Rejected"
        });

        res.status(200).json({
            totalApplications,
            pending,
            selected,
            rejected
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};

module.exports = {
    applyJob,
    getMyApplications,
    getApplicants,
    getStudentStats,
    updateApplicationStatus
};
