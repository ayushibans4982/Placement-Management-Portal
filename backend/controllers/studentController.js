const Student = require("../models/Student");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");


// Register Student
const registerStudent = async (req, res) => {

    try {

        const {
            name,
            email,
            password,
            phone,
            branch,
            graduationYear,
            cgpa,
            skills,
            about
        } = req.body;

        // Check if email already exists
        const existingStudent = await Student.findOne({ email });

        if (existingStudent) {

            return res.status(400).json({
                message: "Email already registered"
            });

        }
        

        // Hash the password
const salt = await bcrypt.genSalt(10);
const hashedPassword = await bcrypt.hash(password, salt);

// Create new student
const student = new Student({
    name,
    email,
    password: hashedPassword,
    phone,
    branch,
    graduationYear,
    cgpa,
    skills,
    about
});

// Save student
await student.save();

// Send response
res.status(201).json({
    message: "Student Registered Successfully",
    student
});

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};
// Login Student
const loginStudent = async (req, res) => {

    try {

        const { email, password } = req.body;

        // Check if student exists
        const student = await Student.findOne({ email });

        if (!student) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        // Compare Password
        const isMatch = await bcrypt.compare(password, student.password);

        if (!isMatch) {
            return res.status(400).json({
                message: "Invalid Password"
            });
        }
        const token = jwt.sign(
    { id: student._id },
    process.env.JWT_SECRET,
    { expiresIn: "1d" }
);
const studentData = {
    _id: student._id,
    name: student.name,
    email: student.email,
    phone: student.phone,
    branch: student.branch,
    graduationYear: student.graduationYear,
    cgpa: student.cgpa,
    skills: student.skills,
    resume: student.resume,
    about: student.about
};

res.status(200).json({
    message: "Login Successful",
    token,
    student: studentData
});

        
    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};
// Get Student Profile
const getStudentProfile = async (req, res) => {

    try {

        const student = await Student.findById(req.student.id).select("-password");

        if (!student) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        res.status(200).json({
            message: "Profile fetched successfully",
            student
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};
// Update Student Profile
const updateStudentProfile = async (req, res) => {

    try {

        const student = await Student.findByIdAndUpdate(
            req.student.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        ).select("-password");

        res.status(200).json({
            message: "Profile Updated Successfully",
            student
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};
// Upload Resume
const uploadResume = async (req, res) => {

    try {

        if (!req.file) {
            return res.status(400).json({
                message: "Please upload a PDF resume"
            });
        }

        const student = await Student.findById(req.student.id);

        student.resume = req.file.filename;

        await student.save();

        res.status(200).json({
            message: "Resume uploaded successfully",
            resume: student.resume
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};
module.exports = {
    registerStudent,
    loginStudent,
    getStudentProfile,
    updateStudentProfile,
    uploadResume
};