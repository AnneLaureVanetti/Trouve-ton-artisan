//bibliothèque
const express = require('express');
const logger = require('morgan');
const helmet = require('helmet');
const cors = require('cors');
const expressRateLimit = require('express-rate-limit');

//fichier projet
const sequelize = require('./db/sequelize'); // Connexion à la base de données
const verifierCleApi = require('./middlewares/apiKey');
const categorieRouter = require('./routes/categorie');
const artisanRouter = require('./routes/artisan');

const testConnexion = async () => {
  try {
    await sequelize.authenticate();
    console.log('Connexion à la base de données réussie');
  } catch (error) {
    console.error('Erreur de connexion à la base de données :', error.message);
  }
};

testConnexion();

const app = express();

// Helmet : ajoute des en-têtes HTTP de sécurité à toutes les réponses
app.use(helmet());
app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// CORS : seul le front de l'application peut appeler l'API depuis un navigateur
app.use(cors({
  origin: process.env.FRONT_URL,
  methods: ['GET', 'POST'],
  allowedHeaders: ['Content-Type', 'x-api-key']
}));

// Limitation : 100 requêtes maximum par adresse IP toutes les 15 minutes
const limiteur = expressRateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 100,
  standardHeaders: 'draft-7',
  legacyHeaders: false,
  message: { message: 'Trop de requêtes, veuillez réessayer plus tard.' }
});
app.use('/api', limiteur);

// Toutes les routes /api nécessitent la clé d'API
app.use('/api', verifierCleApi);
app.use('/api/categories', categorieRouter);
app.use('/api/artisans', artisanRouter);

// Route inexistante : réponse 404 en JSON
app.use((req, res) => {
  res.status(404).json({ message: 'Ressource introuvable.' });
});

// Gestionnaire d'erreurs global : aucune information technique n'est envoyée au client
app.use((err, req, res, next) => {
  console.error(err);
  const statut = err.status || 500;
  const message = statut < 500 ? 'Requête invalide.' : 'Une erreur interne est survenue.';
  res.status(statut).json({ message });
});

module.exports = app;
