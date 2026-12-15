const mongoose = require('mongoose');

const activitySchema = new mongoose.Schema({
  title: { type: String, required: true },
  date: { type: String, required: true },
  location: { type: String, required: true },
  organizer: { type: String, required: true },
  theme: { type: String, required: true },
  participation: { type: String, required: true },
  program: { type: String, required: true },
  contacts: { type: String, required: true },
  registrationLink: { type: String },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Activity', activitySchema);