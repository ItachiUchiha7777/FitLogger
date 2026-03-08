const express = require('express');
const router = express.Router();
const {
  createMeasurement,
  getMeasurements,
  getMeasurementById,
  updateMeasurement,
  deleteMeasurement,
  getLatestMeasurements,
  getMeasurementStats
} = require('../controllers/measurementController');
const { protect } = require('../middleware/authMiddleware');

// All measurement routes are protected
router.use(protect);

// Main routes
router.route('/')
  .post(createMeasurement)
  .get(getMeasurements);

// Stats routes
router.get('/stats', getMeasurementStats);
router.get('/latest', getLatestMeasurements);

// Individual measurement routes
router.route('/:id')
  .get(getMeasurementById)
  .put(updateMeasurement)
  .delete(deleteMeasurement);

module.exports = router;