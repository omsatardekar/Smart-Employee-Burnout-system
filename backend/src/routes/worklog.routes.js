const express = require('express');
const protect = require('../middleware/auth.middleware');
const authorize = require('../middleware/role.middleware');

const {
  createWorkLog,
  getMyWorkLogs,
  getTeamWorkLogs
} = require('../controllers/worklog.controller');

const router = express.Router();

router.post(
  '/',
  protect,
  authorize('EMPLOYEE'),
  createWorkLog
);

router.get(
  '/my',
  protect,
  authorize('EMPLOYEE'),
  getMyWorkLogs
);

router.get(
  '/team', 
  protect, 
  authorize('MANAGER'), 
  getTeamWorkLogs
);


module.exports = router;
