// src/models/Report.js
const mongoose = require('mongoose');

const reportSchema = new mongoose.Schema({
  institutionName: { 
    type: String, 
    required: true,
    trim: true
  },
  programName: { 
    type: String, 
    required: true,
    trim: true
  },
  academicYear: {
    type: String,
    required: true,
    trim: true
  },
  hodName: {
    type: String,
    trim: true,
    default: ''
  },
  institutionVision: {
    type: String,
    default: ''
  },
  institutionMission: {
    type: String,
    default: ''
  },
  criteria: {
    criterion1: { 
      rating: { type: Number, default: 0, min: 0, max: 3 },
      comments: { type: String, default: '' }
    },
    criterion2: { 
      rating: { type: Number, default: 0, min: 0, max: 3 },
      comments: { type: String, default: '' }
    },
    criterion3: { 
      rating: { type: Number, default: 0, min: 0, max: 3 },
      comments: { type: String, default: '' }
    },
    criterion4: { 
      rating: { type: Number, default: 0, min: 0, max: 3 },
      comments: { type: String, default: '' }
    },
    criterion5: { 
      rating: { type: Number, default: 0, min: 0, max: 3 },
      comments: { type: String, default: '' }
    },
    criterion6: { 
      rating: { type: Number, default: 0, min: 0, max: 3 },
      comments: { type: String, default: '' }
    }
  },
  totalScore: {
    type: Number,
    default: 0,
    min: 0,
    max: 18
  },
  reportContent: {
    type: String,
    default: ''
  },
  createdAt: { 
    type: Date, 
    default: Date.now 
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

// Calculate total score before saving
reportSchema.pre('save', function(next) {
  const criteria = this.criteria || {};
  this.totalScore = Object.values(criteria).reduce(
    (sum, criterion) => sum + (criterion.rating || 0),
    0
  );
  this.updatedAt = Date.now();
  next();
});

// Index for faster queries
reportSchema.index({ institutionName: 1, programName: 1 });
reportSchema.index({ createdAt: -1 });

module.exports = mongoose.model('Report', reportSchema);

