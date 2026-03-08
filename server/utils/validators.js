const { body } = require('express-validator');

const validateRegister = [
  body('name').notEmpty().withMessage('Name is required').trim(),
  body('email').isEmail().withMessage('Please enter a valid email').normalizeEmail(),
  body('password')
    .isLength({ min: 6 })
    .withMessage('Password must be at least 6 characters long')
    .matches(/\d/)
    .withMessage('Password must contain at least one number'),
];

const validateLogin = [
  body('email').isEmail().withMessage('Please enter a valid email').normalizeEmail(),
  body('password').notEmpty().withMessage('Password is required'),
];

const validateWorkout = [
  body('name').notEmpty().withMessage('Workout name is required'),
  body('type').isIn([
    'chest-triceps', 'back-biceps', 'legs', 'shoulders', 
    'full-body', 'cardio', 'hiit', 'yoga', 'other'
  ]).withMessage('Invalid workout type'),
  body('duration').isNumeric().withMessage('Duration must be a number'),
  body('exercises').isArray().withMessage('Exercises must be an array'),
];

module.exports = {
  validateRegister,
  validateLogin,
  validateWorkout,
};