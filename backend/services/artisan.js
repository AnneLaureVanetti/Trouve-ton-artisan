// Service des artisans : les requêtes à la base de données
const { Artisan, Specialite, Categorie } = require('../models');
const { Op } = require('sequelize');

// Informations affichées sur une carte d'artisan (jamais l'e-mail)
const attributsCarte = ['id_artisan', 'nom_artisan', 'note', 'ville'];
const includeSpecialite = { model: Specialite, as: 'specialite', attributes: ['nom_specialite'] };

// Récupère les artisans du mois (top = true), avec le nom de leur spécialité
exports.getTop = async () => {
  return await Artisan.findAll({
    where: { top: true },
    attributes: attributsCarte,
    include: [includeSpecialite],
    order: [['note', 'DESC']],
    limit: 3
  });
};

// Récupère les artisans d'une catégorie, triés par nom
exports.getByCategorie = async (idCategorie) => {
  return await Artisan.findAll({
    attributes: attributsCarte,
    include: [{
      ...includeSpecialite,
      where: { id_categorie: idCategorie }
    }],
    order: [['nom_artisan', 'ASC']]
  });
};

// Recherche les artisans dont le nom contient le texte saisi
exports.search = async (texte) => {
  return await Artisan.findAll({
    where: { nom_artisan: { [Op.like]: `%${texte}%` } },
    attributes: attributsCarte,
    include: [includeSpecialite],
    order: [['nom_artisan', 'ASC']]
  });
};

// Récupère la fiche complète d'un artisan grâce à son identifiant
exports.getById = async (idArtisan) => {
  return await Artisan.findByPk(idArtisan, {
    attributes: [...attributsCarte, 'a_propos', 'site_web'],
    include: [{...includeSpecialite,
     include: [
          {
            model: Categorie,
            as: 'categorie',
            attributes: ['id_categorie', 'nom_categorie']
          }]
        }]
  });
};

// Récupère le nom et l'e-mail d'un artisan, uniquement pour l'envoi du message de contact
// (cet e-mail n'est jamais renvoyé au front)
exports.getContactById = async (idArtisan) => {
  return await Artisan.findByPk(idArtisan, {
    attributes: ['nom_artisan', 'email']
  });
};