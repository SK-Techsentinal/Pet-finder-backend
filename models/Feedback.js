const mongoose = require('mongoose');

const feedbackSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  type: {
    type: String,
    enum: ['feature_request', 'bug_report', 'general_feedback', 'suggestion'],
    default: 'general_feedback',
  },
  subject: {
    type: String,
    required: true,
  },
  message: {
    type: String,
    required: true,
  },
  status: {
    type: String,
    enum: ['pending', 'reviewed', 'in_progress', 'completed'],
    default: 'pending',
  },
  priority: {
    type: String,
    enum: ['low', 'medium', 'high'],
    default: 'medium',
  },
  // ── Admin reply fields (new) ───────────────────────────────
  adminReply: {
    type: String,
    default: null,
  },
  adminRepliedAt: {
    type: Date,
    default: null,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
  updatedAt: {
    type: Date,
    default: Date.now,
  },
});

// Mongoose 9 no longer passes next() to pre hooks.
feedbackSchema.pre('save', function () {
  this.updatedAt = Date.now();
});

module.exports = mongoose.model('Feedback', feedbackSchema);
