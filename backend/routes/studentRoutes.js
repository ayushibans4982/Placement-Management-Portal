const express = require("express");

const router = express.Router();
const authMiddleware = require("../middleware/authMiddleware");
const upload = require("../middleware/uploadMiddleware");
const {
    registerStudent,
    loginStudent,
    getStudentProfile,
    updateStudentProfile,
    uploadResume
}  = require("../controllers/studentController");


// Register Student

router.post("/register", registerStudent);

// Login Student
router.post("/login", loginStudent);
// Get Student Profile (Protected)
router.get("/profile", authMiddleware, getStudentProfile);
// Update Student Profile (Protected)
router.put("/profile", authMiddleware, updateStudentProfile);
// Upload Resume (Protected)
router.post(
    "/upload-resume",
     authMiddleware, 
     upload.single("resume"), 
     uploadResume);

module.exports = router;