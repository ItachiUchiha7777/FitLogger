const express = require('express');
const router = express.Router();
const {
  createWorkout,
  getWorkouts,
  getWorkoutById,
  updateWorkout,
  deleteWorkout,
  getWorkoutStats,
  toggleFavorite
} = require('../controllers/workoutController');
const { protect } = require('../middleware/authMiddleware');

// All workout routes are protected
router.use(protect);

// Main routes
router.route('/')
  .post(createWorkout)
  .get(getWorkouts);

// Stats route
router.get('/stats', getWorkoutStats);

// Individual workout routes
router.route('/:id')
  .get(getWorkoutById)
  .put(updateWorkout)
  .delete(deleteWorkout);

// Toggle favorite
router.put('/:id/favorite', toggleFavorite);

module.exports = router;