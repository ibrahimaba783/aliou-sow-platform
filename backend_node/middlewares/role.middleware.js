// Vérifie que l'utilisateur connecté est un prof
const User = require('../models/user.model');

module.exports = async (req, res, next) => {
    try {
        const user = await User.findById(req.user.id);
        if (!user || user.role !== 'prof') {
            return res.status(403).json({ message: 'Accès réservé au professeur' });
        }
        next();
    } catch (error) {
        res.status(500).json({ message: 'Erreur serveur' });
    }
};