const User = require("../models/user.model");
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const nodemailer = require('nodemailer');
const crypto = require('crypto');


// INSCRIPTION

exports.inscription = async (req, res) => {
    try {
        const { nom, prenom, email, password, niveau } = req.body;

        // Vérifier si l'utilisateur existe déjà
        let user = await User.findOne({ email });
        if (user) {
            return res.status(400).json({ message: "Cet email est déjà utilisé" });
        }

        // Crypter le password
        const sel = await bcrypt.genSalt(10);
        const passwordHash = await bcrypt.hash(password, sel);

        // Créer l'utilisateur
        user = await User.create({
            nom,
            prenom,
            email,
            password: passwordHash,
            niveau,
        });

        // Générer le token
        const token = jwt.sign(
            { id: user._id },
            process.env.JWT_SECRET,
            { expiresIn: '30d' }
        );

        res.status(201).json({
            message: "Inscription réussie",
            token,
            user: {
                id: user._id,
                nom: user.nom,
                prenom: user.prenom,
                email: user.email,
                role: user.role,
                niveau: user.niveau,
            }
        });

    } catch (error) {
        res.status(500).json({ message: "Erreur serveur", error });
        console.log(error);
    }
};


// CONNEXION

exports.connexion = async (req, res) => {
    try {
        const { email, password } = req.body;

        // Vérifier si l'utilisateur existe
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(400).json({ message: "Email ou mot de passe incorrect" });
        }

        // Vérifier le mot de passe
        const correspond = await bcrypt.compare(password, user.password);
        if (!correspond) {
            return res.status(400).json({ message: "Email ou mot de passe incorrect" });
        }

        // Créer le token
        const token = jwt.sign(
            { id: user._id },
            process.env.JWT_SECRET,
            { expiresIn: '30d' }
        );

        res.json({
            message: "Connexion réussie",
            token,
            user: {
                id: user._id,
                nom: user.nom,
                prenom: user.prenom,
                email: user.email,
                role: user.role,
                niveau: user.niveau,
            }
        });

    } catch (error) {
        res.status(500).json({ message: "Erreur serveur", error });
        console.log(error);
    }
};


// MOT DE PASSE OUBLIÉ — envoyer l'email

exports.motDePasseOublie = async (req, res) => {
    try {
        const { email } = req.body;

        const user = await User.findOne({ email });
        if (!user) {
            // On renvoie quand même 200 pour ne pas révéler si l'email existe
            return res.status(200).json({ message: "Si cet email existe, un lien a été envoyé" });
        }

        // Générer un token de réinitialisation (valide 15 minutes)
        const resetToken = crypto.randomBytes(32).toString('hex');
        const resetTokenExpire = new Date(Date.now() + 15 * 60 * 1000); // +15 min

        // Sauvegarder dans la base
        user.resetToken = resetToken;
        user.resetTokenExpire = resetTokenExpire;
        await user.save();

        // Lien de réinitialisation (vers le frontend)
        const lien = `http://localhost:5173/reinitialiser-mdp/${resetToken}`;

        // Configurer nodemailer
        const transporter = nodemailer.createTransport({
            service: 'gmail',
            auth: {
                user: process.env.EMAIL_USER,
                pass: process.env.EMAIL_PASS,
            },
        });

        await transporter.sendMail({
            from: `"M. Aliou SOW - Cours en ligne" <${process.env.EMAIL_USER}>`,
            to: email,
            subject: "Réinitialisation de votre mot de passe",
            html: `
                <h2>Réinitialisation de mot de passe</h2>
                <p>Bonjour ${user.prenom},</p>
                <p>Cliquez sur le lien ci-dessous pour réinitialiser votre mot de passe :</p>
                <a href="${lien}" style="
                    background: #4f46e5;
                    color: white;
                    padding: 10px 20px;
                    text-decoration: none;
                    border-radius: 6px;
                    display: inline-block;
                    margin: 16px 0;
                ">Réinitialiser mon mot de passe</a>
                <p>Ce lien expire dans <strong>15 minutes</strong>.</p>
                <p>Si vous n'avez pas demandé cette réinitialisation, ignorez cet email.</p>
                <br>
                <p>— Plateforme de cours de M. Aliou SOW</p>
            `,
        });

        res.status(200).json({ message: "Email de réinitialisation envoyé" });

    } catch (error) {
        res.status(500).json({ message: "Erreur serveur", error });
        console.log(error);
    }
};


// RÉINITIALISER LE MOT DE PASSE

exports.reinitialiserMotDePasse = async (req, res) => {
    try {
        const { token } = req.params;
        const { nouveauPassword } = req.body;

        // Chercher l'utilisateur avec ce token encore valide
        const user = await User.findOne({
            resetToken: token,
            resetTokenExpire: { $gt: new Date() }, // token pas encore expiré
        });

        if (!user) {
            return res.status(400).json({ message: "Lien invalide ou expiré" });
        }

        // Hasher le nouveau mot de passe
        const sel = await bcrypt.genSalt(10);
        user.password = await bcrypt.hash(nouveauPassword, sel);

        // Effacer le token
        user.resetToken = null;
        user.resetTokenExpire = null;
        await user.save();

        res.json({ message: "Mot de passe réinitialisé avec succès" });

    } catch (error) {
        res.status(500).json({ message: "Erreur serveur", error });
        console.log(error);
    }
};


// PROFIL — utilisateur connecté

exports.monProfil = async (req, res) => {
    try {
        const user = await User.findById(req.user.id).select('-password -resetToken -resetTokenExpire');
        if (!user) return res.status(404).json({ message: "Utilisateur introuvable" });
        res.json(user);
    } catch (error) {
        res.status(500).json({ message: "Erreur serveur", error });
    }
};