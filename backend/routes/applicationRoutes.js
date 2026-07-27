const express = require("express");

const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");
const companyAuthMiddleware = require("../middleware/companyAuthMiddleware");
const {
    applyJob,
    getMyApplications,
    getApplicants,
    updateApplicationStatus,
    getStudentStats
} = require("../controllers/applicationController");

// Student Apply for Job
router.post(
    "/apply/:jobId",
    authMiddleware,
    applyJob
);

// Student - View My Applications
router.get(
    "/my-applications",
    authMiddleware,

    getMyApplications , 
    

);


// Company - View Applicants for a Job
router.get(
    "/applicants/:jobId",
    companyAuthMiddleware,
    getApplicants
);

// Company - Update Application Status
router.put(
    "/status/:applicationId",
    companyAuthMiddleware,
    updateApplicationStatus
);

// Student - View Dashboard Statistics
router.get(
    "/student-stats",
    authMiddleware,
    getStudentStats
);

module.exports = router;