// Regroupe les modèles et déclare les relations entre eux
const Categorie = require("./categorie");
const Specialite = require("./specialite");
const Artisan = require("./artisan");

// Une catégorie contient plusieurs spécialités / une spécialité appartient à une catégorie
Categorie.hasMany(Specialite, {
  foreignKey: "id_categorie",
  as: "specialites",
});
Specialite.belongsTo(Categorie, {
  foreignKey: "id_categorie",
  as: "categorie",
});

// Une spécialité regroupe plusieurs artisans / un artisan exerce une seule spécialité
Specialite.hasMany(Artisan, { foreignKey: "id_specialite", as: "artisans" });
Artisan.belongsTo(Specialite, {
  foreignKey: "id_specialite",
  as: "specialite",
});

module.exports = { Categorie, Specialite, Artisan };
