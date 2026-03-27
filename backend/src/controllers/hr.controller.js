const User = require('../models/User.model');
const asyncHandler = require('../middleware/async.middleware');

exports.createUser = asyncHandler(async (req, res) => {
  const user = await User.create(req.body);
  res.status(201).json({ success: true, data: user });
});

exports.getAllUsers = asyncHandler(async (req, res) => {
  const users = await User.find().select('-password');
  res.json({ success: true, data: users });
});

exports.assignManager = asyncHandler(async (req, res) => {
  const { employeeId, managerId } = req.body;

  const employee = await User.findById(employeeId);

  if (!employee || employee.role !== 'EMPLOYEE') {
    res.status(400);
    throw new Error('Invalid employee');
  }

  employee.managerId = managerId || null;
  await employee.save();

  res.json({
    success: true,
    message: 'Manager assigned successfully',
    data: employee
  });
});

exports.updateDepartment = asyncHandler(async (req, res) => {
  const { userId, department } = req.body;

  const user = await User.findById(userId);
  if (!user) {
    res.status(404);
    throw new Error('User not found');
  }

  user.department = department;
  await user.save();

  res.json({
    success: true,
    message: 'Department updated successfully',
    data: user
  });
});
