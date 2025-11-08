const { check, validationResult } = require('express-validator');

const handleValidation = (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        const firstError = errors.array()[0].msg;
        return res.status(400).json({ error: firstError });
    }
    next();
};

exports.userSignupValidator = [
    check('name', 'Name is required').notEmpty(),
    check('email', 'Email must be between 3 to 32 characters')
        .isEmail()
        .withMessage('Email must contain @')
        .isLength({ min: 4, max: 2000 }),
    check('password', 'Password is required').notEmpty(),
    check('password')
        .isLength({ min: 6 })
        .withMessage('Password must contain at least 6 characters')
        .matches(/\d/)
        .withMessage('Password must contain a number'),
    handleValidation
];

exports.userSigninValidator = [
    check('email')
        .isEmail()
        .withMessage('Please type your valid email address')
        .isLength({ min: 4, max: 32 })
        .withMessage('Email must be between 4 to 32 characters'),
    check('password', 'Password is required').notEmpty(),
    handleValidation
];

exports.passwordResetValidator = [
    check('newPassword', 'Password is required').notEmpty(),
    check('newPassword')
        .isLength({ min: 6 })
        .withMessage('Password must be at least 6 characters')
        .matches(/\d/)
        .withMessage('Password must contain a number'),
    handleValidation
];