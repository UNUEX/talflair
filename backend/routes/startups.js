// routes/startups.js
const express = require('express');
const Startup = require('../models/Startup');
const router = express.Router();
const { uploadImage } = require('../middleware/upload');

// GET все стартапы с фильтрацией и пагинацией
router.get('/', async (req, res) => {
  try {
    const { 
      search, 
      industry, 
      stage, 
      status, 
      page = 1,
      limit = 12
    } = req.query;

    let query = {};

    // Текстовый поиск
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
        { 'industry': { $regex: search, $options: 'i' } }
      ];
    }

    // Фильтр по отрасли - ИСПРАВЛЕНО
    if (industry && industry !== 'all') {
      query.industry = { $in: [new RegExp(industry, 'i')] };
    }

    // Фильтр по стадии
    if (stage && stage !== 'all') {
      query.stage = stage;
    }

    // Фильтр по статусу
    if (status && status !== 'all') {
      query.status = status;
    }

    // Выполняем запрос
    const startups = await Startup.find(query)
      .sort('-createdAt')
      .limit(parseInt(limit))
      .skip((parseInt(page) - 1) * parseInt(limit));

    const total = await Startup.countDocuments(query);

    res.json({
      startups,
      total,
      totalPages: Math.ceil(total / limit),
      currentPage: parseInt(page)
    });
  } catch (err) {
    console.error('Ошибка получения стартапов:', err);
    res.status(500).json({ 
      message: 'Ошибка сервера',
      error: process.env.NODE_ENV === 'development' ? err.message : undefined
    });
  }
});

// GET стартап по ID
router.get('/:id', async (req, res) => {
  try {
    const startup = await Startup.findById(req.params.id);
    
    if (!startup) {
      return res.status(404).json({ message: 'Стартап не найден' });
    }

    // Увеличиваем счетчик просмотров
    startup.views += 1;
    await startup.save();

    res.json(startup);
  } catch (err) {
    console.error('Error fetching startup:', err);
    res.status(500).json({ message: err.message });
  }
});

// POST создать новый стартап
router.post('/', uploadImage.single('logo'), async (req, res) => {
  try {
    const {
      name,
      description,
      stage,
      industry,
      funding,
      team,
      pitchVideo,
      metrics,
      investors,
      accelerators,
      status,
      website,
      founded,
      location,
      traction,
      fundingRound,
      matchingInvestors,
      tags
    } = req.body;

    // Валидация обязательных полей
    if (!name || !description || !location) {
      return res.status(400).json({ 
        message: 'Название, описание и локация обязательны' 
      });
    }

    // Парсинг массивов если они пришли как строки
    const parseArray = (data) => {
      if (!data) return [];
      if (Array.isArray(data)) return data;
      if (typeof data === 'string') {
        try {
          return JSON.parse(data);
        } catch {
          return data.split(',').map(item => item.trim());
        }
      }
      return [];
    };

    // Парсинг объектов если они пришли как строки
    const parseObject = (data) => {
      if (!data) return null;
      if (typeof data === 'object') return data;
      if (typeof data === 'string') {
        try {
          return JSON.parse(data);
        } catch {
          return null;
        }
      }
      return null;
    };

    // Создание стартапа
    const startup = new Startup({
      name,
      description,
      stage: stage || 'idea',
      industry: parseArray(industry),
      funding: funding ? parseInt(funding) : 0,
      team: parseArray(team),
      pitchVideo,
      metrics: parseObject(metrics) || { growth: 0, teamSize: 1 },
      investors: parseArray(investors),
      accelerators: parseArray(accelerators),
      status: status || 'active',
      logo: req.file ? `/uploads/images/${req.file.filename}` : undefined,
      website,
      founded,
      location,
      rating: 0,
      traction: parseArray(traction),
      fundingRound: fundingRound || 'Pre-Seed',
      matchingInvestors: parseArray(matchingInvestors),
      tags: parseArray(tags),
      views: 0,
      likes: 0,
      shares: 0
    });

    const savedStartup = await startup.save();
    res.status(201).json(savedStartup);
  } catch (err) {
    console.error('Error creating startup:', err);
    
    if (err.name === 'ValidationError') {
      return res.status(400).json({ 
        message: 'Ошибка валидации данных',
        errors: Object.values(err.errors).map(error => error.message)
      });
    }
    
    res.status(500).json({ message: 'Ошибка при создании стартапа' });
  }
});

// PUT обновить стартап
router.put('/:id', async (req, res) => {
  try {
    const updatedStartup = await Startup.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!updatedStartup) {
      return res.status(404).json({ message: 'Стартап не найден' });
    }

    res.json(updatedStartup);
  } catch (err) {
    console.error('Error updating startup:', err);
    res.status(500).json({ message: err.message });
  }
});

// DELETE удалить стартап
router.delete('/:id', async (req, res) => {
  try {
    const startup = await Startup.findByIdAndDelete(req.params.id);
    
    if (!startup) {
      return res.status(404).json({ message: 'Стартап не найден' });
    }

    res.json({ message: 'Стартап успешно удален' });
  } catch (err) {
    console.error('Error deleting startup:', err);
    res.status(500).json({ message: err.message });
  }
});

// PUT увеличить лайки
router.put('/:id/like', async (req, res) => {
  try {
    const startup = await Startup.findByIdAndUpdate(
      req.params.id,
      { $inc: { likes: 1 } },
      { new: true }
    );

    if (!startup) {
      return res.status(404).json({ message: 'Стартап не найден' });
    }

    res.json({ likes: startup.likes });
  } catch (err) {
    console.error('Error liking startup:', err);
    res.status(500).json({ message: err.message });
  }
});

// PUT увеличить шары
router.put('/:id/share', async (req, res) => {
  try {
    const startup = await Startup.findByIdAndUpdate(
      req.params.id,
      { $inc: { shares: 1 } },
      { new: true }
    );

    if (!startup) {
      return res.status(404).json({ message: 'Стартап не найден' });
    }

    res.json({ shares: startup.shares });
  } catch (err) {
    console.error('Error sharing startup:', err);
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;