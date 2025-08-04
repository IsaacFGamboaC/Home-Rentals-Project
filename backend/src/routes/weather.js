const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/auth');
const { 
  getWeatherByCoordinates, 
  getWeatherByCity 
} = require('../controllers/weatherController');

router.get('/coordinates', authMiddleware, getWeatherByCoordinates);

router.get('/city', authMiddleware, getWeatherByCity);

module.exports = router;
