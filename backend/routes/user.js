const express = require('express');
const {
    userById,
    allUsers,
    getUser,
    addUser,
    updateUser,
    deleteUser,
    userPhoto
} = require('../controllers/user');
const { requireSignin, hasAuthorization } = require('../middlewares/auth');
const upload = require('../middlewares/uploadPhoto');
const router = express.Router();

// 🔥 ROUTE DE TEST SANS AUTHENTIFICATION - TEMPORAIRE
router.post('/test', addUser);

// 🔥 ADD a simple GET test route
router.get('/test-get', (req, res) => {
    res.json({ message: 'User route is working!' });
});

// Routes normales avec auth
router.get('/secret/:userId', (req, res) => {
    res.json({
        user: req.profile
    });
});

router.get('/all', allUsers);
router.post('/',  addUser);
router.get('/:userId', getUser);
router.delete('/:userId',  deleteUser);
router.put(
    '/:userId',
    upload.single('photo'),
    updateUser
);
router.get('/photo/:userId', userPhoto);

// Paramètre : charger automatiquement le user (get profile)
router.param('userId', userById);

module.exports = router;