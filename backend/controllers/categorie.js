// Controller des catégories : reçoit la requête et renvoie la réponse
const categorieService = require('../services/categorie');

// GET /api/categories : liste de toutes les catégories
exports.getAll = async (req, res) => {
  try {
    const categories = await categorieService.getAll();
    return res.status(200).json(categories);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: 'Erreur lors de la récupération des catégories.' });
  }
};