// Modèle Sequelize de la table "categorie"
const { DataTypes } = require("sequelize");
const sequelize = require("../db/sequelize");

const Categorie = sequelize.define(
  "Categorie",
  {
    id_categorie: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    nom_categorie: {
      type: DataTypes.STRING(100),
      allowNull: false,
      unique: true,
    },
  },
  {
    tableName: "categorie",
    timestamps: false,
  },
);

module.exports = Categorie;
