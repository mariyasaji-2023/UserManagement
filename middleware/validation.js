const { body } = require('express-validator');

// Validation rules for user creation
const createUserValidation = [
  body('name')
    .trim()
    .isLength({ min: 2, max: 50 })
    .withMessage('Name must be between 2 and 50 characters')
    .matches(/^[a-zA-Z\s]+$/)
    .withMessage('Name can only contain letters and spaces'),

  body('email')
    .trim()
    .isEmail()
    .withMessage('Please provide a valid email address')
    .normalizeEmail(),

  body('phone')
    .trim()
    .matches(/^(\+\d{1,3}[- ]?)?\d{10}$/)
    .withMessage('Please provide a valid phone number (10 digits with optional country code)'),

  body('company')
    .trim()
    .isLength({ min: 1, max: 100 })
    .withMessage('Company name is required and must not exceed 100 characters'),

  body('address.street')
    .trim()
    .isLength({ min: 1 })
    .withMessage('Street address is required'),

  body('address.city')
    .trim()
    .isLength({ min: 1 })
    .withMessage('City is required')
    .matches(/^[a-zA-Z\s]+$/)
    .withMessage('City can only contain letters and spaces'),

  body('address.zipcode')
    .trim()
    .matches(/^[0-9]{5}(-[0-9]{4})?$/)
    .withMessage('Please provide a valid zipcode (XXXXX or XXXXX-XXXX format)'),

  body('address.geo.lat')
    .isFloat({ min: -90, max: 90 })
    .withMessage('Latitude must be a number between -90 and 90'),

  body('address.geo.lng')
    .isFloat({ min: -180, max: 180 })
    .withMessage('Longitude must be a number between -180 and 180')
];

// Validation rules for user update (all fields optional)
const updateUserValidation = [
  body('name')
    .optional()
    .trim()
    .isLength({ min: 2, max: 50 })
    .withMessage('Name must be between 2 and 50 characters')
    .matches(/^[a-zA-Z\s]+$/)
    .withMessage('Name can only contain letters and spaces'),

  body('email')
    .optional()
    .trim()
    .isEmail()
    .withMessage('Please provide a valid email address')
    .normalizeEmail(),

  body('phone')
    .optional()
    .trim()
    .matches(/^(\+\d{1,3}[- ]?)?\d{10}$/)
    .withMessage('Please provide a valid phone number (10 digits with optional country code)'),

  body('company')
    .optional()
    .trim()
    .isLength({ min: 1, max: 100 })
    .withMessage('Company name must not exceed 100 characters'),

  body('address.street')
    .optional()
    .trim()
    .isLength({ min: 1 })
    .withMessage('Street address cannot be empty'),

  body('address.city')
    .optional()
    .trim()
    .isLength({ min: 1 })
    .withMessage('City cannot be empty')
    .matches(/^[a-zA-Z\s]+$/)
    .withMessage('City can only contain letters and spaces'),

  body('address.zipcode')
    .optional()
    .trim()
    .matches(/^[0-9]{5}(-[0-9]{4})?$/)
    .withMessage('Please provide a valid zipcode (XXXXX or XXXXX-XXXX format)'),

  body('address.geo.lat')
    .optional()
    .isFloat({ min: -90, max: 90 })
    .withMessage('Latitude must be a number between -90 and 90'),

  body('address.geo.lng')
    .optional()
    .isFloat({ min: -180, max: 180 })
    .withMessage('Longitude must be a number between -180 and 180')
];

module.exports = {
  createUserValidation,
  updateUserValidation
};