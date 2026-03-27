const Alert = require('../models/Alert.model');
const User = require('../models/User.model');

const createAlertFromFeedback = async (feedback) => {

  if (feedback.rating > 2) return;

  const employee = await User.findById(feedback.employee)
    .select('name department managerId');

  if (!employee || !employee.managerId) return;

  const recommendations = [
    'Review recent feedback carefully',
    'Schedule discussion with employee',
    'Address reported concerns',
    'Provide necessary support'
  ];

  await Alert.findOneAndUpdate(
    {
      employee: employee._id,
      reason: 'FEEDBACK'
    },
    {
      employee: employee._id,
      manager: employee.managerId,

      employeeName: employee.name,
      department: employee.department || 'Not Assigned',

      riskLevel: 'HIGH',
      score: feedback.rating * 20, 
      recommendations,

      reason: 'FEEDBACK',
      acknowledged: false
    },
    {
      upsert: true,
      new: true
    }
  );
};

module.exports = {
  createAlertFromFeedback
};
