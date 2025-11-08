const jwt = require('jsonwebtoken');
require('dotenv').config();
const User = require('../models/user');
const { sendEmail } = require('../services/emailService');

exports.signup = async (req, res) => {
    try {
        const user = new User(req.body);
        const savedUser = await user.save();

        // Masquer les informations sensibles
        savedUser.salt = undefined;
        savedUser.hashed_password = undefined;

        res.status(201).json({ 
            message: 'User created successfully',
            user: savedUser 
        });
    } catch (err) {
        res.status(400).json({
            error: 'Signup failed',
            details: err.message
        });
    }
};

exports.signin = async (req, res) => {
    const { email, password } = req.body;

    try {
        const user = await User.findOne({ email });

        if (!user) {
            return res.status(401).json({
                error: 'User with that email does not exist. Please signup.'
            });
        }

        if (!user.authenticate(password)) {
            return res.status(401).json({
                error: 'Email and password do not match'
            });
        }

        const token = jwt.sign({ 
            _id: user._id, 
            role: user.role 
        }, process.env.JWT_SECRET, {
            expiresIn: '1d'
        });

        // Optionnel : cookie pour les applications web traditionnelles
        res.cookie('t', token, { 
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            maxAge: 24 * 60 * 60 * 1000 // 1 jour
        });

        const { _id, name, email: userEmail, role } = user;
        return res.json({ 
            token, 
            user: { _id, email: userEmail, name, role } 
        });

    } catch (err) {
        return res.status(500).json({
            error: 'Signin failed',
            details: err.message
        });
    }
};

exports.signout = async (req, res) => {
    try {
        res.clearCookie('t');
        return res.json({ message: 'Signout successful!' });
    } catch (err) {
        return res.status(500).json({ 
            error: 'Signout failed', 
            details: err.message 
        });
    }
};

// Les autres fonctions restent similaires...

exports.forgotPassword = async (req, res) => {
    try {
        if (!req.body || !req.body.email) {
            return res.status(400).json({ message: 'Email is required in request body' });
        }

        const { email } = req.body;
        console.log('Forgot password request for email:', email);

        const user = await User.findOne({ email });
        if (!user) {
            return res.status(401).json({ error: 'User with that email does not exist!' });
        }

        const token = jwt.sign(
            { _id: user._id, iss: process.env.APP_NAME },
            process.env.JWT_SECRET,
            { expiresIn: '1h' }
        );

        const emailData = {
            from: 'noreply@node-react.com',
            to: email,
            subject: 'Password Reset Instructions',
            text: `Please use the following link to reset your password: ${process.env.CLIENT_URL}/reset-password/${token}`,
            html: `<p>Please use the following link to reset your password:</p> <p>${process.env.CLIENT_URL}/reset-password/${token}</p>`
        };

        await user.updateOne({ resetPasswordLink: token });

        sendEmail(emailData);

        res.status(200).json({
            message: `Email has been sent to ${email}. Follow the instructions to reset your password.`
        });
    } catch (err) {
        res.status(500).json({ error: 'Error on forgot password request', details: err.message });
    }
};


exports.resetPassword = async (req, res) => {
    try {
        const { resetPasswordLink, newPassword } = req.body;

        if (!resetPasswordLink || !newPassword) {
            return res.status(400).json({ error: 'All fields are required.' });
        }

        const user = await User.findOne({ resetPasswordLink });
        if (!user) {
            return res.status(401).json({ error: 'Invalid or expired link!' });
        }

        user.password = newPassword;
        user.resetPasswordLink = '';
        user.updated = Date.now();

        await user.save();

        res.json({ message: 'Great! Now you can login with your new password.' });
    } catch (err) {
        res.status(500).json({ error: 'Reset password failed', details: err.message });
    }
};