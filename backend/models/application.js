const mongoose = require('mongoose');

const applicationSchema = new mongoose.Schema({
  vacancyId: { type: mongoose.Schema.Types.ObjectId, ref: 'Vacancy', required: true },
  name: { type: String, required: true },
  email: { type: String, required: true },
  resume: { type: String, required: true }, // URL to resume
  coverLetter: { type: String },
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model('Application', applicationSchema);