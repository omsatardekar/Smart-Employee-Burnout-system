const mongoose = require('mongoose');

const performanceSchema = new mongoose.Schema(
  {
    employee: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      unique: true
    },

    score: {
      type: Number,
      required: true
    },

    trend: {
      type: String,
      enum: ['UP', 'DOWN', 'STABLE'],
      default: 'STABLE'
    },

    metrics: {
      completedTasks: Number,
      missedTasks: Number,
      avgHours: Number
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Performance', performanceSchema);
