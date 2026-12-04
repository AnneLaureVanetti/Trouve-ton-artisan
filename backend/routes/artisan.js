// Routes des artisans
const express = require('express');
const router = express.Router();
const artisanController = require('../controllers/artisan');

// GET /api/artisans/top : liste des trois artisans du mois
router.get('/top', artisanController.getTop);

// GET /api/artisans/categorie/:id : artisans d'une catégorie
router.get('/categorie/:id', artisanController.getByCategorie);

module.exports = router;