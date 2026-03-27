const express = require('express');
const protect = require('../middleware/auth.middleware');
const authorize = require('../middleware/role.middleware');

const {
  submitFeedback,
  getMyFeedback,
  getTeamFeedback,
  getAllFeedback
} = require('../controllers/feedback.controller');

const router = express.Router();

router.post(
  '/',
  protect,
  authorize('EMPLOYEE', 'MANAGER'),
  submitFeedback
);

router.get(
  '/my',
  protect,
  authorize('EMPLOYEE', 'MANAGER'),
  getMyFeedback
);

router.get(
  '/team',
  protect,
  authorize('MANAGER'),
  getTeamFeedback
);

router.get(
  '/all',
  protect,
  authorize('HR'),
  getAllFeedback
);

module.exports = router;
