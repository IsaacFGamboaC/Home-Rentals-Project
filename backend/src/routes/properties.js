const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/auth');
const { 
  getAllProperties, 
  getPropertyById, 
  getPropertiesStats 
} = require('../controllers/propertiesController');

router.get('/', authMiddleware, getAllProperties);

router.get('/stats', authMiddleware, getPropertiesStats);

router.get('/:id', authMiddleware, getPropertyById);

module.exports = router;
