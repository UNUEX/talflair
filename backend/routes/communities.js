// routes/communities.js
const express = require('express');
const router = express.Router();
const Community = require('../models/Community');
const { requireAuth } = require('../middleware/auth');
const User = require('../models/User');
const LegalEntity = require('../models/LegalEntity');

// Получить список сообществ (публичный доступ)
router.get('/', async (req, res) => {
  try {
    const { page = 1, limit = 20, type, category, search } = req.query;
    
    const query = { isActive: true };
    
    // Фильтрация по типу
    if (type && ['public', 'private', 'closed'].includes(type)) {
      query.type = type;
    }
    
    // Фильтрация по категории
    if (category) {
      query.category = category;
    }
    
    // Поиск
    if (search) {
      query.$text = { $search: search };
    }
    
    const communities = await Community.find(query)
      .sort({ membersCount: -1, createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .select('name slug description shortDescription type category tags location membersCount ownerId ownerType')
      .lean();
    
    const total = await Community.countDocuments(query);
    
    res.json({
      communities,
      totalPages: Math.ceil(total / limit),
      currentPage: page
    });
    
  } catch (err) {
    console.error('Ошибка получения сообществ:', err);
    res.status(500).json({ message: 'Ошибка сервера' });
  }
});

// Получить конкретное сообщество по slug
router.get('/:slug', async (req, res) => {
  try {
    const community = await Community.findOne({ 
      slug: req.params.slug, 
      isActive: true 
    }).lean();
    
    if (!community) {
      return res.status(404).json({ message: 'Сообщество не найдено' });
    }
    
    // Получить информацию о владельце
    let owner;
    if (community.ownerType === 'User') {
      owner = await User.findById(community.ownerId)
        .select('name email avatar position')
        .lean();
    } else {
      owner = await LegalEntity.findById(community.ownerId)
        .select('companyName email avatar position')
        .lean();
    }
    
    res.json({
      ...community,
      owner
    });
    
  } catch (err) {
    console.error('Ошибка получения сообщества:', err);
    res.status(500).json({ message: 'Ошибка сервера' });
  }
});

// Создать сообщество (только авторизованные)
router.post('/', requireAuth, async (req, res) => {
  try {
    const {
      name,
      slug,
      description,
      shortDescription,
      type,
      category,
      tags,
      city,
      country,
      format,
      rules,
      contactEmail
    } = req.body;
    
    // Проверка уникальности slug
    const existingCommunity = await Community.findOne({ slug });
    if (existingCommunity) {
      return res.status(400).json({ 
        message: 'Сообщество с таким URL уже существует. Выберите другой.' 
      });
    }
    
    // Определяем тип владельца из токена
    let ownerType, ownerId;
    if (req.user._id) {
      // User модель
      ownerType = 'User';
      ownerId = req.user._id;
    } else {
      // LegalEntity модель
      ownerType = 'LegalEntity';
      ownerId = req.user._id;
    }
    
    // Создаем сообщество
    const community = new Community({
      name,
      slug: slug.toLowerCase(),
      description,
      shortDescription: shortDescription || description.substring(0, 147) + '...',
      ownerId,
      ownerType,
      type: type || 'public',
      category: category || '',
      tags: tags || [],
      location: {
        city: city || '',
        country: country || 'Казахстан',
        format: format || ''
      },
      rules: rules || '',
      contactEmail: contactEmail || '',
      membersCount: 1
    });
    
    await community.save();
    
    res.status(201).json({
      message: 'Сообщество успешно создано!',
      community: {
        id: community._id,
        slug: community.slug,
        name: community.name,
        description: community.description,
        type: community.type
      }
    });
    
  } catch (err) {
    console.error('Ошибка создания сообщества:', err);
    
    if (err.name === 'ValidationError') {
      const errors = Object.values(err.errors).map(e => e.message);
      return res.status(400).json({ 
        message: 'Ошибка валидации', 
        errors 
      });
    }
    
    res.status(500).json({ 
      message: 'Ошибка создания сообщества',
      error: process.env.NODE_ENV === 'development' ? err.message : undefined
    });
  }
});

// Обновить сообщество (только владелец)
router.put('/:id', requireAuth, async (req, res) => {
  try {
    const community = await Community.findById(req.params.id);
    
    if (!community) {
      return res.status(404).json({ message: 'Сообщество не найдено' });
    }
    
    // Проверяем, является ли пользователь владельцем
    const isOwner = community.ownerId.toString() === req.user._id.toString() && 
                   community.ownerType === (req.user.companyName ? 'LegalEntity' : 'User');
    
    if (!isOwner) {
      return res.status(403).json({ message: 'Только владелец может редактировать сообщество' });
    }
    
    // Обновляем только разрешенные поля
    const updatableFields = [
      'description', 'shortDescription', 'type', 'category', 'tags',
      'rules', 'contactEmail', 'externalLinks'
    ];
    
    updatableFields.forEach(field => {
      if (req.body[field] !== undefined) {
        community[field] = req.body[field];
      }
    });
    
    // Обновляем локацию если есть
    if (req.body.city || req.body.country || req.body.format) {
      community.location = {
        city: req.body.city || community.location.city,
        country: req.body.country || community.location.country,
        format: req.body.format || community.location.format
      };
    }
    
    await community.save();
    
    res.json({
      message: 'Сообщество обновлено',
      community
    });
    
  } catch (err) {
    console.error('Ошибка обновления сообщества:', err);
    res.status(500).json({ message: 'Ошибка сервера' });
  }
});

// Удалить сообщество (только владелец)
router.delete('/:id', requireAuth, async (req, res) => {
  try {
    const community = await Community.findById(req.params.id);
    
    if (!community) {
      return res.status(404).json({ message: 'Сообщество не найдено' });
    }
    
    // Проверяем, является ли пользователь владельцем
    const isOwner = community.ownerId.toString() === req.user._id.toString() && 
                   community.ownerType === (req.user.companyName ? 'LegalEntity' : 'User');
    
    if (!isOwner) {
      return res.status(403).json({ message: 'Только владелец может удалить сообщество' });
    }
    
    // Мягкое удаление
    community.isActive = false;
    await community.save();
    
    res.json({ message: 'Сообщество удалено' });
    
  } catch (err) {
    console.error('Ошибка удаления сообщества:', err);
    res.status(500).json({ message: 'Ошибка сервера' });
  }
});

// Присоединиться к сообществу
router.post('/:slug/join', requireAuth, async (req, res) => {
  try {
    const community = await Community.findOne({ 
      slug: req.params.slug, 
      isActive: true 
    });
    
    if (!community) {
      return res.status(404).json({ message: 'Сообщество не найдено' });
    }
    
    // TODO: Добавить логику присоединения (зависит от типа сообщества)
    // Для public - сразу, для closed - заявка, для private - нельзя
    
    res.json({ message: 'Запрос на присоединение отправлен' });
    
  } catch (err) {
    console.error('Ошибка присоединения к сообществу:', err);
    res.status(500).json({ message: 'Ошибка сервера' });
  }
});


// Получить сообщества текущего пользователя
router.get('/user/my', requireAuth, async (req, res) => {
  try {
    const communities = await Community.find({ 
      ownerId: req.user._id,
      isActive: true 
    })
    .sort({ createdAt: -1 })
    .select('name slug description shortDescription type category tags location membersCount postsCount createdAt')
    .lean();
    
    res.json({ communities });
    
  } catch (err) {
    console.error('Ошибка получения сообществ пользователя:', err);
    res.status(500).json({ message: 'Ошибка сервера' });
  }
});

module.exports = router;