var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');
const verifierCleApi = require('./middlewares/apiKey');
const cors = require('cors');
// Connexion à la base de données
const sequelize = require('./db/sequelize');
const helmet = require('helmet');

const testConnexion = async () => {
  try {
    await sequelize.authenticate();
    console.log('Connexion à la base de données réussie');
  } catch (error) {
    console.error('Erreur de connexion à la base de données :', error.message);
  }
};

testConnexion();

var indexRouter = require('./routes/index');
const categorieRouter = require('./routes/categorie');
const artisanRouter = require('./routes/artisan');
var usersRouter = require('./routes/users');

var app = express();

// Helmet : ajoute des en-têtes HTTP de sécurité à toutes les réponses
app.use(helmet());
app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));

app.use('/', indexRouter);
// CORS : seul le front de l'application peut appeler l'API depuis un navigateur
app.use(cors({
  origin: process.env.FRONT_URL,
  methods: ['GET', 'POST'],
  allowedHeaders: ['Content-Type', 'x-api-key']
}));
// Toutes les routes /api nécessitent la clé d'API
app.use('/api', verifierCleApi);
app.use('/api/categories', categorieRouter);
app.use('/api/artisans', artisanRouter);
app.use('/users', usersRouter);



module.exports = app;
