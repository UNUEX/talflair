// models/Community.js
const mongoose = require('mongoose');

const CommunitySchema = new mongoose.Schema({
  // Основная информация
  name: {
    type: String,
    required: [true, 'Название обязательно'],
    trim: true,
    minlength: [3, 'Название должно быть не менее 3 символов'],
    maxlength: [50, 'Название должно быть не более 50 символов']
  },
  
  slug: {
    type: String,
    required: [true, 'Slug обязателен'],
    unique: true,
    lowercase: true,
    trim: true,
    match: [/^[a-z0-9-]+$/, 'Slug может содержать только латинские буквы, цифры и дефисы']
  },
  
  description: {
    type: String,
    required: [true, 'Описание обязательно'],
    trim: true,
    minlength: [100, 'Описание должно быть не менее 100 символов'],
    maxlength: [500, 'Описание должно быть не более 500 символов']
  },
  
  shortDescription: {
    type: String,
    trim: true,
    maxlength: [150, 'Краткое описание должно быть не более 150 символов'],
    default: ''
  },
  
  // Владелец
  ownerId: {
    type: mongoose.Schema.Types.ObjectId,
    required: true,
    refPath: 'ownerType'
  },
  
  ownerType: {
    type: String,
    required: true,
    enum: ['User', 'LegalEntity']
  },
  
  // Классификация
  type: {
    type: String,
    required: true,
    enum: ['public', 'private', 'closed'],
    default: 'public'
  },
  
  category: {
    type: String,
    enum: ['it', 'design', 'startups', 'science', 'career', 'education', 'other', ''],
    default: ''
  },
  
  tags: {
    type: [String],
    validate: {
      validator: function(tags) {
        return tags.length <= 10;
      },
      message: 'Максимум 10 тегов'
    },
    default: []
  },
  
  // Локация
  location: {
    city: {
      type: String,
      trim: true,
      default: ''
    },
    country: {
      type: String,
      trim: true,
      default: 'Казахстан'
    },
    format: {
      type: String,
      enum: ['online', 'offline', 'hybrid', ''],
      default: ''
    }
  },
  
  // Статистика
  membersCount: {
    type: Number,
    default: 1 // Владелец сразу становится участником
  },
  
  onlineCount: {
    type: Number,
    default: 0
  },
  
  postsCount: {
    type: Number,
    default: 0
  },
  
  // Дополнительно
  rules: {
    type: String,
    trim: true,
    default: ''
  },
  
  contactEmail: {
    type: String,
    trim: true,
    lowercase: true,
    match: [/^\S+@\S+\.\S+$/, 'Некорректный email'],
    default: ''
  },
  
  externalLinks: {
    website: { type: String, default: '' },
    telegram: { type: String, default: '' },
    discord: { type: String, default: '' }
  },
  
  // Системные поля
  isActive: {
    type: Boolean,
    default: true
  },
  
  createdAt: {
    type: Date,
    default: Date.now
  },
  
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

// Индексы для быстрого поиска
CommunitySchema.index({ name: 'text', description: 'text', 'tags': 'text' });
CommunitySchema.index({ ownerId: 1, ownerType: 1 });
CommunitySchema.index({ type: 1, category: 1 });

// Middleware для обновления updatedAt
CommunitySchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

CommunitySchema.pre('findOneAndUpdate', function(next) {
  this.set({ updatedAt: Date.now() });
  next();
});

module.exports = mongoose.model('Community', CommunitySchema);