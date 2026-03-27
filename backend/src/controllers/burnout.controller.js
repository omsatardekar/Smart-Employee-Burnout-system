const asyncHandler = require('../middleware/async.middleware');
const { calculateBurnout } = require('../services/burnout.service');
const { createAlertIfNeeded } = require('../services/alert.service');
const Burnout = require('../models/Burnout.model');
const { successResponse } = require('../utils/response.util');

const calculateMyBurnout = asyncHandler(async (req, res) => {
  const result = await calculateBurnout(req.user._id);

  if (!result) {
    return res.status(400).json({
      success: false,
      message: 'Not enough data to calculate burnout'
    });
  }

  await createAlertIfNeeded(result);

  successResponse(res, result, 'Burnout calculated');
});

const getMyBurnout = asyncHandler(async (req, res) => {
  const record = await Burnout.findOne({
    employee: req.user._id
  }).sort({ updatedAt: -1 });

  if (!record) {
    return successResponse(
      res,
      {
        score: 0,
        riskLevel: 'LOW',
        updatedAt: new Date()
      },
      'Burnout data not available yet'
    );
  }

  successResponse(res, record, 'My burnout data');
});

const getTeamBurnout = asyncHandler(async (req, res) => {
  const data = await Burnout.find()
    .populate({
      path: 'employee',
      match: { managerId: req.user._id },
      select: 'name email department'
    });

  const filtered = data.filter(b => b.employee);
  successResponse(res, filtered, 'Team burnout data');
});

const getAllBurnout = asyncHandler(async (req, res) => {
  const data = await Burnout.find()
    .populate('employee', 'name email role department');

  successResponse(res, data, 'All burnout data');
});

module.exports = {
  calculateMyBurnout,
  getMyBurnout,
  getTeamBurnout,
  getAllBurnout
};
