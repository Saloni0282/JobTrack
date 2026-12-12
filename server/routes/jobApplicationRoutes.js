
const express = require("express");

const router = express.Router();

const {
    createApplication,
    getApplications,
    getApplicationById,
    updateApplication,
    deleteApplication
} = require("../controllers/jobApplicationController");

// Create and fetch all applications
router.route("/")
    .post(createApplication)
    .get(getApplications);

// Fetch, update and delete by ID
router.route("/:id")
    .get(getApplicationById)
    .put(updateApplication)
    .delete(deleteApplication);

module.exports = router;
