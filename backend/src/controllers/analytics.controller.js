const asyncHandler = require('../middleware/async.middleware');
const Performance = require('../models/Performance.model');
const User = require('../models/User.model');
const { calculatePerformance } = require('../services/performance.service');
const { successResponse } = require('../utils/response.util');

const getMyPerformance = asyncHandler(async (req, res) => {
  const performance = await calculatePerformance(req.user._id);
  successResponse(res, performance, 'My performance data');
});

const getTeamPerformance = asyncHandler(async (req, res) => {
  const employees = await User.find({ managerId: req.user._id });

  const results = await Promise.all(
    employees.map(emp => calculatePerformance(emp._id))
  );

  successResponse(res, results.filter(Boolean), 'Team performance data');
});

const getOrgSummary = asyncHandler(async (req, res) => {
  const totalEmployees = await User.countDocuments({ role: 'EMPLOYEE' });
  const avgPerformance = await Performance.aggregate([
    { $group: { _id: null, avgScore: { $avg: '$score' } } }
  ]);

  successResponse(res, {
    totalEmployees,
    avgPerformance: avgPerformance[0]?.avgScore || 0
  }, 'Organization analytics');
});

module.exports = {
  getMyPerformance,
  getTeamPerformance,
  getOrgSummary
};
