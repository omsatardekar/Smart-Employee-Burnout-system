const express = require('express');
const protect = require('../middleware/auth.middleware');
const authorize = require('../middleware/role.middleware');

const {
  createUser,
  getAllUsers,
  assignManager,
  updateDepartment
} = require('../controllers/hr.controller');

const router = express.Router();

router.use(protect);
router.use(authorize('HR'));

router.post('/create-user', createUser);
router.get('/users', getAllUsers);
router.patch('/assign-manager', assignManager);
router.patch('/update-department', updateDepartment);

module.exports = router;
