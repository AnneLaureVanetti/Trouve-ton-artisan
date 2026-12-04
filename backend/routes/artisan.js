// Routes des artisans
const express = require('express');
const router = express.Router();
const artisanController = require('../controllers/artisan');

// GET /api/artisans/top : liste des trois artisans du mois
router.get('/top', artisanController.getTop);

module.exports = router;