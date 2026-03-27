const express = require('express');
const { login, register } = require('../controllers/auth.controller');
const protect = require('../middleware/auth.middleware');
const authorize = require('../middleware/role.middleware');

const router = express.Router();

router.post('/login', login);
router.post('/register', protect, authorize('HR'), register);

module.exports = router;
