const Alert = require('../models/Alert.model');
const asyncHandler = require('../middleware/async.middleware');
const { successResponse } = require('../utils/response.util');

/**
 * @desc    Get alerts for logged-in manager
 * @route   GET /api/alerts/my
 * @access  MANAGER
 */
const getMyAlerts = asyncHandler(async (req, res) => {
  const alerts = await Alert.find({
    manager: req.user._id
  })
    .populate('employee', 'name email role department')
    .populate('manager', 'name email')
    .sort({ createdAt: -1 });

  successResponse(res, alerts, 'My alerts');
});

/**
 * @desc    Get all alerts (HR)
 * @route   GET /api/alerts/all
 * @access  HR
 */
const getAllAlerts = asyncHandler(async (req, res) => {
  const alerts = await Alert.find()
    .populate('employee', 'name email role department')
    .populate('manager', 'name email')
    .sort({ createdAt: -1 });

  successResponse(res, alerts, 'All alerts');
});

/**
 * @desc    Acknowledge an alert
 * @route   PUT /api/alerts/:id/acknowledge
 * @access  HR, MANAGER
 */
const acknowledgeAlert = asyncHandler(async (req, res) => {
  const alert = await Alert.findById(req.params.id);

  if (!alert) {
    res.status(404);
    throw new Error('Alert not found');
  }

  /**
   * Authorization rules:
   * - HR can acknowledge ANY alert
   * - Manager can acknowledge ONLY their own alerts
   */
  if (
    req.user.role !== 'HR' &&
    (!alert.manager ||
      alert.manager.toString() !== req.user._id.toString())
  ) {
    res.status(403);
    throw new Error('Not authorized to acknowledge this alert');
  }

  if (alert.acknowledged) {
    return successResponse(res, alert, 'Alert already acknowledged');
  }

  alert.acknowledged = true;
  await alert.save();

  successResponse(res, alert, 'Alert acknowledged');
});

module.exports = {
  getMyAlerts,
  getAllAlerts,
  acknowledgeAlert
};
