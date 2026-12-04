// Controller des artisans : reçoit la requête et renvoie la réponse
const artisanService = require("../services/artisan");

// GET /api/artisans/top : liste des artisans du mois
exports.getTop = async (req, res) => {
  try {
    const artisans = await artisanService.getTop();
    return res.status(200).json(artisans);
  } catch (error) {
    console.error(error);
    return res
      .status(500)
      .json({
        message: "Erreur lors de la récupération des artisans du mois.",
      });
  }
};

// GET /api/artisans/categorie/:id : artisans d'une catégorie
exports.getByCategorie = async (req, res) => {
  // Validation : l'identifiant doit être un nombre entier positif
  const idCategorie = Number(req.params.id);
  if (!Number.isInteger(idCategorie) || idCategorie <= 0) {
    return res
      .status(400)
      .json({ message: "L'identifiant de la catégorie est invalide." });
  }

  try {
    const artisans = await artisanService.getByCategorie(idCategorie);
    return res.status(200).json(artisans);
  } catch (error) {
    console.error(error);
    return res
      .status(500)
      .json({
        message: "Erreur lors de la récupération des artisans de la catégorie.",
      });
  }
};

// GET /api/artisans/recherche?nom=... : recherche d'artisans par nom
exports.search = async (req, res) => {
  const texte = req.query.nom;

  // Validation : un texte non vide, de 100 caractères maximum
  if (
    typeof texte !== "string" ||
    texte.trim().length === 0 ||
    texte.trim().length > 100
  ) {
    return res
      .status(400)
      .json({ message: "Le texte de recherche est invalide." });
  }

  try {
    const artisans = await artisanService.search(texte.trim());
    return res.status(200).json(artisans);
  } catch (error) {
    console.error(error);
    return res
      .status(500)
      .json({ message: "Erreur lors de la recherche des artisans." });
  }
};

// GET /api/artisans/:id : fiche d'un artisan
exports.getById = async (req, res) => {
  // Validation : l'identifiant doit être un nombre entier positif
  const idArtisan = Number(req.params.id);
  if (!Number.isInteger(idArtisan) || idArtisan <= 0) {
    return res
      .status(400)
      .json({ message: "L'identifiant de l'artisan est invalide." });
  }
  try {
    const artisan = await artisanService.getById(idArtisan);
    if (!artisan) {
      return res.status(404).json({ message: "Artisan introuvable." });
    }
    return res.status(200).json(artisan);
  } catch (error) {
    console.error(error);
    return res
      .status(500)
      .json({ message: "Erreur lors de la récupération de la fiche artisan." });
  }
};
