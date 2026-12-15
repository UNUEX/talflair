const mongoose = require('mongoose');

const contestSchema = new mongoose.Schema({
  title: { type: String, required: true },
  organizer: { type: String, required: true },
  direction: { type: String, required: true },
  prizes: { type: String, required: true },
  conditions: { type: String, required: true },
  deadlines: { type: String, required: true },
  contacts: { type: String, required: true },
  applicationLink: { type: String },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Contest', contestSchema);