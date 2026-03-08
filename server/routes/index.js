const express = require('express');
const router = express.Router();

// Import all route modules
const authRoutes = require('./authRoutes');
const workoutRoutes = require('./workoutRoutes');
const measurementRoutes = require('./measurementRoutes');
const photoRoutes = require('./photoRoutes');
const goalRoutes = require('./goalRoutes');
const userRoutes = require('./userRoutes');

// API routes
router.use('/auth', authRoutes);
router.use('/workouts', workoutRoutes);
router.use('/measurements', measurementRoutes);
router.use('/photos', photoRoutes);
router.use('/goals', goalRoutes);
router.use('/users', userRoutes);

// Health check route
router.get('/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'FitLogger API is running',
    timestamp: new Date().toISOString()
  });
});

module.exports = router;3