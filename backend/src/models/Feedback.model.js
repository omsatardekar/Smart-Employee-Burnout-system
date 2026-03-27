const mongoose = require('mongoose');

const feedbackSchema = new mongoose.Schema(
  {
    employee: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    date: {
      type: Date,
      required: true
    },
    stressLevel: {
      type: Number,
      required: true,
      min: 1,
      max: 10
    },
    workloadLevel: {
      type: Number,
      required: true,
      min: 1,
      max: 10
    },
    jobSatisfaction: {
      type: Number,
      required: true,
      min: 1,
      max: 10
    },
    comments: {
      type: String
    }
  },
  { timestamps: true }
);

feedbackSchema.index(
  { employee: 1, date: 1 },
  { unique: true }
);

module.exports = mongoose.model('Feedback', feedbackSchema);
