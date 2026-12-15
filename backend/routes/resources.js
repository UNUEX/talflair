const express = require('express');
const Resource = require('../models/Resource');
const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const resources = await Resource.find().sort({ createdAt: -1 });
    res.json(resources);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.post('/', async (req, res) => {
  try {
    const newResource = new Resource(req.body);
    const saved = await newResource.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const resource = await Resource.findById(req.params.id);
    if (!resource) return res.status(404).json({ message: 'Ресурс не найден' });
    res.json(resource);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.put('/:id', async (req, res) => {
  try {
    const updated = await Resource.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(updated);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    await Resource.findByIdAndDelete(req.params.id);
    res.json({ message: 'Ресурс удалён' });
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

    const item = await Resource.findById(req.params.id);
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
    const item = await Resource.findById(req.params.id);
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
    const item = await Resource.findById(req.params.id);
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
