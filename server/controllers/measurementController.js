const Measurement = require('../models/Measurement');

// @desc    Create a measurement
// @route   POST /api/measurements
// @access  Private
const createMeasurement = async (req, res) => {
  try {
    const measurement = await Measurement.create({
      user: req.user._id,
      ...req.body
    });

    res.status(201).json(measurement);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get all measurements for a user
// @route   GET /api/measurements
// @access  Private
const getMeasurements = async (req, res) => {
  try {
    const measurements = await Measurement.find({ user: req.user._id })
      .sort({ date: -1 });
    res.json(measurements);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get a single measurement
// @route   GET /api/measurements/:id
// @access  Private
const getMeasurementById = async (req, res) => {
  try {
    const measurement = await Measurement.findById(req.params.id);

    if (measurement && measurement.user.toString() === req.user._id.toString()) {
      res.json(measurement);
    } else {
      res.status(404).json({ message: 'Measurement not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update a measurement
// @route   PUT /api/measurements/:id
// @access  Private
const updateMeasurement = async (req, res) => {
  try {
    const measurement = await Measurement.findById(req.params.id);

    if (measurement && measurement.user.toString() === req.user._id.toString()) {
      Object.keys(req.body).forEach(key => {
        measurement[key] = req.body[key] || measurement[key];
      });

      const updatedMeasurement = await measurement.save();
      res.json(updatedMeasurement);
    } else {
      res.status(404).json({ message: 'Measurement not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete a measurement
// @route   DELETE /api/measurements/:id
// @access  Private
const deleteMeasurement = async (req, res) => {
  try {
    const measurement = await Measurement.findById(req.params.id);

    if (measurement && measurement.user.toString() === req.user._id.toString()) {
      await measurement.deleteOne();
      res.json({ message: 'Measurement removed' });
    } else {
      res.status(404).json({ message: 'Measurement not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get latest measurements
// @route   GET /api/measurements/latest
// @access  Private
const getLatestMeasurements = async (req, res) => {
  try {
    const latest = await Measurement.findOne({ user: req.user._id })
      .sort({ date: -1 });

    res.json(latest || {});
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get measurement stats
// @route   GET /api/measurements/stats
// @access  Private
const getMeasurementStats = async (req, res) => {
  try {
    const measurements = await Measurement.find({ user: req.user._id })
      .sort({ date: 1 });

    if (measurements.length === 0) {
      return res.json({});
    }

    const first = measurements[0];
    const last = measurements[measurements.length - 1];

    const stats = {
      totalMeasurements: measurements.length,
      firstMeasurement: first,
      lastMeasurement: last
    };

    // Calculate changes if both measurements exist
    if (first.weight && last.weight) {
      stats.weightChange = last.weight - first.weight;
    }
    if (first.chest && last.chest) {
      stats.chestChange = last.chest - first.chest;
    }
    if (first.waist && last.waist) {
      stats.waistChange = last.waist - first.waist;
    }

    res.json(stats);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  createMeasurement,
  getMeasurements,
  getMeasurementById,
  updateMeasurement,
  deleteMeasurement,
  getLatestMeasurements,
  getMeasurementStats
};