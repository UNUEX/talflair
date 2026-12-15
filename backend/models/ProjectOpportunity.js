//models/ProjectOpportunity.js
const mongoose = require('mongoose');

const projectOpportunitySchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Название обязательно'],
    trim: true,
    maxlength: [200, 'Название не может быть больше 200 символов']
  },
  description: {
    type: String,
    required: [true, 'Описание обязательно'],
    maxlength: [2000, 'Описание не может быть больше 2000 символов']
  },
  type: {
    type: String,
    enum: ['project', 'startup', 'event', 'research', 'freelance'],
    required: true
  },
  teamSize: {
    current: { type: Number, default: 1, min: 1 },
    needed: { type: Number, required: true, min: 1 }
  },
  timeline: {
    type: String,
    required: [true, 'Сроки обязательны'],
    maxlength: [100, 'Сроки не могут быть больше 100 символов']
  },
  compensation: {
    type: String,
    required: [true, 'Компенсация обязательна'],
    maxlength: [200, 'Компенсация не может быть больше 200 символов']
  },
  skills: [{
    type: String,
    trim: true
  }],
  location: {
    type: String,
    enum: ['remote', 'hybrid', 'onsite'],
    default: 'remote'
  },
  urgency: {
    type: String,
    enum: ['low', 'medium', 'high'],
    default: 'medium'
  },
  
  // Добавляем поля владельца
  ownerId: { 
    type: mongoose.Schema.Types.ObjectId, 
    required: true,
    refPath: 'ownerType' 
  },
  ownerType: { 
    type: String, 
    enum: ['User', 'LegalEntity'], 
    required: true 
  },
  
  // Поле для создателя (postedBy остается для обратной совместимости)
  postedBy: {
    id: { type: mongoose.Schema.Types.ObjectId, required: true },
    type: { type: String, enum: ['user', 'legal'], required: true },
    name: { type: String, required: true },
    avatar: { type: String, default: '' },
    rating: { type: Number, default: 0, min: 0, max: 5 },
    completedProjects: { type: Number, default: 0 }
  },
  
  // Добавляем поле для заявок
  applications: [{
    _id: { type: mongoose.Schema.Types.ObjectId, default: () => new mongoose.Types.ObjectId() },
    userId: { 
      type: mongoose.Schema.Types.ObjectId, 
      required: true,
      refPath: 'applications.userTypeModel'
    },
    userName: { 
      type: String, 
      required: true 
    },
    userAvatar: { 
      type: String, 
      default: '' 
    },
    userType: { 
      type: String, 
      enum: ['user', 'legal'], 
      required: true 
    },
    userTypeModel: {
      type: String,
      enum: ['User', 'LegalEntity'],
      required: true
    },
    message: { 
      type: String, 
      maxlength: 500 
    },
    status: { 
      type: String, 
      enum: ['pending', 'accepted', 'rejected'], 
      default: 'pending' 
    },
    appliedAt: { 
      type: Date, 
      default: Date.now 
    },
    reviewedAt: { 
      type: Date 
    },
    reviewMessage: { 
      type: String, 
      maxlength: 500 
    }
  }],
  
  // Добавляем поле для членов команды
  teamMembers: [{
    userId: { 
      type: mongoose.Schema.Types.ObjectId, 
      required: true,
      refPath: 'teamMembers.userTypeModel'
    },
    userName: { 
      type: String, 
      required: true 
    },
    userAvatar: { 
      type: String, 
      default: '' 
    },
    userType: { 
      type: String, 
      enum: ['user', 'legal'], 
      required: true 
    },
    userTypeModel: {
      type: String,
      enum: ['User', 'LegalEntity'],
      required: true
    },
    role: { 
      type: String,
      default: 'Member'
    },
    joinedAt: { 
      type: Date, 
      default: Date.now 
    }
  }],
  
  applicationsCount: {
    type: Number,
    default: 0
  },
  
  status: {
    type: String,
    enum: ['active', 'completed', 'cancelled', 'draft'],
    default: 'active'
  },
  
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});

// Middleware для обновления updatedAt и подсчета заявок
projectOpportunitySchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  
  // Автоматически подсчитываем количество заявок
  if (Array.isArray(this.applications)) {
    this.applicationsCount = this.applications.length;
  }
  
  next();
});

// Виртуальное поле для количества активных участников
projectOpportunitySchema.virtual('activeMembersCount').get(function() {
  return this.teamMembers ? this.teamMembers.length : 0;
});

// Виртуальное поле для количества pending заявок
projectOpportunitySchema.virtual('pendingApplicationsCount').get(function() {
  if (!Array.isArray(this.applications)) return 0;
  return this.applications.filter(app => app.status === 'pending').length;
});

// Индексы для быстрого поиска
projectOpportunitySchema.index({ type: 1 });
projectOpportunitySchema.index({ location: 1 });
projectOpportunitySchema.index({ urgency: 1 });
projectOpportunitySchema.index({ ownerId: 1 });
projectOpportunitySchema.index({ createdAt: -1 });
projectOpportunitySchema.index({ 'applications.userId': 1 });
projectOpportunitySchema.index({ 'applications.status': 1 });
projectOpportunitySchema.index({ 'teamMembers.userId': 1 });

// Метод для проверки, подал ли пользователь заявку
projectOpportunitySchema.methods.hasUserApplied = function(userId) {
  return this.applications.some(app => 
    app.userId.toString() === userId.toString() && 
    app.status === 'pending'
  );
};

// Метод для проверки, является ли пользователь участником
projectOpportunitySchema.methods.isUserMember = function(userId) {
  return this.teamMembers.some(member => 
    member.userId.toString() === userId.toString()
  );
};

// Метод для получения заявки пользователя
projectOpportunitySchema.methods.getUserApplication = function(userId) {
  return this.applications.find(app => 
    app.userId.toString() === userId.toString()
  );
};

// Метод для проверки, является ли пользователь владельцем
projectOpportunitySchema.methods.isOwner = function(userId) {
  return this.ownerId.toString() === userId.toString();
};

// Статический метод для поиска проектов по владельцу
projectOpportunitySchema.statics.findByOwner = function(ownerId) {
  return this.find({ ownerId });
};

// Статический метод для поиска проектов, на которые пользователь подал заявку
projectOpportunitySchema.statics.findByApplicant = function(userId) {
  return this.find({ 'applications.userId': userId });
};

module.exports = mongoose.model('ProjectOpportunity', projectOpportunitySchema);