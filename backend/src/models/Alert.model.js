const mongoose = require('mongoose');

const alertSchema = new mongoose.Schema(
  {
    employee: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },

    manager: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    employeeName: {
      type: String,
      required: true
    },

    department: {
      type: String,
      default: 'Not Assigned'
    },
    reason: {
      type: String,
      enum: ['BURNOUT', 'FEEDBACK'],
      required: true
    },

    riskLevel: {
      type: String,
      enum: ['HIGH'], 
      required: true
    },
    score: {
      type: Number,
      required: true
    },

    recommendations: {
      type: [String],
      required: true
    },
    acknowledged: {
      type: Boolean,
      default: false
    }
  },
  {
    timestamps: true
  }
);

alertSchema.index({ employee: 1, reason: 1 }, { unique: true });

module.exports = mongoose.model('Alert', alertSchema);
