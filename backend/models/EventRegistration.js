// models/EventRegistration.js
const mongoose = require('mongoose');

const EventRegistrationSchema = new mongoose.Schema({
  eventId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Event',
    required: true
  },
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    required: true,
    refPath: 'userType'
  },
  userType: {
    type: String,
    enum: ['User', 'LegalEntity'],
    required: true
  },
  userName: String,
  userEmail: String,
  userAvatar: String,
  message: String,
  status: {
    type: String,
    enum: ['pending', 'accepted', 'rejected', 'withdrawn'],
    default: 'pending'
  },
  appliedAt: {
    type: Date,
    default: Date.now
  },
  reviewedAt: Date,
  reviewMessage: String,
  
  // Дополнительная информация
  experience: String,
  skills: [String],
  portfolioLink: String,
  
  // Системные поля
  notificationSent: {
    type: Boolean,
    default: false
  }
});

EventRegistrationSchema.index({ eventId: 1, userId: 1 }, { unique: true });
EventRegistrationSchema.index({ eventId: 1, status: 1 });
EventRegistrationSchema.index({ userId: 1, userType: 1 });

module.exports = mongoose.model('EventRegistration', EventRegistrationSchema);