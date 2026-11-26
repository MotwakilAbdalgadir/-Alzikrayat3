const mongoose = require('mongoose');
const User = require('../models/User');

// Basic auth (per Project 3 spec: no JWT). The client sends the logged-in user's id
// in the "x-user-id" header; the server verifies that the user exists in MongoDB.
// Write operations (upload, delete, comment) are therefore restricted to registered users.
const requireUser = async (req, res, next) => {
  try {
    const userId = req.header('x-user-id');
    if (!userId || !mongoose.isValidObjectId(userId)) {
      return res.status(401).json({ message: 'Please log in to perform this action' });
    }
    const user = await User.findById(userId);
    if (!user) {
      return res.status(401).json({ message: 'Please log in to perform this action' });
    }
    req.user = user;
    next();
  } catch (err) {
    next(err);
  }
};

module.exports = { requireUser };
