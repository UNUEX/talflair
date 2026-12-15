// models/Startup.js
const mongoose = require('mongoose');

const teamMemberSchema = new mongoose.Schema({
  name: { type: String, required: true },
  role: { type: String, required: true },
  linkedin: { type: String }
});

const startupMetricsSchema = new mongoose.Schema({
  mrr: { type: Number },
  users: { type: Number },
  growth: { type: Number, required: true, default: 0 },
  teamSize: { type: Number, required: true, default: 1 },
  revenue: { type: Number },
  cac: { type: Number },
  ltv: { type: Number }
});

const startupSchema = new mongoose.Schema({
  name: { 
    type: String, 
    required: true,
    trim: true
  },
  description: { 
    type: String, 
    required: true 
  },
  stage: { 
    type: String, 
    enum: ['idea', 'prototype', 'launch', 'scale'],
    default: 'idea'
  },
  industry: { 
    type: [String], 
    required: true 
  },
  funding: { 
    type: Number, 
    required: true,
    default: 0 
  },
  team: [teamMemberSchema],
  pitchVideo: { type: String },
  metrics: startupMetricsSchema,
  investors: { type: [String], default: [] },
  accelerators: { type: [String], default: [] },
  status: { 
    type: String, 
    enum: ['active', 'fundraising', 'acquired', 'closed'],
    default: 'active'
  },
  logo: { type: String },
  website: { type: String },
  founded: { type: String },
  location: { type: String, required: true },
  rating: { 
    type: Number, 
    default: 0, 
    min: 0, 
    max: 5 
  },
  traction: { type: [String], default: [] },
  fundingRound: { 
    type: String, 
    enum: ['Pre-Seed', 'Seed', 'Series A', 'Series B', 'Series C', 'Series D+'],
    default: 'Pre-Seed'
  },
  matchingInvestors: { type: [String], default: [] },
  views: { type: Number, default: 0 },
  likes: { type: Number, default: 0 },
  shares: { type: Number, default: 0 },
  tags: { type: [String], default: [] },
  // Убрали поле author, так как авторизация не требуется
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

// Индексы для быстрого поиска
startupSchema.index({ name: 'text', description: 'text', industry: 'text' });
startupSchema.index({ stage: 1, status: 1, location: 1, rating: -1 });

// Middleware для обновления updatedAt
startupSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

module.exports = mongoose.model('Startup', startupSchema);