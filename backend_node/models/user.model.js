const mongoose = require('mongoose');

const userSchema = new mongoose.Schema(
    {
        nom: {
            type: String,
            required: true,
        },
        prenom: {
            type: String,
            required: true,
        },
        email: {
            type: String,
            required: true,
            unique: true,
        },
        password: {
            type: String,
            required: true,
        },
        role: {
            type: String,
            enum: ['etudiant', 'prof'],
            default: 'etudiant',
        },
        niveau: {
            type: String,
            enum: ['4ème', '3ème', '2nde S', '1ère S', 'TS'],
            required: false,
        },
        // Pour la réinitialisation du mot de passe
        resetToken: {
            type: String,
            default: null,
        },
        resetTokenExpire: {
            type: Date,
            default: null,
        },
    },
    { timestamps: true }
);

module.exports = mongoose.model('User', userSchema);