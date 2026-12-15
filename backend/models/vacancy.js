const mongoose = require('mongoose');

const vacancySchema = new mongoose.Schema({
  title: { type: String, required: true },
  company: { type: String, required: true },
  salary: { type: String, required: true },
  location: { type: String, required: true },
  description: { type: String, required: true },
  type: { type: String, required: true },
  industry: { type: String, required: true },
  level: { type: String, required: true },
  tags: [String],
  posted: String,
  createdAt: { type: Date, default: Date.now },
  profession: { type: String, required: true },
  // Добавляем поле для недели создания
  weekCreated: { type: Number, default: () => {
    const now = new Date();
    const startOfYear = new Date(now.getFullYear(), 0, 1);
    const diffDays = Math.floor((now - startOfYear) / (1000 * 60 * 60 * 24));
    return Math.ceil((diffDays + startOfYear.getDay() + 1) / 7);
  }}
});

module.exports = mongoose.model('Vacancy', vacancySchema);