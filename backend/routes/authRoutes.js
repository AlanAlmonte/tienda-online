const express = require('express');
const router = express.Router();

const {
    registro,
    login
} = require('../controllers/authController');

// registrar usuario
router.post('/registro', registro);

// iniciar sesion
router.post('/login', login);

module.exports = router;