// models/legalentity.js
const mongoose = require("mongoose");

const LegalEntitySchema = new mongoose.Schema({
  companyName: { type: String, required: true },
  organizationType: { type: String, required: true },
  country: { type: String, required: true },
  city: { type: String, required: true },
  bin: { type: String, required: true, unique: true },
  industry: { type: String, required: true },
  about: { type: String },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  avatar: { type: String, default: "/avatars/default-company.jpg" },
  position: { type: String, default: "Organization" },
  connections: { type: Number, default: 0 },
  cover: { type: String, default: "/covers/default-company.jpg" },
  // Добавляем новые поля
  completedProjects: {
    type: Number,
    default: 0,
    min: 0
  },
  totalProjects: {
    type: Number,
    default: 0,
    min: 0
  },
  rating: {
    type: Number,
    default: 0,
    min: 0,
    max: 5
  },
  // Дополнительные поля для компаний
  employeesCount: {
    type: Number,
    default: 0
  },
  foundedYear: {
    type: Number
  },
  website: {
    type: String
  },
  phone: {
    type: String
  },
  socialLinks: {
    linkedin: { type: String },
    twitter: { type: String },
    facebook: { type: String }
  },
  // Статистика
  createdAt: {
    type: Date,
    default: Date.now
  }
});

// Индексы
LegalEntitySchema.index({ rating: -1 });
LegalEntitySchema.index({ completedProjects: -1 });
LegalEntitySchema.index({ industry: 1 });

module.exports = mongoose.model("LegalEntity", LegalEntitySchema);