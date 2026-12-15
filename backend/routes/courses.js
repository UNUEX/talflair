//routes/courses.js
const express = require('express');
const Course = require('../models/Course');
const router = express.Router();
const { requireAuth } = require('../middleware/auth');
const { uploadVideo, uploadImage, uploadPresentation, uploadDocument  } = require('../middleware/upload');

// Загрузка изображения
router.post('/upload/image', requireAuth, uploadImage.single('image'), (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'Файл не загружен' });
    }
    
    res.json({ 
      url: `/uploads/images/${req.file.filename}`,
      filename: req.file.filename
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Загрузка видео
router.post('/upload/video', requireAuth, uploadVideo.single('video'), (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'Файл не загружен' });
    }
    
    res.json({ 
      url: `/uploads/videos/${req.file.filename}`,
      filename: req.file.filename
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Получить все курсы (публичный)
router.get('/', async (req, res) => {
  try {
    const { category, level, search, page = 1, limit = 12, sort = '-createdAt' } = req.query;
    
    let filter = { isPublished: true };
    
    if (category && category !== 'Все') {
      filter.category = category;
    }
    
    if (level && level !== 'Любой') {
      filter.level = level;
    }
    
    if (search) {
      filter.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } }
      ];
    }
    
    const courses = await Course.find(filter)
      .sort(sort)
      .limit(limit * 1)
      .skip((page - 1) * limit);
    
    const total = await Course.countDocuments(filter);
    
    res.json({
      courses,
      totalPages: Math.ceil(total / limit),
      currentPage: page,
      total
    });
  } catch (error) {
    console.error('Error fetching courses:', error);
    res.status(500).json({ message: 'Ошибка сервера при получении курсов' });
  }
});

// Получить курс по slug
router.get('/:slug', async (req, res) => {
  try {
    const course = await Course.findOne({ slug: req.params.slug, isPublished: true });
    
    if (!course) {
      return res.status(404).json({ message: 'Курс не найден' });
    }
    
    res.json(course);
  } catch (error) {
    console.error('Error fetching course:', error);
    res.status(500).json({ message: 'Ошибка сервера при получении курса' });
  }
});

// Получить курсы для администратора
router.get('/admin/courses', requireAuth, async (req, res) => {
  try {
    // Дополнительно можно проверить права, если user.role === 'admin' или подобное
    const courses = await Course.find().sort({ createdAt: -1 });
    res.json(courses);
  } catch (error) {
    res.status(500).json({ message: 'Ошибка сервера' });
  }
});

// Обновить статус публикации
router.put('/:id/publish', async (req, res) => {
  try {
    const course = await Course.findByIdAndUpdate(
      req.params.id,
      { isPublished: req.body.isPublished },
      { new: true }
    );
    
    if (!course) {
      return res.status(404).json({ message: 'Курс не найден' });
    }
    
    res.json(course);
  } catch (error) {
    res.status(500).json({ message: 'Ошибка сервера' });
  }
});

// Удалить курс
router.delete('/:id', async (req, res) => {
  try {
    const course = await Course.findByIdAndDelete(req.params.id);
    
    if (!course) {
      return res.status(404).json({ message: 'Курс не найден' });
    }
    
    res.json({ message: 'Курс удален успешно' });
  } catch (error) {
    res.status(500).json({ message: 'Ошибка сервера' });
  }
});

// Получить курс по ID для редактирования (админка)
router.get('/admin/:id', requireAuth, async (req, res) => {
  try {
    const course = await Course.findById(req.params.id);
    
    if (!course) {
      return res.status(404).json({ message: 'Курс не найден' });
    }
    
    // Проверка прав доступа (опционально)
    // if (course.author.toString() !== req.user._id.toString() && !req.user.isAdmin) {
    //   return res.status(403).json({ message: 'Нет доступа к редактированию этого курса' });
    // }
    
    res.json(course);
  } catch (error) {
    console.error('Error fetching course for edit:', error);
    res.status(500).json({ message: 'Ошибка сервера при получении курса' });
  }
});


// Обновить курс
router.put('/:id', requireAuth, async (req, res) => {
  try {
    console.log('Updating course:', req.params.id, 'with data:', req.body);
    
    const course = await Course.findByIdAndUpdate(
      req.params.id,
      { $set: req.body },
      { new: true, runValidators: true }
    );
    
    if (!course) {
      return res.status(404).json({ message: 'Курс не найден' });
    }
    
    res.json(course);
  } catch (error) {
    console.error('Update error:', error);
    
    if (error.name === 'ValidationError') {
      const errors = Object.values(error.errors).map(err => err.message);
      return res.status(400).json({ 
        message: 'Ошибка валидации',
        errors: errors 
      });
    }
    
    res.status(500).json({ message: 'Ошибка сервера при обновлении курса' });
  }
});


// Создать новый курс
router.post('/', requireAuth, async (req, res) => {
  try {
    console.log('📥 === НАЧАЛО СОЗДАНИЯ КУРСА ===');
    console.log('Полученные данные:', {
      title: req.body.title,
      modulesCount: req.body.modules?.length || 0,
      lessonsCount: req.body.modules?.reduce((acc, mod) => acc + (mod.lessons?.length || 0), 0) || 0
    });

    // Детальная информация о контентах
    if (req.body.modules && req.body.modules.length > 0) {
      req.body.modules.forEach((module, i) => {
        console.log(`📦 Модуль ${i}: "${module.title}"`);
        if (module.lessons && module.lessons.length > 0) {
          module.lessons.forEach((lesson, j) => {
            console.log(`   📚 Урок ${j}: "${lesson.title}"`, {
              contentsCount: lesson.contents?.length || 0,
              contents: lesson.contents || []
            });
          });
        } else {
          console.log(`   ❌ В модуле ${i} нет уроков!`);
        }
      });
    } else {
      console.log('❌ Нет модулей в запросе!');
    }

    const {
      title, category, description, price, level, duration, image, instructor,
      instructorExperience, providerType, university, modules, technologies,
      includedItems, learningOutcomes, targetAudience, accessDuration,
      certificate, refundGuarantee, discountPrice
    } = req.body;

    // Валидация обязательных полей
    if (!title) return res.status(400).json({ message: 'Название курса обязательно' });
    if (!category) return res.status(400).json({ message: 'Категория обязательна' });
    if (!description) return res.status(400).json({ message: 'Описание курса обязательно' });
    if (typeof price !== 'number' || price < 0) return res.status(400).json({ message: 'Цена должна быть неотрицательным числом' });
    if (!level) return res.status(400).json({ message: 'Уровень обязателен' });
    if (!duration) return res.status(400).json({ message: 'Продолжительность обязательна' });
    if (!image) return res.status(400).json({ message: 'URL изображения обязателен' });
    if (!instructor) return res.status(400).json({ message: 'Преподаватель обязателен' });

    // Валидация модулей (сделаем менее строгой для тестирования)
    if (modules && modules.length > 0) {
      for (const [i, module] of modules.entries()) {
        if (!module.title) {
          console.warn(`⚠️ Модуль ${i} без названия`);
        }
        if (!module.lessons || module.lessons.length === 0) {
          console.warn(`⚠️ Модуль ${i} без уроков`);
        } else {
          // Проверяем контенты в уроках
          module.lessons.forEach((lesson, j) => {
            if (lesson.contents && lesson.contents.length > 0) {
              console.log(`✅ М${i}У${j}: ${lesson.contents.length} контентов`);
            } else {
              console.warn(`⚠️ М${i}У${j}: нет контентов`);
            }
          });
        }
      }
    }

    // Генерация slug если не предоставлен
    let slug = req.body.slug;
    if (!slug) {
      slug = title
        .toLowerCase()
        .replace(/[^a-z0-9а-яё\s]/gi, '')
        .replace(/\s+/g, '-')
        .replace(/-+/g, '-')
        .replace(/^-|-$/g, '');
      
      // Проверка уникальности
      let existingCourse = await Course.findOne({ slug });
      let suffix = 1;
      const baseSlug = slug;
      while (existingCourse) {
        slug = `${baseSlug}-${suffix}`;
        existingCourse = await Course.findOne({ slug });
        suffix++;
      }
    }

    console.log('🎯 Создание объекта курса...');

    const course = new Course({
      title,
      category,
      description,
      price,
      level,
      duration,
      image,
      instructor,
      instructorExperience: instructorExperience || '',
      providerType: providerType || 'Компании',
      university: university || false,
      modules: modules || [],
      technologies: technologies ? technologies.filter(tech => tech.trim()) : [],
      includedItems: includedItems ? includedItems.filter(item => item.trim()) : [],
      learningOutcomes: learningOutcomes ? learningOutcomes.filter(outcome => outcome.trim()) : [],
      targetAudience: targetAudience ? targetAudience.filter(audience => audience.trim()) : [],
      accessDuration: accessDuration || '12 месяцев',
      certificate: certificate !== undefined ? certificate : true,
      refundGuarantee: refundGuarantee || 14,
      discountPrice,
      slug,
      author: req.user._id,
      authorType: req.user.type || 'legal'
    });

    console.log('💾 Сохранение курса в БД...');
    await course.save();
    
    console.log('✅ Курс успешно создан:', course._id);
    console.log('=== ЗАВЕРШЕНИЕ СОЗДАНИЯ КУРСА ===');
    
    res.status(201).json(course);
  } catch (error) {
    console.error('❌ Ошибка создания курса:', error);
    
    // Детальная информация об ошибке
    if (error.name === 'ValidationError') {
      console.error('Ошибки валидации:', error.errors);
      return res.status(400).json({ 
        message: 'Ошибка валидации данных',
        errors: Object.values(error.errors).map(err => err.message)
      });
    }
    
    if (error.code === 11000) {
      return res.status(400).json({ message: 'Курс с таким slug уже существует' });
    }
    
    res.status(400).json({ message: error.message });
  }
});



// Загрузка презентации
router.post('/upload/presentation', requireAuth, uploadPresentation.single('presentation'), (req, res) => {
  try {
    console.log('📥 Загрузка презентации:', req.file);
    
    if (!req.file) {
      console.log('❌ Файл не загружен');
      return res.status(400).json({ message: 'Файл не загружен' });
    }
    
    const fileData = {
      url: `/uploads/presentations/${req.file.filename}`,
      filePath: `/uploads/presentations/${req.file.filename}`,
      fullUrl: `http://localhost:5000/uploads/presentations/${req.file.filename}`,
      filename: req.file.filename,
      originalName: req.file.originalname,
      size: req.file.size,
      mimetype: req.file.mimetype
    };
    
    console.log('✅ Презентация загружена:', fileData);
    res.json(fileData);
  } catch (error) {
    console.error('❌ Ошибка загрузки презентации:', error);
    res.status(500).json({ 
      message: 'Ошибка загрузки презентации: ' + error.message 
    });
  }
});

router.post('/upload/document', requireAuth, uploadDocument.single('document'), (req, res) => {
  try {
    console.log('📥 Загрузка документа:', req.file);
    
    if (!req.file) {
      console.log('❌ Файл не загружен');
      return res.status(400).json({ message: 'Файл не загружен' });
    }
    
    const fileData = {
      url: `/uploads/documents/${req.file.filename}`,
      filePath: `/uploads/documents/${req.file.filename}`,
      fullUrl: `http://localhost:5000/uploads/documents/${req.file.filename}`,
      filename: req.file.filename,
      originalName: req.file.originalname,
      size: (req.file.size / 1024 / 1024).toFixed(2) + ' MB',
      mimetype: req.file.mimetype
    };
    
    console.log('✅ Документ загружен:', fileData);
    res.json(fileData);
  } catch (error) {
    console.error('❌ Ошибка загрузки документа:', error);
    res.status(500).json({ 
      message: 'Ошибка загрузки документа: ' + error.message 
    });
  }
});

module.exports = router;