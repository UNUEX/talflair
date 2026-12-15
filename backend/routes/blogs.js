const express = require('express');
const Blog = require('../models/Blog');
const router = express.Router();
const { uploadImage } = require('../middleware/upload'); 

// GET все блоги
router.get('/', async (req, res) => {
  try {
    const blogs = await Blog.find().sort({ createdAt: -1 });
    res.json(blogs);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});


// POST создать блог с загрузкой изображения
router.post('/', uploadImage.single('image'), async (req, res) => {
  try {
    // Валидация обязательных полей
    if (!req.body.title || !req.body.content) {
      return res.status(400).json({ message: 'Заголовок и содержание обязательны' });
    }

    // Безопасный парсинг tags
    let tags = [];
    if (req.body.tags) {
      try {
        tags = JSON.parse(req.body.tags);
        if (!Array.isArray(tags)) tags = []; // Если не массив — сбрасываем
      } catch (parseErr) {
        console.warn('Invalid JSON for tags, falling back to comma-split:', parseErr);
        // Fallback: если строка — разбить по запятым
        if (typeof req.body.tags === 'string') {
          tags = req.body.tags.split(',').map(t => t.trim()).filter(t => t.length > 0);
        }
      }
    }

    // Безопасный парсинг author
    let author = { 
      name: 'Аноним', 
      avatar: '/avatars/default.jpg', 
      role: 'Участник' 
    };
    if (req.body.author) {
      try {
        author = JSON.parse(req.body.author);
        if (typeof author !== 'object' || !author.name) {
          author = { name: 'Аноним', avatar: '/avatars/default.jpg', role: 'Участник' };
        }
      } catch (parseErr) {
        console.warn('Invalid JSON for author, using default:', parseErr);
        // Fallback: если строка — использовать как name
        if (typeof req.body.author === 'string') {
          author.name = req.body.author.trim();
        }
      }
    }

    // Подготовка данных
    const blogData = {
      title: req.body.title,
      content: req.body.content,
      readTime: req.body.readTime || '',
      tags: tags,
      author: author,
      comments: [],
      commentsCount: 0
    };

    // Добавляем путь к изображению если оно загружено
    if (req.file) {
      blogData.image = `/uploads/images/${req.file.filename}`;
    }

    const newBlog = new Blog(blogData);
    const savedBlog = await newBlog.save();
    
    res.status(201).json(savedBlog);
  } catch (err) {
    console.error('Error creating blog:', err);
    res.status(400).json({ message: err.message });
  }
});


router.get('/:id', async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id);
    if (!blog) return res.status(404).json({ message: 'Блог не найден' });
    res.json(blog);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.put('/:id', async (req, res) => {
  try {
    // не даём клиенту сломать comments
    if (req.body.comments && typeof req.body.comments === 'number') {
      req.body.commentsCount = req.body.comments;
      req.body.comments = [];
    }

    const updated = await Blog.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(updated);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    await Blog.findByIdAndDelete(req.params.id);
    res.json({ message: 'Блог удалён' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ---------- Комментарии ----------

// helper inline: нормализуем документ (на случай legacy данных)
function ensureCommentsArray(doc) {
  if (!Array.isArray(doc.comments)) {
    // Если comments - число, переносим в commentsCount
    if (typeof doc.comments === 'number') {
      doc.commentsCount = doc.comments;
      doc.comments = [];
    } else if (doc.comments && typeof doc.comments === 'object') {
      // Если это объект, пытаемся преобразовать в массив
      doc.comments = [doc.comments];
    } else {
      doc.comments = [];
    }
  }
  
  // Убедимся, что commentsCount синхронизирован
  if (doc.commentsCount === undefined || doc.commentsCount === null) {
    doc.commentsCount = doc.comments.length;
  }
}

// Добавить комментарий
router.post('/:id/comments', async (req, res) => {
  try {
    const { author, content } = req.body;
    if (!content || typeof content !== 'string') {
      return res.status(400).json({ message: 'Комментарий пуст или неверного формата' });
    }

    const item = await Blog.findById(req.params.id);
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
    const item = await Blog.findById(req.params.id);
    if (!item) return res.status(404).json({ message: 'Не найдено' });

    // Нормализация на лету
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
    const item = await Blog.findById(req.params.id);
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