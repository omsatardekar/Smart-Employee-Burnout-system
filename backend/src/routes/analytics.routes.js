const express = require('express');
const protect = require('../middleware/auth.middleware');
const authorize = require('../middleware/role.middleware');
const {
  getMyPerformance,
  getTeamPerformance,
  getOrgSummary
} = require('../controllers/analytics.controller');

const router = express.Router();

router.get('/my-performance', protect, authorize('EMPLOYEE'), getMyPerformance);
router.get('/team-performance', protect, authorize('MANAGER'), getTeamPerformance);
router.get('/org-summary', protect, authorize('HR'), getOrgSummary);

module.exports = router;
