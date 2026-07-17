const Student = require("../models/Student");
const bcrypt = require("bcryptjs");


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
module.exports = {
    registerStudent
};