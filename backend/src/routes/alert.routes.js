const express = require('express');
const protect = require('../middleware/auth.middleware');
const authorize = require('../middleware/role.middleware');

const {
  getMyAlerts,
  getAllAlerts,
  acknowledgeAlert
} = require('../controllers/alert.controller');

const router = express.Router();

/**
 * @desc    Get alerts for logged-in manager
 * @route   GET /api/alerts/my
 * @access  MANAGER
 */
router.get(
  '/my',
  protect,
  authorize('MANAGER'),
  getMyAlerts
);

/**
 * @desc    Acknowledge alert
 * @route   PATCH /api/alerts/:id/acknowledge
 * @access  HR, MANAGER
 */
router.patch(
  '/:id/acknowledge',
  protect,
  authorize('HR', 'MANAGER'),
  acknowledgeAlert
);

/**
 * @desc    Get all alerts
 * @route   GET /api/alerts/all
 * @access  HR
 */
router.get(
  '/all',
  protect,
  authorize('HR'),
  getAllAlerts
);

module.exports = router;
