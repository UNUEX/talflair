const mongoose = require('mongoose');

// Схема для контента урока (соответствует фронтенду)
const contentSchema = new mongoose.Schema({
  type: {
    type: String,
    required: true,
    enum: ['video',  'presentation', 'image', 'document']
  },
  data: {
    type: mongoose.Schema.Types.Mixed, // Для хранения различных структур данных
    required: true
  },
  order: {
    type: Number,
    required: true,
    default: 0
  }
}, { _id: true, timestamps: true });

// УДАЛИТЕ старую lessonSchema и ЗАМЕНИТЕ на эту:
const lessonSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true
  },
  order: {
    type: Number,
    required: true
  },
  duration: {
    type: Number,
    default: 0
  },
  // 👇 ЭТО КРИТИЧЕСКИ ВАЖНО - замените старые поля на contents
  contents: [contentSchema], // Массив различного контента
  isPublished: {
    type: Boolean,
    default: false
  }
}, { timestamps: true });

// moduleSchema остается без изменений
const moduleSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Название модуля обязательно'],
    trim: true
  },
  order: {
    type: Number,
    required: true
  },
  duration: {
    type: String,
    default: ''
  },
  lessons: [lessonSchema], 
  isPublished: {
    type: Boolean,
    default: false
  }
}, { timestamps: true });

// courseSchema остается без изменений (кроме проверки)
const courseSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Название курса обязательно'],
    trim: true
  },
  slug: {
    type: String,
    unique: true,
    required: [true, 'Slug обязателен']
  },
  instructor: {
    type: String,
    required: [true, 'Преподаватель обязателен'],
    trim: true
  },
  instructorExperience: {
    type: String,
    default: ''
  },
  category: {
    type: String,
    required: [true, 'Категория обязательна'],
    enum: ['IT', 'Маркетинг', 'Дизайн', 'Data Science', 'Soft Skills', 'Бизнес', 'Разработка']
  },
  description: {
    type: String,
    required: [true, 'Описание курса обязательно']
  },
  price: {
    type: Number,
    required: [true, 'Цена обязательна'],
    min: 0
  },
  discountPrice: {
    type: Number,
    min: 0
  },
  level: {
    type: String,
    required: [true, 'Уровень обязателен'],
    enum: ['Начинающий', 'Средний', 'Продвинутый']
  },
  duration: {
    type: String,
    required: [true, 'Продолжительность обязательна']
  },
  image: {
    type: String,
    required: [true, 'URL изображения обязателен']
  },
  providerType: {
    type: String,
    enum: ['Компании', 'Университеты', 'ИП'],
    default: 'Компании'
  },
  university: {
    type: Boolean,
    default: false
  },
  modules: {
    type: [moduleSchema],
    default: []
  },
  technologies: {
    type: [String],
    default: []
  },
  includedItems: {
    type: [String],
    default: []
  },
  learningOutcomes: {
    type: [String],
    default: []
  },
  targetAudience: {
    type: [String],
    default: []
  },
  accessDuration: {
    type: String,
    default: '12 месяцев'
  },
  certificate: {
    type: Boolean,
    default: true
  },
  rating: {
    type: Number,
    default: 0,
    min: 0,
    max: 5
  },
  students: {
    type: Number,
    default: 0,
    min: 0
  },
  author: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'LegalEntity',
    required: true
  },
  authorType: {
    type: String,
    enum: ['user', 'legal'],
    required: true
  },
  refundGuarantee: {
    type: Number,
    default: 14,
    min: 0
  },
  isPublished: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true
});

// Генерация slug (оставить без изменений)
courseSchema.pre('save', async function(next) {
  console.log('Pre-save hook triggered:', { title: this.title, slug: this.slug });
  if (!this.title) {
    return next(new Error('Название курса обязательно для генерации slug'));
  }
  if (!this.slug) {
    let slug = this.title
      .toLowerCase()
      .replace(/[^a-z0-9а-яё\s]/gi, '')
      .replace(/\s+/g, '-')
      .replace(/-+/g, '-')
      .replace(/^-|-$/g, '');
    
    let existingCourse = await mongoose.model('Course').findOne({ slug });
    let suffix = 1;
    const baseSlug = slug;
    while (existingCourse) {
      slug = `${baseSlug}-${suffix}`;
      existingCourse = await mongoose.model('Course').findOne({ slug });
      suffix++;
    }
    
    this.slug = slug;
    console.log('Generated slug:', this.slug);
  }
  next();
});

module.exports = mongoose.model('Course', courseSchema);