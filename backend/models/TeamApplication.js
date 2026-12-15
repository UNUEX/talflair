const mongoose = require('mongoose');

const TeamApplicationSchema = new mongoose.Schema({
  teamId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Team',
    required: true
  },
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    required: true
  },
  userType: {
    type: String,
    required: true,
    enum: ['user', 'legal']
  },
  userName: {
    type: String,
    required: true
  },
  userEmail: {
    type: String,
    required: true
  },
  
  // Информация о заявке
  message: {
    type: String,
    default: '',
    trim: true
  },
  status: {
    type: String,
    enum: ['pending', 'accepted', 'rejected', 'withdrawn'],
    default: 'pending'
  },
  
  // Ответ от команды
  reviewMessage: {
    type: String,
    default: '',
    trim: true
  },
  
  // Даты
  appliedAt: {
    type: Date,
    default: Date.now
  },
  reviewedAt: {
    type: Date
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

// Индексы для быстрого поиска
TeamApplicationSchema.index({ teamId: 1, userId: 1 }, { unique: true });
TeamApplicationSchema.index({ userId: 1, status: 1 });
TeamApplicationSchema.index({ teamId: 1, status: 1 });

// Обновляем updatedAt при сохранении
TeamApplicationSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  if (this.status !== 'pending' && !this.reviewedAt) {
    this.reviewedAt = new Date();
  }
  next();
});

module.exports = mongoose.model('TeamApplication', TeamApplicationSchema);