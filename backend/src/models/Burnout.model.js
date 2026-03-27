const mongoose = require('mongoose');

const burnoutSchema = new mongoose.Schema(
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

    riskLevel: {
      type: String,
      enum: ['LOW', 'MEDIUM', 'HIGH'],
      required: true
    },

    factors: {
      avgHours: Number,
      stressLevel: Number,
      workloadLevel: Number,
      jobSatisfaction: Number,
      productivityTrend: String
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Burnout', burnoutSchema);
