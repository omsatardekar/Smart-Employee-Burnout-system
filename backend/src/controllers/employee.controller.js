const asyncHandler = require('../middleware/async.middleware');
const WorkLog = require('../models/WorkLog.model');
const Feedback = require('../models/Feedback.model');
const Burnout = require('../models/Burnout.model');
const Performance = require('../models/Performance.model');
const { successResponse } = require('../utils/response.util');

const getEmployeeDashboard = asyncHandler(async (req, res) => {
  const employeeId = req.user._id;

  const latestWorkLog = await WorkLog.findOne({ employee: employeeId })
    .sort({ date: -1 });

  const latestFeedback = await Feedback.findOne({ employee: employeeId })
    .sort({ date: -1 });

  const burnout = await Burnout.findOne({ employee: employeeId });
  const performance = await Performance.findOne({ employee: employeeId });

  successResponse(res, {
    latestWorkLog,
    latestFeedback,
    burnout,
    performance
  }, 'Employee dashboard data');
});

module.exports = {
  getEmployeeDashboard
};
