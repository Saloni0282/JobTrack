
const mongoose = require("mongoose");

const jobApplicationSchema = new mongoose.Schema(
    {
        companyName: {
            type: String,
            required: [true, "Company name is required"],
            trim: true
        },

        jobTitle: {
            type: String,
            required: [true, "Job title is required"],
            trim: true
        },

        location: {
            type: String,
            trim: true,
            default: ""
        },

        salary: {
            type: Number,
            min: [0, "Salary cannot be negative"],
            default: 0
        },

        jobType: {
            type: String,
            enum: ["Full-time", "Part-time", "Contract", "Internship"],
            default: "Full-time"
        },

        status: {
            type: String,
            enum: ["Applied", "Interview", "Selected", "Rejected"],
            default: "Applied"
        },

        appliedDate: {
            type: Date,
            default: Date.now
        },

        notes: {
            type: String,
            trim: true,
            maxlength: [1000, "Notes cannot exceed 1000 characters"],
            default: ""
        }
    },
    {
        timestamps: true
    }
);

const JobApplication = mongoose.model(
    "JobApplication",
    jobApplicationSchema
);

module.exports = JobApplication;
