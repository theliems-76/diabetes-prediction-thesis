const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');

// Định nghĩa các đường dẫn
// URL đầy đủ sẽ là: http://localhost:5000/api/auth/register
router.post('/register', authController.register);

// URL đầy đủ sẽ là: http://localhost:5000/api/auth/login
router.post('/login', authController.login);

module.exports = router;