const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const {
  createGoal,
  getGoals,
  getGoalById,
  updateGoal,
  deleteGoal,
  updateGoalProgress,
  getActiveGoals,
  getGoalStats
} = require('../controllers/goalController');
const { protect } = require('../middleware/authMiddleware');

const goalValidation = [
  body('title').notEmpty().withMessage('Goal title is required'),
  body('type').isIn(['weight', 'workout', 'measurement', 'habit', 'custom'])
    .withMessage('Invalid goal type'),
  body('target').isNumeric().withMessage('Target must be a number'),
  body('unit').notEmpty().withMessage('Unit is required'),
  body('deadline').optional().isISO8601().toDate(),
  body('reminder').optional().isBoolean()
];

const progressValidation = [
  body('progress').isNumeric().withMessage('Progress must be a number')
];

// All goal routes are protected
router.use(protect);

// Main routes
router.route('/')
  .post(goalValidation, createGoal)
  .get(getGoals);

// Active goals and stats
router.get('/active', getActiveGoals);
router.get('/stats', getGoalStats);

// Individual goal routes
router.route('/:id')
  .get(getGoalById)
  .put(goalValidation, updateGoal)
  .delete(deleteGoal);

// Progress update
router.put('/:id/progress', progressValidation, updateGoalProgress);

module.exports = router;