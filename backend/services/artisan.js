// Service des artisans : les requêtes à la base de données
const { Artisan, Specialite } = require('../models');

// Récupère les artisans du mois (top = true), avec le nom de leur spécialité
exports.getTop = async () => {
  return await Artisan.findAll({
    where: { top: true },
    attributes: ['id_artisan', 'nom_artisan', 'note', 'ville'],
    include: [{
      model: Specialite,
      as: 'specialite',
      attributes: ['nom_specialite']
    }],
    order: [['note', 'DESC']],
    limit: 3
  });
};

// Récupère les artisans d'une catégorie, triés par nom
exports.getByCategorie = async (idCategorie) => {
  return await Artisan.findAll({
    attributes: ['id_artisan', 'nom_artisan', 'note', 'ville'],
    include: [{
      model: Specialite,
      as: 'specialite',
      attributes: ['nom_specialite'],
      where: { id_categorie: idCategorie }
    }],
    order: [['nom_artisan', 'ASC']]
  });
};