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