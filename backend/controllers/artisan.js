// Controller des artisans : reçoit la requête et renvoie la réponse
const artisanService = require('../services/artisan');

// GET /api/artisans/top : liste des artisans du mois
exports.getTop = async (req, res) => {
  try {
    const artisans = await artisanService.getTop();
    return res.status(200).json(artisans);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: 'Erreur lors de la récupération des artisans du mois.' });
  }
};

// GET /api/artisans/categorie/:id : artisans d'une catégorie
exports.getByCategorie = async (req, res) => {
  // Validation : l'identifiant doit être un nombre entier positif
  const idCategorie = Number(req.params.id);
  if (!Number.isInteger(idCategorie) || idCategorie <= 0) {
    return res.status(400).json({ message: "L'identifiant de la catégorie est invalide." });
  }

  try {
    const artisans = await artisanService.getByCategorie(idCategorie);
    return res.status(200).json(artisans);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: 'Erreur lors de la récupération des artisans de la catégorie.' });
  }
};