const Workout = require('../models/Workout');

// @desc    Create a workout
// @route   POST /api/workouts
// @access  Private
const createWorkout = async (req, res) => {
  try {
    const { name, type, duration, calories, exercises, notes, date } = req.body;

    const workout = await Workout.create({
      user: req.user._id,
      name,
      type,
      duration,
      calories,
      exercises,
      notes,
      date: date || Date.now()
    });

    res.status(201).json(workout);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get all workouts for a user
// @route   GET /api/workouts
// @access  Private
const getWorkouts = async (req, res) => {
  try {
    const workouts = await Workout.find({ user: req.user._id })
      .sort({ date: -1 });
    res.json(workouts);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get a single workout
// @route   GET /api/workouts/:id
// @access  Private
const getWorkoutById = async (req, res) => {
  try {
    const workout = await Workout.findById(req.params.id);

    if (workout && workout.user.toString() === req.user._id.toString()) {
      res.json(workout);
    } else {
      res.status(404).json({ message: 'Workout not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update a workout
// @route   PUT /api/workouts/:id
// @access  Private
const updateWorkout = async (req, res) => {
  try {
    const workout = await Workout.findById(req.params.id);

    if (workout && workout.user.toString() === req.user._id.toString()) {
      workout.name = req.body.name || workout.name;
      workout.type = req.body.type || workout.type;
      workout.duration = req.body.duration || workout.duration;
      workout.calories = req.body.calories || workout.calories;
      workout.exercises = req.body.exercises || workout.exercises;
      workout.notes = req.body.notes || workout.notes;
      workout.favorite = req.body.favorite !== undefined ? req.body.favorite : workout.favorite;

      const updatedWorkout = await workout.save();
      res.json(updatedWorkout);
    } else {
      res.status(404).json({ message: 'Workout not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete a workout
// @route   DELETE /api/workouts/:id
// @access  Private
const deleteWorkout = async (req, res) => {
  try {
    const workout = await Workout.findById(req.params.id);

    if (workout && workout.user.toString() === req.user._id.toString()) {
      await workout.deleteOne();
      res.json({ message: 'Workout removed' });
    } else {
      res.status(404).json({ message: 'Workout not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get workout stats
// @route   GET /api/workouts/stats
// @access  Private
const getWorkoutStats = async (req, res) => {
  try {
    const workouts = await Workout.find({ user: req.user._id });

    const totalWorkouts = workouts.length;
    const totalDuration = workouts.reduce((sum, w) => sum + w.duration, 0);
    const totalCalories = workouts.reduce((sum, w) => sum + (w.calories || 0), 0);
    const favoriteWorkouts = workouts.filter(w => w.favorite).length;

    // Get workouts this week
    const oneWeekAgo = new Date();
    oneWeekAgo.setDate(oneWeekAgo.getDate() - 7);
    const workoutsThisWeek = workouts.filter(w => new Date(w.date) >= oneWeekAgo).length;

    res.json({
      totalWorkouts,
      totalDuration,
      totalCalories,
      favoriteWorkouts,
      workoutsThisWeek
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Toggle favorite
// @route   PUT /api/workouts/:id/favorite
// @access  Private
const toggleFavorite = async (req, res) => {
  try {
    const workout = await Workout.findById(req.params.id);

    if (workout && workout.user.toString() === req.user._id.toString()) {
      workout.favorite = !workout.favorite;
      await workout.save();
      res.json({ favorite: workout.favorite });
    } else {
      res.status(404).json({ message: 'Workout not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  createWorkout,
  getWorkouts,
  getWorkoutById,
  updateWorkout,
  deleteWorkout,
  getWorkoutStats,
  toggleFavorite
};