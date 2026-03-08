const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const {
  uploadPhoto,
  getPhotos,
  getPhotoById,
  deletePhoto,
  getPhotosByBodyPart,
  updatePhotoNotes,
  getPhotoProgress
} = require('../controllers/photoController');
const { protect } = require('../middleware/authMiddleware');
const { upload } = require('../middleware/uploadMiddleware');

const photoValidation = [
  body('bodyPart').notEmpty().withMessage('Body part is required'),
  body('notes').optional().isString()
];

// All photo routes are protected
router.use(protect);

// Main routes
router.route('/')
  .post(upload.single('photo'), photoValidation, uploadPhoto)
  .get(getPhotos);

// Progress and stats
router.get('/progress', getPhotoProgress);
router.get('/bodypart/:bodyPart', getPhotosByBodyPart);

// Individual photo routes
router.route('/:id')
  .get(getPhotoById)
  .delete(deletePhoto)
  .put(upload.single('photo'), updatePhotoNotes);

module.exports = router;