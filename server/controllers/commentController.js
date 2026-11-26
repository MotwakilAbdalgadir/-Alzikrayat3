const Photo = require('../models/Photo');
const Comment = require('../models/Comment');

const userFields = 'firstName lastName';

// GET /api/photos/:id/comments
const getForPhoto = async (req, res, next) => {
  try {
    const photo = await Photo.findById(req.params.id);
    if (!photo) return res.status(404).json({ message: 'Photo not found' });
    const comments = await Comment.find({ photoId: photo._id })
      .sort({ dateTime: 1 })
      .populate('userId', userFields);
    res.status(200).json(comments);
  } catch (err) {
    next(err);
  }
};

// POST /api/photos/:id/comments
const create = async (req, res, next) => {
  try {
    const photo = await Photo.findById(req.params.id);
    if (!photo) return res.status(404).json({ message: 'Photo not found' });
    const comment = await Comment.create({
      photoId: photo._id,
      userId: req.user._id,
      comment: req.body.comment,
    });
    await comment.populate('userId', userFields);
    res.status(201).json(comment);
  } catch (err) {
    next(err);
  }
};

module.exports = { getForPhoto, create };
