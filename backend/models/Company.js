const mongoose = require("mongoose");

const companySchema = new mongoose.Schema(
{
    companyName: {
        type: String,
        required: true
    },

    email: {
        type: String,
        required: true,
        unique: true
    },

    password: {
        type: String,
        required: true
    },

    website: {
        type: String,
        default: ""
    },

    location: {
        type: String,
        default: ""
    },

    description: {
        type: String,
        default: ""
    },

    logo: {
        type: String,
        default: ""
    }
},
{
    timestamps: true
});

module.exports = mongoose.model("Company", companySchema);