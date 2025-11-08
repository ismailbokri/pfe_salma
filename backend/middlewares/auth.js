const { expressjwt: expressJwt } = require('express-jwt');

exports.requireSignin = expressJwt({
    secret: process.env.JWT_SECRET,
    algorithms: ['HS256'],
    userProperty: 'auth',
});


exports.hasAuthorization = (req, res, next) => {
    const sameUser = req.profile && req.auth && req.profile._id.equals(req.auth._id);
    const adminUser = req.auth && req.auth.role === 'admin';

    if (!sameUser && !adminUser) {
        return res.status(403).json({ error: 'Accès refusé.' });
    }
    next();
};