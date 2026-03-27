const express = require('express');
const protect = require('../middleware/auth.middleware');
const authorize = require('../middleware/role.middleware');

const {
  calculateMyBurnout,
  getMyBurnout,
  getTeamBurnout,
  getAllBurnout
} = require('../controllers/burnout.controller');

const router = express.Router();

router.post(
  '/calculate',
  protect,
  authorize('EMPLOYEE', 'MANAGER'),
  calculateMyBurnout
);

router.get(
  '/me',
  protect,
  authorize('EMPLOYEE', 'MANAGER'),
  getMyBurnout
);

router.get(
  '/team',
  protect,
  authorize('MANAGER'),
  getTeamBurnout
);

router.get(
  '/all',
  protect,
  authorize('HR'),
  getAllBurnout
);

module.exports = router;
