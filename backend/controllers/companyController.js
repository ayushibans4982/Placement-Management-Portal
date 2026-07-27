const Company = require("../models/Company");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
// Register Company
const registerCompany = async (req, res) => {

    try {

        const {
            companyName,
            email,
            password,
            website,
            location,
            description
        } = req.body;

        // Check if company already exists
        const existingCompany = await Company.findOne({ email });

        if (existingCompany) {
            return res.status(400).json({
                message: "Company already registered"
            });
        }

        // Hash Password
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        // Create Company
        const company = new Company({
            companyName,
            email,
            password: hashedPassword,
            website,
            location,
            description
        });

        await company.save();

        res.status(201).json({
            message: "Company Registered Successfully",
            company
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};

// Login Company
const loginCompany = async (req, res) => {

    try {

        const { email, password } = req.body;

        // Check if company exists
        const company = await Company.findOne({ email });

        if (!company) {
            return res.status(404).json({
                message: "Company not found"
            });
        }

        // Compare Password
        const isMatch = await bcrypt.compare(password, company.password);

        if (!isMatch) {
            return res.status(400).json({
                message: "Invalid Password"
            });
        }

        // Generate JWT Token
        const token = jwt.sign(
            { id: company._id },
            process.env.JWT_SECRET,
            { expiresIn: "1d" }
        );

        // Remove password from response
        const companyData = {
            _id: company._id,
            companyName: company.companyName,
            email: company.email,
            website: company.website,
            location: company.location,
            description: company.description,
            logo: company.logo
        };

        res.status(200).json({
            message: "Login Successful",
            token,
            company: companyData
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};
// Get Company Profile
const getCompanyProfile = async (req, res) => {

    try {

        const company = await Company.findById(req.company.id).select("-password");

        if (!company) {
            return res.status(404).json({
                message: "Company not found"
            });
        }

        res.status(200).json({
            message: "Company Profile Fetched Successfully",
            company
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};

// Update Company Profile
const updateCompanyProfile = async (req, res) => {

    try {

        const company = await Company.findByIdAndUpdate(
            req.company.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        ).select("-password");

        res.status(200).json({
            message: "Company Profile Updated Successfully",
            company
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};

// Upload Company Logo
const uploadLogo = async (req, res) => {

    try {

        if (!req.file) {
            return res.status(400).json({
                message: "Please upload a logo"
            });
        }

        const company = await Company.findById(req.company.id);

        company.logo = req.file.filename;

        await company.save();

        res.status(200).json({
            message: "Logo uploaded successfully",
            logo: company.logo
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};
// Get All Companies
const getAllCompanies = async (req, res) => {

    try {

        const companies = await Company.find().select("-password");

        res.status(200).json({
            count: companies.length,
            companies
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};
module.exports = {
    registerCompany,
    loginCompany,
    getCompanyProfile,
    updateCompanyProfile,
    uploadLogo,
    getAllCompanies
};