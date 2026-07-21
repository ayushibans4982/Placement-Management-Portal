const express = require("express");

const router = express.Router();

const companyAuthMiddleware = require("../middleware/companyAuthMiddleware");

const {
    createJob,
    getAllJobs,
    getSingleJob,
    updateJob,
    deleteJob
} = require("../controllers/jobController");

router.post(
    "/create",
    companyAuthMiddleware,
    createJob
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