const asyncHandler = require('../middleware/async.middleware');
const User = require('../models/User.model');
const Burnout = require('../models/Burnout.model');
const Alert = require('../models/Alert.model');
const Performance = require('../models/Performance.model');
const { successResponse } = require('../utils/response.util');

const getManagerDashboard = asyncHandler(async (req, res) => {
  const managerId = req.user._id;

  const team = await User.find({ managerId, role: 'EMPLOYEE' });

  const burnoutStats = await Burnout.find({
    employee: { $in: team.map(e => e._id) }
  });

  const alerts = await Alert.find({ manager: managerId, acknowledged: false });

  const performance = await Performance.find({
    employee: { $in: team.map(e => e._id) }
  });

  successResponse(res, {
    teamSize: team.length,
    burnoutStats,
    alerts,
    performance
  }, 'Manager dashboard data');
});

module.exports = {
  getManagerDashboard
};
