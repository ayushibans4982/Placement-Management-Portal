const mongoose = require("mongoose");

const jobSchema = new mongoose.Schema(
{
    company: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Company",
        required: true
    },

    jobTitle: {
        type: String,
        required: true
    },

    jobDescription: {
        type: String,
        required: true
    },

    location: {
        type: String,
        required: true
    },

    salary: {
        type: Number,
        required: true
    },

    jobType: {
        type: String,
        enum: ["Full-Time", "Part-Time", "Internship"],
        required: true
    },

    skillsRequired: [
        {
            type: String
        }
    ],

    deadline: {
        type: Date,
        required: true
    }
},
{
    timestamps: true
});

module.exports = mongoose.model("Job", jobSchema);