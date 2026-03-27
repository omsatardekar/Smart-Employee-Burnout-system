const Alert = require('../models/Alert.model');
const User = require('../models/User.model');

const generateRecommendations = (reason) => {
  switch (reason) {
    case 'BURNOUT':
      return [
        'Reduce workload immediately',
        'Schedule one-on-one discussion',
        'Encourage rest or leave',
        'Provide well-being support'
      ];

    case 'NEGATIVE_FEEDBACK':
      return [
        'Review feedback urgently',
        'Confidential HR check-in',
        'Manager intervention required',
        'Monitor behavior and morale'
      ];

    default:
      return [];
  }
};

const createAlertIfNeeded = async ({
  employeeId,
  riskLevel,
  score,
  reason
}) => {
  if (riskLevel !== 'HIGH') return;

  const employee = await User.findById(employeeId)
    .select('name department managerId');

  if (!employee) return;
  if (!employee.managerId) return;

  const recommendations = generateRecommendations(reason);
  await Alert.findOneAndUpdate(
    {
      employee: employee._id,
    },
    {
      employee: employee._id,
      manager: employee.managerId,

      employeeName: employee.name,
      department: employee.department || 'Not Assigned',

      riskLevel: 'HIGH',
      score,
      reason,
      recommendations,

      acknowledged: false
    },
    {
      upsert: true,
      new: true
    }
  );
};

module.exports = {
  createAlertIfNeeded
};
