import { body, param } from 'express-validator';

export const registerValidation = [
    body('email')
    .trim()
    .isEmail().withMessage('Invalid email format')
    .normalizeEmail(),

    body('password')
    .isLength({ min: 6 }).withMessage('Password must be at least 6 characters long')
    .matches(/\d/).withMessage('Password must contain a number')
    .matches(/[a-z]/).withMessage('Password must contain a lowercase letter')
    .matches(/[A-Z]/).withMessage('Password must contain an uppercase letter')
    .matches(/[@$!%*?&]/).withMessage('Password must contain a special character'),

    body('fullName')
    .notEmpty().withMessage('Name is required')
    .isLength({ max: 50 }).withMessage('Name can be at most 50 characters long')
    .trim(),
];

export const loginValidation = [
    body('email')
    .trim()
    .normalizeEmail()
    .isEmail().withMessage('Invalid email format'),
    body('password').notEmpty().withMessage('Password is required'),
];

export const forgotPasswordValidation = [
    body('email')
    .trim()
    .normalizeEmail()
    .isEmail().withMessage('Invalid email format'),
];  
export const resetPasswordValidation = [
    body('newPassword')
    .isLength({ min: 6 }).withMessage('Password must be at least 6 characters long')
    .matches(/\d/).withMessage('Password must contain a number')
    .matches(/[a-z]/).withMessage('Password must contain a lowercase letter')
    .matches(/[A-Z]/).withMessage('Password must contain an uppercase letter')
    .matches(/[@$!%*?&]/).withMessage('Password must contain a special character'),
];  

export const updateProfileValidation = [
    body('email').optional().isEmail().withMessage('Invalid email format'),
    body('name').optional().notEmpty().withMessage('Name cannot be empty'),
];  

export const verifyEmailValidation = [
    param('verificationToken')
        .notEmpty()
        .withMessage('Verification token is required'),
];
export const resendVerificationEmailValidation = [
    body('email')
    .isEmail().withMessage('Invalid email format'),

    
];
