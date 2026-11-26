const express = require('express');
const commentController = require('../controllers/commentController');
const { requireUser } = require('../middleware/auth');
const { validateComment } = require('../middleware/validation');

// Comment routes nested under a photo: mounted at /api/photos/:id/comments
// (mergeParams lets this router read :id from the parent path).
const router = express.Router({ mergeParams: true });

router.get('/', commentController.getForPhoto);
router.post('/', requireUser, validateComment, commentController.create);

module.exports = router;
