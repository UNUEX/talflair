const mongoose = require('mongoose');

const laboratorySchema = new mongoose.Schema({
  title: { type: String, required: true },
  university: { type: String, required: true },
  directions: { type: String, required: true },
  equipment: { type: String, required: true },
  projects: { type: String },
  access: { type: String, required: true },
  contacts: { type: String, required: true },
  website: { type: String },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Laboratory', laboratorySchema);