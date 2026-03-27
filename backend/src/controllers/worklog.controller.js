const asyncHandler = require('../middleware/async.middleware');
const WorkLog = require('../models/WorkLog.model');
const { successResponse } = require('../utils/response.util');

exports.createWorkLog = asyncHandler(async (req, res) => {
  const { hours, task } = req.body;

  if (!hours || !task) {
    return res.status(400).json({
      success: false,
      message: 'Hours and task are required'
    });
  }

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const log = await WorkLog.findOneAndUpdate(
    {
      employee: req.user._id,
      date: today
    },
    {
      employee: req.user._id,
      date: today,
      hours: Number(hours),
      task
    },
    {
      upsert: true,
      new: true
    }
  );

  successResponse(res, log, 'Work log saved');
});

exports.getMyWorkLogs = asyncHandler(async (req, res) => {
  const logs = await WorkLog.find({
    employee: req.user._id
  }).sort({ createdAt: -1 });

  successResponse(res, logs || [], 'My work logs');
});

exports.getTeamWorkLogs = asyncHandler(async (req, res) => {
  const logs = await WorkLog.find()
    .populate({
      path: 'employee',
      match: { managerId: req.user._id },
      select: 'name email'
    })
    .sort({ createdAt: -1 });

  const filteredLogs = logs.filter(l => l.employee);

  successResponse(res, filteredLogs, 'Team work logs');
});
