const express = require('express');
const photoController = require('../controllers/photoController');
const commentRoutes = require('./commentRoutes');
const { requireUser } = require('../middleware/auth');
const { upload } = require('../middleware/upload');
const { validatePhoto } = require('../middleware/validation');

const router = express.Router();

// Photos
router.get('/', photoController.getAll);
router.get('/:id', photoController.getOne);
// requireUser runs before multer so unauthenticated users cannot write files to disk
router.post('/', requireUser, upload.single('image'), validatePhoto, photoController.create);
router.delete('/:id', requireUser, photoController.remove);

// Comments are a nested resource: /api/photos/:id/comments
router.use('/:id/comments', commentRoutes);

module.exports = router;
