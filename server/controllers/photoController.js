const fs = require('fs/promises');
const path = require('path');
const Photo = require('../models/Photo');
const Comment = require('../models/Comment');
const { uploadDir } = require('../middleware/upload');

const userFields = 'firstName lastName email location occupation';

// GET /api/photos
const getAll = async (req, res, next) => {
  try {
    const photos = await Photo.find().sort({ dateTime: -1 }).populate('userId', userFields);
    res.status(200).json(photos);
  } catch (err) {
    next(err);
  }
};

// GET /api/photos/:id
const getOne = async (req, res, next) => {
  try {
    const photo = await Photo.findById(req.params.id).populate('userId', userFields);
    if (!photo) return res.status(404).json({ message: 'Photo not found' });
    res.status(200).json(photo);
  } catch (err) {
    next(err);
  }
};

// POST /api/photos (multipart: image + title + description)
const create = async (req, res, next) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'An image file is required (field name: "image")' });
    }
    const photo = await Photo.create({
      userId: req.user._id,
      fileName: req.file.filename,
      title: req.body.title,
      description: req.body.description,
    });
    await photo.populate('userId', userFields);
    res.status(201).json(photo);
  } catch (err) {
    // Do not leave an orphan file if the DB insert failed
    if (req.file) await fs.unlink(req.file.path).catch(() => {});
    next(err);
  }
};

// DELETE /api/photos/:id (owner only, validated server-side)
const remove = async (req, res, next) => {
  try {
    const photo = await Photo.findById(req.params.id);
    if (!photo) return res.status(404).json({ message: 'Photo not found' });
    if (photo.userId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'You can only delete your own photos' });
    }
    await Comment.deleteMany({ photoId: photo._id });
    await photo.deleteOne();
    // Remove the stored file; basename() guards against path traversal
    await fs.unlink(path.join(uploadDir, path.basename(photo.fileName))).catch(() => {});
    res.status(200).json({ message: 'Photo deleted' });
  } catch (err) {
    next(err);
  }
};

module.exports = { getAll, getOne, create, remove };
