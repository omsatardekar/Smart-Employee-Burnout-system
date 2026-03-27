const WorkLog = require('../models/WorkLog.model');
const Burnout = require('../models/Burnout.model');
const { createAlertIfNeeded } = require('./alert.service');

exports.calculateBurnout = async (employeeId) => {

  const logs = await WorkLog.find({ employee: employeeId });
  if (!logs || logs.length === 0) {
    return null;
  }

  const totalHours = logs.reduce(
    (sum, log) => sum + (log.hours || 0),
    0
  );

  const avgHours = totalHours / logs.length;

  let riskLevel = 'LOW';
  let score = Math.round(avgHours * 10);

  if (avgHours > 9) {
    riskLevel = 'HIGH';
    score = 80;
  } else if (avgHours > 7) {
    riskLevel = 'MEDIUM';
    score = 60;
  }

  const burnout = await Burnout.findOneAndUpdate(
    { employee: employeeId },
    {
      employee: employeeId,
      score,
      riskLevel
    },
    { upsert: true, new: true }
  );

  await createAlertIfNeeded({
    employeeId,
    riskLevel,
    score,
    reason: 'BURNOUT'
  });

  return burnout;
};
