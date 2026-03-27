const express = require('express');
const protect = require('../middleware/auth.middleware');
const authorize = require('../middleware/role.middleware');
const {
  getManagerDashboard
} = require('../controllers/manager.controller');

const router = express.Router();

router.get('/dashboard', protect, authorize('MANAGER'), getManagerDashboard);

module.exports = router;
