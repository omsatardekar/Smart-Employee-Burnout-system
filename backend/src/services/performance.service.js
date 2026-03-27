const WorkLog = require('../models/WorkLog.model');
const Performance = require('../models/Performance.model');

const calculatePerformance = async (employeeId) => {
  const logs = await WorkLog.find({ employee: employeeId })
    .sort({ date: -1 })
    .limit(7);

  if (!logs || logs.length === 0) return null;

  let totalHours = 0;

  logs.forEach(log => {
    totalHours += log.hours || 0;
  });

  const avgHours = totalHours / logs.length;
  let score = 100;

  if (avgHours > 9) score -= 30;
  else if (avgHours > 7) score -= 15;

  score = Math.max(0, Math.min(score, 100));

  let trend = 'STABLE';
  if (logs.length >= 2) {
    const recent = logs[0].hours;
    const older = logs[logs.length - 1].hours;

    if (recent < older) trend = 'UP';
    else if (recent > older) trend = 'DOWN';
  }
  const performance = await Performance.findOneAndUpdate(
    { employee: employeeId },
    {
      employee: employeeId,
      score,
      trend,
      metrics: {
        avgHours
      }
    },
    { upsert: true, new: true }
  ).populate('employee', 'name email');

  return performance;
};

module.exports = {
  calculatePerformance
};
