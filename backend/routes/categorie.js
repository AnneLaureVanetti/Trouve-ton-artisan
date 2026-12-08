// Routes des catégories
const express = require('express');
const router = express.Router();
const categorieController = require('../controllers/categorie');

// GET /api/categories : liste des catégories
router.get('/', categorieController.getAll);

module.exports = router;