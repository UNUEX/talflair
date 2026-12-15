// routes/posts.js
const express = require('express');
const router = express.Router();
const Post = require('../models/post');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const LegalEntity = require('../models/LegalEntity');
const { requireAuth } = require('../middleware/auth');


router.get('/', requireAuth, async (req, res) => {
  try {
    let query;
    
    if (req.user instanceof User) {
      query = { userId: req.user._id };
      console.log('Fetching posts for user:', req.user._id);
    } else if (req.user instanceof LegalEntity) {
      query = { legalId: req.user._id };
      console.log('Fetching posts for legal entity:', req.user._id);
    } else {
      return res.status(400).json({ message: 'Неизвестный тип пользователя' });
    }

    const posts = await Post.find(query).sort({ createdAt: -1 });
    console.log(`Found ${posts.length} posts for`, req.user._id);
    
    res.json(posts.map(post => ({ 
      ...post.toObject(), 
      id: post._id 
    })));
  } catch (err) {
    console.error('Error fetching posts:', err);
    res.status(500).json({ message: 'Ошибка сервера' });
  }
});
// routes/posts.js - измененный обработчик POST
router.post('/', requireAuth, async (req, res) => {
  try {
    const { content, image } = req.body;
    if (!content.trim()) return res.status(400).json({ message: 'Содержимое поста обязательно' });

    let author;
    let userId = null;
    let legalId = null;

    console.log('Creating post for user type:', req.user.constructor.modelName);
    console.log('User ID:', req.user._id);

    if (req.user instanceof User) {
      author = { 
        name: req.user.name, 
        avatar: req.user.avatar || "" 
      };
      userId = req.user._id;
    } else if (req.user instanceof LegalEntity) {
      author = { 
        name: req.user.companyName, 
        avatar: req.user.avatar || "" 
      };
      legalId = req.user._id;
    } else {
      return res.status(400).json({ message: 'Неизвестный тип пользователя' });
    }

    const post = new Post({
      author,
      content: content.trim(),
      image: image || null,
      likes: 0,
      comments: [],
      createdAt: Date.now(),
      userId,
      legalId
    });

    console.log('Saving post with:', { userId, legalId, author });

    await post.save();
    
    // Проверяем сохраненный пост
    const savedPost = await Post.findById(post._id);
    console.log('Saved post:', savedPost);

    res.status(201).json({ ...post.toObject(), id: post._id });
  } catch (err) {
    console.error('Post creation error:', err);
    res.status(500).json({ message: 'Ошибка при создании поста' });
  }
});

router.delete('/:id', requireAuth, async (req, res) => {
  try {
    const post = await Post.findOneAndDelete({
      _id: req.params.id,
      $or: [{ userId: req.user._id }, { legalId: req.user._id }]
    });
    if (!post) return res.status(404).json({ message: 'Пост не найден' });
    res.json({ message: 'Пост удален' });
  } catch (err) {
    res.status(500).json({ message: 'Ошибка при удалении поста' });
  }
});

router.put('/:id/like', requireAuth, async (req, res) => {
  try {
    const post = await Post.findOneAndUpdate(
      { _id: req.params.id },
      { $inc: { likes: 1 } },
      { new: true }
    );
    if (!post) return res.status(404).json({ message: 'Пост не найден' });
    res.json({ ...post.toObject(), id: post._id });
  } catch (err) {
    res.status(500).json({ message: 'Ошибка при лайке поста' });
  }
});

router.post('/:id/comment', requireAuth, async (req, res) => {
  try {
    const { text } = req.body;
    if (!text.trim()) return res.status(400).json({ message: 'Текст комментария обязателен' });

    let authorName;
    if (req.user instanceof User) {
      authorName = req.user.name;
    } else if (req.user instanceof LegalEntity) {
      authorName = req.user.companyName;
    }

    const comment = {
      id: `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 9)}`,
      text: text.trim(),
      authorName,
      createdAt: Date.now()
    };

    const post = await Post.findOneAndUpdate(
      { _id: req.params.id },
      { $push: { comments: comment } },
      { new: true }
    );

    if (!post) return res.status(404).json({ message: 'Пост не найден' });
    res.json({ ...post.toObject(), id: post._id });
  } catch (err) {
    res.status(500).json({ message: 'Ошибка при добавлении комментария' });
  }
});

router.put('/:id', requireAuth, async (req, res) => {
  try {
    const { content } = req.body;
    if (!content.trim()) return res.status(400).json({ message: 'Содержимое поста обязательно' });

    const post = await Post.findOneAndUpdate(
      { _id: req.params.id, $or: [{ userId: req.user._id }, { legalId: req.user._id }] },
      { content: content.trim() },
      { new: true }
    );

    if (!post) return res.status(404).json({ message: 'Пост не найден' });
    res.json({ ...post.toObject(), id: post._id });
  } catch (err) {
    res.status(500).json({ message: 'Ошибка при редактировании поста' });
  }
});

// routes/posts.js - добавьте временный маршрут для отладки
router.get('/debug/all', async (req, res) => {
  try {
    const posts = await Post.find().sort({ createdAt: -1 });
    res.json(posts.map(post => ({
      ...post.toObject(),
      id: post._id,
      userType: post.userId ? 'user' : 'legal',
      userId: post.userId,
      legalId: post.legalId
    })));
  } catch (err) {
    console.error('Debug error:', err);
    res.status(500).json({ message: 'Ошибка сервера' });
  }
});

module.exports = router;