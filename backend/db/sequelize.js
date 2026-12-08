// Connexion à la base de données MySQL avec Sequelize
const { Sequelize, DECIMAL } = require('sequelize');

// Les informations de connexion viennent des variables d'environnement (.env.dev)
const sequelize = new Sequelize(
  process.env.DB_NAME,
  process.env.DB_USER,
  process.env.DB_PASSWORD,
  {
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    dialect: 'mysql',
    dialectOptions: {
    decimalNumbers:true 
    },
    logging: false
  }
);

module.exports = sequelize;