const express = require('express');
const { signup, signin, signout, forgotPassword, resetPassword } = require('../controllers/auth');
const { userSignupValidator, userSigninValidator, passwordResetValidator } = require('../validator');
const router = express.Router();

// Assurez-vous que les routes sont correctes
router.post('/signup', userSignupValidator, signup);
router.post('/signin', userSigninValidator, signin); // Cette ligne doit exister
router.get('/signout', signout);
router.put('/forgot-password', forgotPassword);
router.put('/reset-password', passwordResetValidator, resetPassword);

module.exports = router;