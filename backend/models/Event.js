// models/Event.js
const mongoose = require('mongoose');

const EventSchema = new mongoose.Schema({
  // Основная информация
  title: { type: String, required: true },
  description: { type: String, required: true },
  fullDescription: String,
  category: { 
    type: String, 
    enum: ['hackathon', 'meetup', 'conference', 'workshop', 'contest', 'other'], 
    required: true 
  },
  
  // Время и дата
  startDate: { type: Date, required: true },
  endDate: { type: Date, required: true },
  isRecurring: { type: Boolean, default: false },
  recurrencePattern: String,
  
  // Локация
  format: { 
    type: String, 
    enum: ['online', 'offline', 'hybrid'], 
    required: true 
  },
  location: String,
  address: String,
  city: String,
  onlineLink: String,
  
  // Участники
  maxParticipants: { type: Number, default: 0 },
  currentParticipants: { type: Number, default: 0 },
  requirements: [String],
  ageLimit: { type: String, default: '18+' },
  
  // Организатор
  organizerId: { 
    type: mongoose.Schema.Types.ObjectId, 
    required: true,
    refPath: 'organizerType'
  },
  organizerType: {
    type: String,
    enum: ['User', 'LegalEntity'],
    required: true
  },
  contactEmail: String,
  contactPhone: String,
  website: String,
  
  // Финансы
  isFree: { type: Boolean, default: true },
  price: { type: Number, default: 0 },
  currency: { type: String, default: '₸' },
  promoCode: String,
  
  // Призы
  prizeFund: Number,
  prizesDescription: String,
  
  // Теги
  tags: [String],
  difficulty: { type: String, enum: ['beginner', 'intermediate', 'advanced', 'any'] },
  languages: [String],
  
  // Медиа
  coverImage: { type: String, default: '/events/default-cover.jpg' },
  gallery: [String],
  presentation: String,
  promoVideo: String,
  
  // Партнеры
  partners: [String],
  
  // Расписание
  schedule: [{
    day: String,
    events: [String]
  }],
  
  // Статус
  status: { 
    type: String, 
    enum: ['draft', 'published', 'hidden', 'cancelled'], 
    default: 'draft' 
  },
  visibility: { 
    type: String, 
    enum: ['public', 'private', 'invite_only'], 
    default: 'public' 
  },
  registrationStatus: { 
    type: String, 
    enum: ['open', 'closed', 'by_code'], 
    default: 'open' 
  },
  
  // Системные
  views: { type: Number, default: 0 },
  likes: { type: Number, default: 0 },
  shares: { type: Number, default: 0 },
  registrationCode: String,
  
  // Даты
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now },
  publishedAt: Date
});

// Индексы для быстрого поиска
EventSchema.index({ organizerId: 1, organizerType: 1 });
EventSchema.index({ category: 1 });
EventSchema.index({ startDate: 1 });
EventSchema.index({ status: 1, visibility: 1 });

module.exports = mongoose.model('Event', EventSchema);