const express = require("express");

const router = express.Router();
const companyAuthMiddleware = require("../middleware/companyAuthMiddleware");
const upload = require("../middleware/uploadMiddleware");

const {
    registerCompany,
    loginCompany,
    getCompanyProfile,
    updateCompanyProfile,
    uploadLogo,
    getAllCompanies
} = require("../controllers/companyController");

router.post("/register", registerCompany);
router.post("/login", loginCompany);
router.get("/", getAllCompanies);
router.get("/profile", companyAuthMiddleware, getCompanyProfile);
router.put("/profile", companyAuthMiddleware, updateCompanyProfile);
router.post("/upload-logo", companyAuthMiddleware, upload.single("logo"), uploadLogo);

module.exports = router;