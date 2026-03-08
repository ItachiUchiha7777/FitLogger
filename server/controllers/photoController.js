const BodyPhoto = require('../models/BodyPhoto');
const { cloudinary } = require('../utils/cloudinary');

// @desc    Upload body photo
// @route   POST /api/photos
// @access  Private
const uploadPhoto = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ 
        success: false, 
        message: 'Please upload a photo' 
      });
    }

    const { bodyPart, notes } = req.body;

    if (!bodyPart) {
      return res.status(400).json({ 
        success: false, 
        message: 'Body part is required' 
      });
    }

    const photo = await BodyPhoto.create({
      user: req.user._id,
      bodyPart,
      notes,
      image: {
        url: req.file.path,
        publicId: req.file.filename,
      },
    });

    res.status(201).json({
      success: true,
      data: photo,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ 
      success: false, 
      message: 'Server error' 
    });
  }
};

// @desc    Get all photos for a user
// @route   GET /api/photos
// @access  Private
const getPhotos = async (req, res) => {
  try {
    const { bodyPart, limit = 50 } = req.query;

    const query = { user: req.user._id };

    if (bodyPart) {
      query.bodyPart = bodyPart;
    }

    const photos = await BodyPhoto.find(query)
      .sort({ date: -1 })
      .limit(parseInt(limit));

    res.json({
      success: true,
      data: photos,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ 
      success: false, 
      message: 'Server error' 
    });
  }
};

// @desc    Get single photo
// @route   GET /api/photos/:id
// @access  Private
const getPhoto = async (req, res) => {
  try {
    const photo = await BodyPhoto.findById(req.params.id);

    if (!photo) {
      return res.status(404).json({ 
        success: false, 
        message: 'Photo not found' 
      });
    }

    // Check user ownership
    if (photo.user.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ 
        success: false, 
        message: 'Not authorized' 
      });
    }

    res.json({
      success: true,
      data: photo,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ 
      success: false, 
      message: 'Server error' 
    });
  }
};

// @desc    Delete photo
// @route   DELETE /api/photos/:id
// @access  Private
const deletePhoto = async (req, res) => {
  try {
    const photo = await BodyPhoto.findById(req.params.id);

    if (!photo) {
      return res.status(404).json({ 
        success: false, 
        message: 'Photo not found' 
      });
    }

    // Check user ownership
    if (photo.user.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ 
        success: false, 
        message: 'Not authorized' 
      });
    }

    // Delete from Cloudinary
    await cloudinary.uploader.destroy(photo.image.publicId);

    // Delete from database
    await photo.deleteOne();

    res.json({
      success: true,
      message: 'Photo deleted successfully',
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ 
      success: false, 
      message: 'Server error' 
    });
  }
};

// @desc    Get progress photos by body part
// @route   GET /api/photos/progress/:bodyPart
// @access  Private
const getProgressPhotos = async (req, res) => {
  try {
    const { bodyPart } = req.params;

    const photos = await BodyPhoto.find({
      user: req.user._id,
      bodyPart,
    })
      .sort({ date: -1 })
      .limit(10);

    res.json({
      success: true,
      data: photos,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ 
      success: false, 
      message: 'Server error' 
    });
  }
};

module.exports = {
  uploadPhoto,
  getPhotos,
  getPhoto,
  deletePhoto,
  getProgressPhotos,
};