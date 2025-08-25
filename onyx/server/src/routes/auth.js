const express = require('express');
const router = express.Router();
const { validateLogin, login } = require('../controllers/authController');

router.post('/login', validateLogin, login);

module.exports = router;

