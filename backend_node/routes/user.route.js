const express = require('express');
const {
    inscription,
    connexion,
    motDePasseOublie,
    reinitialiserMotDePasse,
    monProfil,
} = require('../controller/user.controller');

const authMiddleware = require('../middlewares/user.middleware');

const router = express.Router();

router.post('/inscription', inscription);
router.post('/connexion',  connexion);
router.post('/mot-de-passe-oublie', motDePasseOublie);
router.post('/reinitialiser/:token', reinitialiserMotDePasse);
router.get('/profil', authMiddleware, monProfil);  

module.exports = router;