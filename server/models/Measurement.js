const mongoose = require('mongoose');

const measurementSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  weight: {
    type: Number
  },
  bodyFat: {
    type: Number
  },
  chest: {
    type: Number
  },
  waist: {
    type: Number
  },
  hips: {
    type: Number
  },
  leftBicep: {
    type: Number
  },
  rightBicep: {
    type: Number
  },
  leftThigh: {
    type: Number
  },
  rightThigh: {
    type: Number
  },
  leftCalf: {
    type: Number
  },
  rightCalf: {
    type: Number
  },
  notes: {
    type: String
  },
  date: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Measurement', measurementSchema);