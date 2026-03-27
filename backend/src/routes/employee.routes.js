const express = require('express');
const protect = require('../middleware/auth.middleware');
const authorize = require('../middleware/role.middleware');
const {
  getEmployeeDashboard
} = require('../controllers/employee.controller');

const router = express.Router();

router.get('/dashboard', protect, authorize('EMPLOYEE'), getEmployeeDashboard);

module.exports = router;
