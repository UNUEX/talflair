const mongoose = require('mongoose');

const associationSchema = new mongoose.Schema({
  title: { type: String, required: true },
  organization: { type: String, required: true },
  theme: { type: String, required: true },
  activities: { type: String, required: true },
  membership: { type: String, required: true },
  schedule: { type: String },
  contacts: { type: String, required: true },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Association', associationSchema);