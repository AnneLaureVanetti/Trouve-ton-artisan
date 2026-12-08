// Routes des artisans
const express = require('express');
const router = express.Router();
const artisanController = require('../controllers/artisan');

// GET /api/artisans/top : liste des trois artisans du mois
router.get('/top', artisanController.getTop);

// GET /api/artisans/categorie/:id : artisans d'une catégorie
router.get('/categorie/:id', artisanController.getByCategorie);

// GET /api/artisans/recherche : recherche d'artisans par nom
router.get('/recherche', artisanController.search);

// GET /api/artisans/:id : fiche complète d'un artisan
router.get('/:id', artisanController.getById);

// POST /api/artisans/:id/contact : envoi d'un message à un artisan
router.post('/:id/contact', artisanController.contact);

module.exports = router;