const express = require("express");

const router = express.Router();
const authMiddleware = require("../middleware/authMiddleware");

const {
    registerStudent,
    loginStudent,
    getStudentProfile,
    updateStudentProfile
}  = require("../controllers/studentController");


// Register Student

router.post("/register", registerStudent);

// Login Student
router.post("/login", loginStudent);
// Get Student Profile (Protected)
router.get("/profile", authMiddleware, getStudentProfile);
// Update Student Profile (Protected)
router.put("/profile", authMiddleware, updateStudentProfile);

module.exports = router;