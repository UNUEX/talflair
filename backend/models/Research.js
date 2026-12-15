const mongoose = require('mongoose');

const researchSchema = new mongoose.Schema({
  title: { type: String, required: true },
  leader: { type: String, required: true },
  university: { type: String, required: true },
  relevance: { type: String, required: true },
  methods: { type: String, required: true },
  results: { type: String },
  publications: { type: String },
  collaboration: { type: String },
  contacts: { type: String, required: true },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Research', researchSchema);