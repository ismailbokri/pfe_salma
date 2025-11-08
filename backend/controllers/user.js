const mongoose = require('mongoose');
const User = require('../models/user'); // Assurez-vous que le chemin est correct

exports.userById = async (req, res, next, id) => {
    try {
        // Vérification que l'ID est un ObjectId valide
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                success: false,
                error: 'ID utilisateur invalide'
            });
        }

        const user = await User.findById(id).select('name email role created updated');
        
        if (!user) {
            return res.status(404).json({
                success: false,
                error: 'Utilisateur non trouvé'
            });
        }

        req.profile = user;
        next();
    } catch (err) {
        console.error('Error finding user by ID:', err);
        res.status(500).json({
            success: false,
            error: 'Erreur serveur lors de la recherche utilisateur'
        });
    }
};

exports.allUsers = async (req, res) => {
    try {
        const users = await User.find().select('name email updated created role');
        res.json({
            success: true,
            count: users.length,
            users: users
        });
    } catch (err) {
        console.error('Error fetching users:', err);
        res.status(500).json({ 
            success: false,
            error: 'Erreur lors de la récupération des utilisateurs.' 
        });
    }
};

exports.getUser = (req, res) => {
    try {
        res.json({
            success: true,
            user: req.profile
        });
    } catch (err) {
        console.error('Error getting user:', err);
        res.status(500).json({
            success: false,
            error: 'Erreur lors de la récupération de l\'utilisateur'
        });
    }
};

exports.addUser = async (req, res) => {
    try {
        const { name, email, password, role } = req.body;

        // Validation des données
        if (!name || !email || !password) {
            return res.status(400).json({
                success: false,
                error: 'Tous les champs sont obligatoires'
            });
        }

        // Vérifier si l'utilisateur existe déjà
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({
                success: false,
                error: 'Un utilisateur avec cet email existe déjà'
            });
        }

        // Créer le nouvel utilisateur
        const newUser = new User({
            name,
            email,
            password,
            role: role || 'user'
        });

        const savedUser = await newUser.save();
        
        res.status(201).json({
            success: true,
            message: 'Utilisateur créé avec succès',
            user: {
                _id: savedUser._id,
                name: savedUser.name,
                email: savedUser.email,
                role: savedUser.role,
                created: savedUser.created
            }
        });

    } catch (err) {
        console.error('Error adding user:', err);
        res.status(500).json({
            success: false,
            error: 'Erreur lors de la création de l\'utilisateur'
        });
    }
};

exports.updateUser = async (req, res) => {
    try {
        const { name, email, role } = req.body;
        const userId = req.profile._id;

        const updatedUser = await User.findByIdAndUpdate(
            userId,
            { 
                name, 
                email, 
                role,
                updated: Date.now()
            },
            { new: true, runValidators: true }
        ).select('name email role updated created');

        if (!updatedUser) {
            return res.status(404).json({
                success: false,
                error: 'Utilisateur non trouvé'
            });
        }

        res.json({
            success: true,
            message: 'Utilisateur mis à jour avec succès',
            user: updatedUser
        });

    } catch (err) {
        console.error('Error updating user:', err);
        res.status(500).json({
            success: false,
            error: 'Erreur lors de la mise à jour de l\'utilisateur'
        });
    }
};

exports.deleteUser = async (req, res) => {
    try {
        const userId = req.profile._id;
        
        const deletedUser = await User.findByIdAndDelete(userId);
        
        if (!deletedUser) {
            return res.status(404).json({
                success: false,
                error: 'Utilisateur non trouvé'
            });
        }

        res.json({
            success: true,
            message: 'Utilisateur supprimé avec succès'
        });

    } catch (err) {
        console.error('Error deleting user:', err);
        res.status(500).json({
            success: false,
            error: 'Erreur lors de la suppression de l\'utilisateur'
        });
    }
};

exports.userPhoto = (req, res, next) => {
    if (req.profile.photo && req.profile.photo.data) {
        res.set('Content-Type', req.profile.photo.contentType);
        return res.send(req.profile.photo.data);
    }
    next();
};