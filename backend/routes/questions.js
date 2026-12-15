const express = require('express');
const Question = require('../models/Question');
const router = express.Router();

// Все вопросы
router.get('/', async (req, res) => {
  try {
    const questions = await Question.find().sort({ createdAt: -1 });
    res.json(questions);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Создать вопрос
router.post('/', async (req, res) => {
  try {
    const newQuestion = new Question(req.body);
    const saved = await newQuestion.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// Получить один вопрос
router.get('/:id', async (req, res) => {
  try {
    const question = await Question.findById(req.params.id);
    if (!question) return res.status(404).json({ message: 'Вопрос не найден' });
    res.json(question);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Обновить
router.put('/:id', async (req, res) => {
  try {
    const updated = await Question.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(updated);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// Удалить
router.delete('/:id', async (req, res) => {
  try {
    await Question.findByIdAndDelete(req.params.id);
    res.json({ message: 'Вопрос удалён' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ---------- Комментарии ----------

// helper inline: нормализуем документ (на случай legacy данных)
function ensureCommentsArray(doc) {
  if (!Array.isArray(doc.comments)) {
    doc.commentsCount = typeof doc.comments === 'number' ? doc.comments : (doc.commentsCount || 0);
    doc.comments = [];
  }
}

// Добавить комментарий
router.post('/:id/comments', async (req, res) => {
  try {
    const { author, content } = req.body;
    if (!content || typeof content !== 'string') {
      return res.status(400).json({ message: 'Комментарий пуст или неверного формата' });
    }

    const item = await Question.findById(req.params.id);
    if (!item) return res.status(404).json({ message: 'Не найдено' });

    ensureCommentsArray(item);

    const commentObj = {
      author: author || { name: 'Аноним', avatar: '/avatars/default.jpg', role: 'Участник' },
      content: content,
      createdAt: new Date()
    };

    item.comments.push(commentObj);
    item.commentsCount = item.comments.length;

    const updated = await item.save();
    const added = updated.comments[updated.comments.length - 1];
    res.status(201).json(added);
  } catch (err) {
    console.error('Error adding comment:', err);
    res.status(400).json({ message: err.message });
  }
});

// Получить комментарии
router.get('/:id/comments', async (req, res) => {
  try {
    const item = await Question.findById(req.params.id);
    if (!item) return res.status(404).json({ message: 'Не найдено' });

    if (!Array.isArray(item.comments)) {
      item.commentsCount = typeof item.comments === 'number' ? item.comments : (item.commentsCount || 0);
      item.comments = [];
      await item.save();
    }

    res.json(item.comments);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Удалить комментарий
router.delete('/:id/comments/:commentId', async (req, res) => {
  try {
    const item = await Question.findById(req.params.id);
    if (!item) return res.status(404).json({ message: 'Не найдено' });

    ensureCommentsArray(item);

    const comment = item.comments.id(req.params.commentId);
    if (!comment) return res.status(404).json({ message: 'Комментарий не найден' });

    comment.remove();
    item.commentsCount = item.comments.length;
    await item.save();
    res.json({ message: 'Комментарий удалён' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
