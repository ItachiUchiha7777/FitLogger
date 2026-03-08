const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const {
  getUserProfile,
  updateUserProfile,
  deleteUserAccount,
  getDashboardStats,
  updateSettings,
  getActivityLog,
  exportUserData
} = require('../controllers/userController');
const { protect } = require('../middleware/authMiddleware');

const settingsValidation = [
  body('notifications.workoutReminders').optional().isBoolean(),
  body('notifications.measurementReminders').optional().isBoolean(),
  body('notifications.weeklyProgress').optional().isBoolean(),
  body('notifications.newFeatures').optional().isBoolean(),
  body('units.weight').optional().isIn(['kg', 'lbs']),
  body('units.distance').optional().isIn(['km', 'mi']),
  body('privacy.profileVisibility').optional().isIn(['public', 'private', 'followers']),
  body('privacy.showMeasurements').optional().isBoolean()
];

// All user routes are protected
router.use(protect);

// Profile routes
router.get('/profile', getUserProfile);
router.put('/profile', updateUserProfile);
router.delete('/account', deleteUserAccount);

// Dashboard and stats
router.get('/dashboard-stats', getDashboardStats);
router.get('/activity-log', getActivityLog);

// Settings
router.put('/settings', settingsValidation, updateSettings);

// Data export
router.get('/export-data', exportUserData);

module.exports = router;