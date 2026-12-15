// models/Team.js
const mongoose = require('mongoose');

const TeamSchema = new mongoose.Schema({
  name: { 
    type: String, 
    required: [true, 'Название команды обязательно'],
    trim: true
  },
  description: { 
    type: String, 
    required: [true, 'Описание команды обязательно'],
    trim: true
  },
  fullDescription: { 
    type: String, 
    default: ''
  },
  category: { 
    type: String, 
    required: [true, 'Категория команды обязательна'],
    enum: ['technical', 'creative', 'research']
  },
  location: { 
    type: String, 
    required: [true, 'Локация обязательна'],
    default: 'Удалённо'
  },
  founded: { 
    type: String, 
    default: new Date().getFullYear().toString()
  },
  
  // Теги и навыки
  tags: [{ 
    type: String, 
    trim: true 
  }],
  skills: [{ 
    type: String, 
    trim: true 
  }],
  
  // Контакты
  contactEmail: { 
    type: String, 
    required: [true, 'Email для связи обязателен'],
    trim: true,
    lowercase: true
  },
  discordLink: { 
    type: String, 
    default: ''
  },
  telegramLink: { 
    type: String, 
    default: ''
  },
  
  // Флаги
  isRecruiting: { 
    type: Boolean, 
    default: true 
  },
  isFormed: { 
    type: Boolean, 
    default: false 
  },
  openToProjects: { 
    type: Boolean, 
    default: true 
  },
  
  // Ищут роли
  lookingForRoles: [{ 
    type: String, 
    trim: true 
  }],
  
  // Связи
  creatorId: { 
    type: mongoose.Schema.Types.ObjectId, 
    required: true 
  },
  creatorType: { 
    type: String, 
    required: true,
    enum: ['user', 'legal']
  },
  creatorName: {
    type: String,
    required: true
  },


  // Статистика
   membersCount: { 
    type: Number, 
    default: 1,
    },
  projectsCount: { 
    type: Number, 
    default: 0 
  },
  
  // Автоматические поля
  status: {
    type: String,
    enum: ['recruiting', 'active', 'planning'],
    default: 'recruiting'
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

// Обновляем updatedAt при сохранении
TeamSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

module.exports = mongoose.model('Team', TeamSchema);