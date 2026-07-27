const express = require("express");

const router = express.Router();

const companyAuthMiddleware = require("../middleware/companyAuthMiddleware");

const {
    createJob,
    getAllJobs,
    getSingleJob,
    updateJob,
    deleteJob,
    getCompanyJobs
} = require("../controllers/jobController");

router.post(
    "/create",
    companyAuthMiddleware,
    createJob
);
router.get(
    "/",
    getAllJobs
);


router.get(
    "/company-jobs",
    companyAuthMiddleware,
    getCompanyJobs
);

router.get(
    "/:id",
    getSingleJob
);

router.put(
    "/:id",
    companyAuthMiddleware,
    updateJob
);

router.delete(
    "/:id",
    companyAuthMiddleware,
    deleteJob
);

module.exports = router;