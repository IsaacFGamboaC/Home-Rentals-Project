const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/auth');
const { login, verifyToken, getProfile } = require('../controllers/authController');

router.post('/login', login);

router.get('/verify', authMiddleware, verifyToken);

router.get('/profile', authMiddleware, getProfile);

router.post('/logout', authMiddleware, (req, res) => {
  res.status(200).json({
    message: 'Logout successful',
    note: 'Token should be removed from client-side storage'
  });
});

module.exports = router;
