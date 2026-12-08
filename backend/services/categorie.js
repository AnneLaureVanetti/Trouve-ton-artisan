// Service des catégories : les requêtes à la base de données
const { Categorie } = require('../models');

// Récupère toutes les catégories, dans l'ordre de leur identifiant
exports.getAll = async () => {
  return await Categorie.findAll({
    attributes: ['id_categorie', 'nom_categorie'],
    order: [['id_categorie', 'ASC']]
  });
};