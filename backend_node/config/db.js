const mongoose = require('mongoose');

// creation d'une fonction pour se connecter a la base de donnees
const connectDB = async () => {

try {
// Attendre la connexion a la base de donnees
await mongoose.connect(process.env.URL_MONGO);
console.log('MongoDB connecte');


} catch (error) {
// reuperer les erreurs
    console.log('erreur mongoDB');
    console.log('erreur mongoDB', error);

    // process.exit(0) -> le programme s'est termine avec succes
    // process.exit(1) -> le programme s'est termine avec une erreur
    process.exit(1);
 }
} 

module.exports = connectDB
