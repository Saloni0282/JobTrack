const express = require("express");

const router = express.Router();

const {
    createApplication,
    getApplications,
    getApplicationById,
    updateApplication,
    deleteApplication
} = require("../controllers/jobApplicationController");

const validateObjectId = require("../middleware/validateObjectId");

// Create and fetch all applications
router.route("/")
    .post(createApplication)
    .get(getApplications);

// Fetch, update and delete by ID
router.route("/:id")
    .get(validateObjectId, getApplicationById)
    .put(validateObjectId, updateApplication)
    .delete(validateObjectId, deleteApplication);

module.exports = router;
