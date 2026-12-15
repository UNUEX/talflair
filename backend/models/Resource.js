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

const resourceSchema = new mongoose.Schema({
  title: { type: String, required: true },
  content: { type: String, required: true },
  link: String,
  author: {
    name: String,
    avatar: String,
    role: String
  },
  tags: [String],
  comments: { type: [commentSchema], default: [] },
  commentsCount: { type: Number, default: 0 },

});

module.exports = mongoose.model('Resource', resourceSchema);