const User = require('../models/User.model');
const asyncHandler = require('../middleware/async.middleware');
const { successResponse } = require('../utils/response.util');

/**
 * @desc    Get my profile
 * @route   GET /api/users/me
 */
const getMyProfile = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id)
    .populate('managerId', 'name email')
    .select('-password');

  successResponse(res, user, 'My profile');
});

/**
 * @desc    Update my profile
 * @route   PUT /api/users/me
 */
const updateMyProfile = asyncHandler(async (req, res) => {
  const { name, currentPassword, newPassword } = req.body;

  const user = await User.findById(req.user._id).select('+password');

  if (!user) {
    res.status(404);
    throw new Error('User not found');
  }

  // Update name
  if (name) user.name = name;

  // Password change flow
  if (newPassword) {
    if (!currentPassword) {
      res.status(400);
      throw new Error('Current password is required');
    }

    const isMatch = await user.matchPassword(currentPassword);
    if (!isMatch) {
      res.status(401);
      throw new Error('Current password is incorrect');
    }

    user.password = newPassword;
  }

  await user.save();

  successResponse(res, null, 'Profile updated successfully');
});



module.exports = {
  getMyProfile,
  updateMyProfile
};
