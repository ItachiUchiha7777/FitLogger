const mongoose = require('mongoose');

const bodyPhotoSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  bodyPart: {
    type: String,
    enum: [
      'front', 'back', 'side', 'chest', 'back-muscles', 
      'biceps', 'triceps', 'shoulders', 'abs', 
      'quads', 'hamstrings', 'calves'
    ],
    required: true,
  },
  image: {
    url: {
      type: String,
      required: true,
    },
    publicId: {
      type: String,
      required: true,
    },
  },
  notes: String,
  date: {
    type: Date,
    default: Date.now,
    required: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

// Index for efficient querying
bodyPhotoSchema.index({ user: 1, bodyPart: 1, date: -1 });

module.exports = mongoose.model('BodyPhoto', bodyPhotoSchema);