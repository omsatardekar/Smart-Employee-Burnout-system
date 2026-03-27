const express = require('express');
const protect = require('../middleware/auth.middleware');
const {
  getMyProfile,
  updateMyProfile
} = require('../controllers/user.controller');

const router = express.Router();

router.get('/me', protect, getMyProfile);
router.put('/me', protect, updateMyProfile);

module.exports = router;
