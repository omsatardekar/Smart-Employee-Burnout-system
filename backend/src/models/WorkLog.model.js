const mongoose = require('mongoose');

const workLogSchema = new mongoose.Schema(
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
    hours: {
      type: Number,
      required: true
    },
    task: {
      type: String,
      required: true
    }
  },
  { timestamps: true }
);

workLogSchema.index(
  { employee: 1, date: 1 },
  { unique: true }
);

module.exports = mongoose.model('WorkLog', workLogSchema);
