// models/user.js
const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  avatar: { type: String, default: "/avatars/default.jpg" },
  position: { type: String, default: "Member" },
  about: { type: String, default: "" },
  connections: { type: Number, default: 0 },
  cover: { type: String, default: "/covers/default.jpg" },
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
  // Дополнительные статистические поля
  joinedAt: {
    type: Date,
    default: Date.now
  },
  lastActive: {
    type: Date,
    default: Date.now
  },
  skills: [{
    type: String,
    trim: true
  }],
  location: {
    type: String,
    default: ""
  }
});

// Добавляем индексы для быстрого поиска
UserSchema.index({ rating: -1 });
UserSchema.index({ completedProjects: -1 });
UserSchema.index({ createdAt: -1 });

module.exports = mongoose.model('User', UserSchema);