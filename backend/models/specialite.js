// Modèle Sequelize de la table "specialite"
const { DataTypes } = require("sequelize");
const sequelize = require("../db/sequelize");

const Specialite = sequelize.define(
  "Specialite",
  {
    id_specialite: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    nom_specialite: {
      type: DataTypes.STRING(100),
      allowNull: false,
      unique: true,
    },
    id_categorie: {
      type: DataTypes.INTEGER,
      allowNull: true,
    },
  },
  {
    tableName: "specialite",
    timestamps: false,
  },
);

module.exports = Specialite;
