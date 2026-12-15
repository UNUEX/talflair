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


const questionSchema = new mongoose.Schema({
  title: { type: String, required: true },
  content: { type: String, required: true },
  author: {
    name: String,
    avatar: String,
    role: String
  },
  tags: [String],
  votes: { type: Number, default: 0 },
   comments: { type: [commentSchema], default: [] },
  commentsCount: { type: Number, default: 0 },
});
module.exports = mongoose.model('Question', questionSchema);