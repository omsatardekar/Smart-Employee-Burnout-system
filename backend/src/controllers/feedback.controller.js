const asyncHandler = require('../middleware/async.middleware');
const Feedback = require('../models/Feedback.model');
const { successResponse } = require('../utils/response.util');
const { createAlertFromFeedback } = require('../services/feedback.service'); // Import alert creator

const submitFeedback = asyncHandler(async (req, res) => {
  const {
    stressLevel,
    workloadLevel,
    jobSatisfaction,
    comments
  } = req.body;

  if (
    stressLevel === undefined ||
    workloadLevel === undefined ||
    jobSatisfaction === undefined
  ) {
    return res.status(400).json({
      success: false,
      message:
        'Stress level, workload level, and job satisfaction are required'
    });
  }

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const feedback = await Feedback.findOneAndUpdate(
    {
      employee: req.user._id,
      date: today
    },
    {
      employee: req.user._id,
      date: today,
      stressLevel,
      workloadLevel,
      jobSatisfaction,
      comments
    },
    {
      upsert: true,
      new: true
    }
  );

  await createAlertFromFeedback({
    employee: req.user._id,
    rating: jobSatisfaction
  });

  successResponse(res, feedback, 'Feedback saved');
});

const getMyFeedback = asyncHandler(async (req, res) => {
  const feedback = await Feedback.find({
    employee: req.user._id
  }).sort({ date: -1 });

  successResponse(res, feedback, 'My feedback history');
});

const getTeamFeedback = asyncHandler(async (req, res) => {
  const feedback = await Feedback.find()
    .populate({
      path: 'employee',
      match: { managerId: req.user._id },
      select: 'name email'
    })
    .sort({ date: -1 });

  const filtered = feedback.filter(f => f.employee);
  successResponse(res, filtered, 'Team feedback');
});

const getAllFeedback = asyncHandler(async (req, res) => {
  const feedback = await Feedback.find()
    .populate({
      path: 'employee',
      select: 'name email role managerId',
      populate: {
        path: 'managerId',
        select: 'name email'
      }
    })
    .sort({ date: -1 });

  successResponse(res, feedback, 'All employee feedback');
});

module.exports = {
  submitFeedback,
  getMyFeedback,
  getTeamFeedback,
  getAllFeedback
};
