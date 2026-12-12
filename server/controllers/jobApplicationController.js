const JobApplication = require("../models/JobApplication");

// Helper: validate request body is a plain object and not an array,
// reject MongoDB operator keys ($...) and internal keys (_...), and
// allow-list only the fields intended for client writes (mass-assignment guard).
// Errors thrown here are classified centrally by the error middleware.
const ALLOWED_FIELDS = ["companyName", "jobTitle", "location", "salary", "jobType", "status", "appliedDate", "notes"];

function validateBody(body) {
    if (!body || typeof body !== "object" || Array.isArray(body)) {
        throw new Error("Request body must be a JSON object");
    }
    for (const key of Object.keys(body)) {
        if (key.startsWith("$") || key.startsWith("_") || !ALLOWED_FIELDS.includes(key)) {
            throw new Error(`Invalid field: ${key}`);
        }
    }
}

// 1. Create application
const createApplication = async (req, res, next) => {
    try {
        validateBody(req.body);
        const application = await JobApplication.create(req.body);

        return res.status(201).json({
            success: true,
            message: "Application created successfully",
            data: application
        });
    } catch (error) {
        return next(error);
    }
};

// 2. Get all applications
const getApplications = async (req, res, next) => {
    try {
        const applications = await JobApplication.find().sort({
            createdAt: -1
        });

        return res.status(200).json({
            success: true,
            count: applications.length,
            data: applications
        });
    } catch (error) {
        return next(error);
    }
};

// 3. Get application by ID
const getApplicationById = async (req, res, next) => {
    try {
        const application = await JobApplication.findById(req.params.id);

        if (!application) {
            return res.status(404).json({
                success: false,
                message: "Application not found"
            });
        }

        return res.status(200).json({
            success: true,
            data: application
        });
    } catch (error) {
        return next(error);
    }
};

// 4. Update application
const updateApplication = async (req, res, next) => {
    try {
        validateBody(req.body);
        const application = await JobApplication.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!application) {
            return res.status(404).json({
                success: false,
                message: "Application not found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Application updated successfully",
            data: application
        });
    } catch (error) {
        return next(error);
    }
};

// 5. Delete application
const deleteApplication = async (req, res, next) => {
    try {
        const application = await JobApplication.findByIdAndDelete(
            req.params.id
        );

        if (!application) {
            return res.status(404).json({
                success: false,
                message: "Application not found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Application deleted successfully"
        });
    } catch (error) {
        return next(error);
    }
};

module.exports = {
    createApplication,
    getApplications,
    getApplicationById,
    updateApplication,
    deleteApplication
};
