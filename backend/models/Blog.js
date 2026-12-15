//blog.js
const mongoose = require('mongoose');

const commentSchema = new mongoose.Schema({
  author: {
    name: String,
    avatar: String,
    role: String
  },
  content: { type: String, required: true },
  createdAt: { type: Date, default: Date.now }
});

const blogSchema = new mongoose.Schema({
  title: { type: String, required: true },
  content: { type: String, required: true },
  image: String,
  readTime: String,
  author: {
    name: String,
    avatar: String,
    role: String
  },
  tags: [String],
  comments: { type: [commentSchema], default: [] },
  commentsCount: { type: Number, default: 0 },
});


// Middleware для нормализации данных перед сохранением
blogSchema.pre('save', function(next) {
  // Нормализуем comments, если это не массив
  if (!Array.isArray(this.comments)) {
    if (typeof this.comments === 'number') {
      this.commentsCount = this.comments;
      this.comments = [];
    } else if (this.comments && typeof this.comments === 'object') {
      this.comments = [this.comments];
    } else {
      this.comments = [];
    }
  }
  
  // Синхронизируем commentsCount
  this.commentsCount = this.comments.length;
  next();
});

// Middleware для нормализации при поиске
blogSchema.post('find', function(docs) {
  docs.forEach(doc => {
    if (doc && !Array.isArray(doc.comments)) {
      if (typeof doc.comments === 'number') {
        doc.commentsCount = doc.comments;
        doc.comments = [];
      } else if (doc.comments && typeof doc.comments === 'object') {
        doc.comments = [doc.comments];
      } else {
        doc.comments = [];
      }
      doc.markModified('comments');
    }
  });
});

blogSchema.post('findOne', function(doc) {
  if (doc && !Array.isArray(doc.comments)) {
    if (typeof doc.comments === 'number') {
      doc.commentsCount = doc.comments;
      doc.comments = [];
    } else if (doc.comments && typeof doc.comments === 'object') {
      doc.comments = [doc.comments];
    } else {
      doc.comments = [];
    }
    doc.markModified('comments');
  }
});

module.exports = mongoose.model('Blog', blogSchema);