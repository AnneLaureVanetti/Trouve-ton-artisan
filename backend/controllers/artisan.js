// Controller des artisans : reçoit la requête et renvoie la réponse
const artisanService = require("../services/artisan");
const mailService = require('../services/mail');
const validator = require('validator');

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


// Vérifie qu'une valeur est un texte dont la longueur (sans espaces autour) est entre min et max
const estTexteValide = (valeur, min, max) => {
  return typeof valeur === 'string' && valeur.trim().length >= min && valeur.trim().length <= max;
};

// Vérifie les données du formulaire de contact : renvoie un message d'erreur, ou null si tout est valide
const validerContact = ({ nom, email, objet, message }) => {
  if (!estTexteValide(nom, 2, 100)) {
    return 'Le nom doit contenir entre 2 et 100 caractères.';
  }
  if (!estTexteValide(email, 5, 255) || !validator.isEmail(email.trim())) {
    return "L'adresse e-mail est invalide.";
  }
  if (!estTexteValide(objet, 2, 150) || objet.includes('\n')) {
    return "L'objet doit contenir entre 2 et 150 caractères, sur une seule ligne.";
  }
  if (!estTexteValide(message, 10, 2000)) {
    return 'Le message doit contenir entre 10 et 2000 caractères.';
  }
  return null;
};

// POST /api/artisans/:id/contact : envoi d'un message à un artisan
exports.contact = async (req, res) => {
  // Validation de l'identifiant de l'artisan
  const idArtisan = Number(req.params.id);
  if (!Number.isInteger(idArtisan) || idArtisan <= 0) {
    return res.status(400).json({ message: "L'identifiant de l'artisan est invalide." });
  }

  // Validation des champs du formulaire
  const erreur = validerContact(req.body);
  if (erreur) {
    return res.status(400).json({ message: erreur });
  }

  try {
    const artisan = await artisanService.getContactById(idArtisan);
    if (!artisan) {
      return res.status(404).json({ message: 'Artisan introuvable.' });
    }

    // Envoi de l'e-mail avec les données nettoyées des espaces inutiles
    await mailService.envoyerMessage(artisan, {
      nom: req.body.nom.trim(),
      email: req.body.email.trim(),
      objet: req.body.objet.trim(),
      message: req.body.message.trim()
    });

    return res.status(200).json({ message: 'Votre message a bien été envoyé. Une réponse vous sera apportée sous 48h.' });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Erreur lors de l'envoi du message." });
  }
};
