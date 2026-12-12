// Middleware to validate MongoDB ObjectId in route parameters.
// Returns 400 with a clean message if the ID is malformed.

const mongoose = require('mongoose');

module.exports = (req, res, next) => {
  const id = req.params.id;

  if (!id || !mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({
      success: false,
      message: 'Invalid application ID'
    });
  }

  next();
};
