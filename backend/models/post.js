// backend/models/post.js
const mongoose = require('mongoose');

const CommentSchema = new mongoose.Schema({
  id: { type: String, required: true },
  text: { type: String, required: true },
  authorName: { type: String, required: true },
  createdAt: { type: Number, required: true }
});

const PostSchema = new mongoose.Schema({
  author: {
    name: { type: String, required: true },
    avatar: { type: String, default: "" }
  },
  content: { type: String, required: true },
  image: { type: String },
  likes: { type: Number, default: 0 },
  comments: [CommentSchema],
  createdAt: { type: Number, required: true },
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: false },
  legalId: { type: mongoose.Schema.Types.ObjectId, ref: 'LegalEntity', required: false }
});

module.exports = mongoose.model('Post', PostSchema);