const mongoose = require("mongoose");

// Centralized error handler for the JobTrack API.
// Classifies Mongoose errors into proper HTTP status codes and returns a consistent JSON envelope.
// Express 5 automatically forwards rejected promises from async route handlers here.
function errorHandler(err, req, res, next) {
    console.error(`[${new Date().toISOString()}] ${req.method} ${req.originalUrl} - ${err.message}`);

    // Mongoose ValidationError (e.g. required field missing, enum mismatch, min/max violation)
    if (err.name === "ValidationError") {
        return res.status(400).json({
            success: false,
            message: "Validation error",
            errors: Object.entries(err.errors).reduce((acc, [key, value]) => {
                acc[key] = value.message;
                return acc;
            }, {})
        });
    }

    // Mongoose CastError (e.g. malformed ObjectId, wrong type for a field)
    if (err.name === "CastError") {
        return res.status(400).json({
            success: false,
            message: "Invalid application ID"
        });
    }

    // Duplicate key error (if unique fields are ever added to the schema)
    if (err.code === 11000) {
        return res.status(409).json({
            success: false,
            message: "Duplicate key error"
        });
    }

    // Errors thrown by validateBody() in the controller: operator keys and
    // non-object/array bodies both surface here as plain 400s with an exact message.
    if (
        typeof err.message === "string" &&
        (err.message === "Request body must be a JSON object" ||
            err.message.startsWith("Invalid field: "))
    ) {
        return res.status(400).json({
            success: false,
            message: err.message
        });
    }

    // Everything else — database outage, network, unexpected → 500
    // Do not leak internal details to the client
    return res.status(500).json({
        success: false,
        message: "Internal server error"
    });
}

module.exports = errorHandler;
