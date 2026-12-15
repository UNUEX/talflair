// controllers/eventsController.js
const Event = require('../models/Event');
const User = require('../models/User');
const LegalEntity = require('../models/LegalEntity');
const mongoose = require('mongoose');
const EventRegistration = require('../models/EventRegistration'); 

// Создание мероприятия
exports.createEvent = async (req, res) => {
  try {
    const user = req.user;

    if (!user) {
      return res.status(401).json({ message: 'Не авторизован' });
    }

    const {
      title,
      description,
      fullDescription,
      category,
      startDate,
      endDate,
      format,
      location,
      address,
      city,
      onlineLink,
      maxParticipants,
      requirements,
      ageLimit,
      contactEmail,
      contactPhone,
      website,
      isFree,
      price,
      currency,
      prizeFund,
      prizesDescription,
      tags,
      difficulty,
      languages,
      coverImage,
      gallery,
      presentation,
      promoVideo,
      partners,
      schedule,
      visibility,
      registrationStatus,
      registrationCode
    } = req.body;

    // Валидация обязательных полей
    if (!title || !description || !category || !startDate || !endDate || !format) {
      return res.status(400).json({ 
        message: 'Заполните обязательные поля' 
      });
    }

    if (new Date(startDate) > new Date(endDate)) {
      return res.status(400).json({ 
        message: 'Дата начала не может быть позже даты окончания' 
      });
    }

    // Определяем тип организатора
    const organizerType = user.companyName ? 'LegalEntity' : 'User';
    const organizerId = user._id;

    // Парсинг расписания
    let parsedSchedule = [];
    try {
      if (schedule) {
        parsedSchedule = JSON.parse(schedule);
      }
    } catch (err) {
      console.error('Ошибка парсинга расписания:', err);
      // Если расписание невалидное, используем пустой массив
    }

    // Создаём мероприятие
    const newEvent = new Event({
      title,
      description,
      fullDescription: fullDescription || '',
      category,
      startDate: new Date(startDate),
      endDate: new Date(endDate),
      format,
      location,
      address,
      city,
      onlineLink,
      maxParticipants: maxParticipants || 0,
      requirements: requirements ? requirements.split('\n').filter(r => r.trim()) : [],
      ageLimit,
      organizerId,
      organizerType,
      contactEmail: contactEmail || user.email,
      contactPhone,
      website,
      isFree: isFree !== 'false',
      price: price || 0,
      currency,
      prizeFund,
      prizesDescription,
      tags: tags ? tags.split(',').map(tag => tag.trim()) : [],
      difficulty: difficulty || 'any',
      languages: languages ? languages.split(',').map(lang => lang.trim()) : ['русский'],
      coverImage: coverImage || '/events/default-cover.jpg',
      gallery: gallery ? gallery.split(',') : [],
      presentation,
      promoVideo,
      partners: partners ? partners.split(',').map(p => p.trim()) : [],
      schedule: parsedSchedule,
      visibility: visibility || 'public',
      registrationStatus: registrationStatus || 'open',
      registrationCode,
      status: 'draft'
    });

    await newEvent.save();

    // Обновляем счетчик мероприятий у организатора
    if (organizerType === 'User') {
      await User.findByIdAndUpdate(organizerId, { $inc: { eventsCount: 1 } });
    } else {
      await LegalEntity.findByIdAndUpdate(organizerId, { $inc: { eventsCount: 1 } });
    }

    res.status(201).json({
      message: 'Мероприятие создано успешно',
      event: newEvent
    });

  } catch (err) {
    console.error('Ошибка создания мероприятия:', err);
    
    if (err.name === 'ValidationError') {
      return res.status(400).json({ 
        message: 'Некорректные данные',
        errors: Object.values(err.errors).map(e => e.message)
      });
    }
    
    res.status(500).json({ 
      message: 'Ошибка сервера',
      error: process.env.NODE_ENV === 'development' ? err.message : undefined
    });
  }
};

// Получение мероприятий организатора
exports.getOrganizerEvents = async (req, res) => {
  try {
    const user = req.user;
    const { status, page = 1, limit = 10 } = req.query;

    const query = { 
      organizerId: user._id,
      organizerType: user.companyName ? 'LegalEntity' : 'User'
    };

    if (status && status !== 'all') {
      query.status = status;
    }

    const events = await Event.find(query)
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(parseInt(limit));

    const total = await Event.countDocuments(query);

    res.json({
      events,
      total,
      page: parseInt(page),
      pages: Math.ceil(total / limit)
    });

  } catch (err) {
    console.error('Ошибка получения мероприятий:', err);
    res.status(500).json({ 
      message: 'Ошибка сервера',
      error: process.env.NODE_ENV === 'development' ? err.message : undefined
    });
  }
};

// Получение мероприятия по ID
exports.getEventById = async (req, res) => {
  try {
    const { id } = req.params;
    
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: 'Некорректный ID мероприятия' });
    }

    const event = await Event.findById(id);
    
    if (!event) {
      return res.status(404).json({ message: 'Мероприятие не найдено' });
    }

    // Проверка доступа
    const user = req.user;
    const isOrganizer = user && (
      (event.organizerType === 'User' && event.organizerId.toString() === user._id.toString()) ||
      (event.organizerType === 'LegalEntity' && event.organizerId.toString() === user._id.toString())
    );

    if (event.visibility === 'private' && !isOrganizer) {
      return res.status(403).json({ message: 'Доступ запрещен' });
    }

    res.json({ event, isOrganizer });

  } catch (err) {
    console.error('Ошибка получения мероприятия:', err);
    res.status(500).json({ 
      message: 'Ошибка сервера',
      error: process.env.NODE_ENV === 'development' ? err.message : undefined
    });
  }
};

// Обновление мероприятия
exports.updateEvent = async (req, res) => {
  try {
    const { id } = req.params;
    const user = req.user;
    const updateData = req.body;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: 'Некорректный ID мероприятия' });
    }

    const event = await Event.findById(id);
    
    if (!event) {
      return res.status(404).json({ message: 'Мероприятие не найдено' });
    }

    // Проверка прав
    const isOrganizer = (
      (event.organizerType === 'User' && event.organizerId.toString() === user._id.toString()) ||
      (event.organizerType === 'LegalEntity' && event.organizerId.toString() === user._id.toString())
    );

    if (!isOrganizer) {
      return res.status(403).json({ message: 'Недостаточно прав' });
    }

    // Обновляем поля
    const allowedUpdates = [
      'title', 'description', 'fullDescription', 'category',
      'startDate', 'endDate', 'format', 'location', 'address',
      'city', 'onlineLink', 'maxParticipants', 'requirements',
      'ageLimit', 'contactEmail', 'contactPhone', 'website',
      'isFree', 'price', 'currency', 'prizeFund', 'prizesDescription',
      'tags', 'difficulty', 'languages', 'coverImage', 'gallery',
      'presentation', 'promoVideo', 'partners', 'schedule',
      'status', 'visibility', 'registrationStatus', 'registrationCode'
    ];

    const updates = {};
    Object.keys(updateData).forEach(key => {
      if (allowedUpdates.includes(key)) {
        if (key === 'startDate' || key === 'endDate') {
          updates[key] = new Date(updateData[key]);
        } else if (key === 'requirements' && typeof updateData[key] === 'string') {
          updates[key] = updateData[key].split('\n').filter(r => r.trim());
        } else if (key === 'tags' && typeof updateData[key] === 'string') {
          updates[key] = updateData[key].split(',').map(tag => tag.trim());
        } else if (key === 'schedule' && typeof updateData[key] === 'string') {
          try {
            updates[key] = JSON.parse(updateData[key]);
          } catch (err) {
            console.error('Ошибка парсинга расписания:', err);
          }
        } else {
          updates[key] = updateData[key];
        }
      }
    });

    updates.updatedAt = new Date();

    const updatedEvent = await Event.findByIdAndUpdate(
      id,
      updates,
      { new: true, runValidators: true }
    );

    res.json({
      message: 'Мероприятие обновлено',
      event: updatedEvent
    });

  } catch (err) {
    console.error('Ошибка обновления мероприятия:', err);
    
    if (err.name === 'ValidationError') {
      return res.status(400).json({ 
        message: 'Некорректные данные',
        errors: Object.values(err.errors).map(e => e.message)
      });
    }
    
    res.status(500).json({ 
      message: 'Ошибка сервера',
      error: process.env.NODE_ENV === 'development' ? err.message : undefined
    });
  }
};

// Удаление мероприятия
exports.deleteEvent = async (req, res) => {
  try {
    const { id } = req.params;
    const user = req.user;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: 'Некорректный ID мероприятия' });
    }

    const event = await Event.findById(id);
    
    if (!event) {
      return res.status(404).json({ message: 'Мероприятие не найдено' });
    }

    // Проверка прав
    const isOrganizer = (
      (event.organizerType === 'User' && event.organizerId.toString() === user._id.toString()) ||
      (event.organizerType === 'LegalEntity' && event.organizerId.toString() === user._id.toString())
    );

    if (!isOrganizer) {
      return res.status(403).json({ message: 'Недостаточно прав' });
    }

    await Event.findByIdAndDelete(id);

    // Уменьшаем счетчик
    if (event.organizerType === 'User') {
      await User.findByIdAndUpdate(event.organizerId, { $inc: { eventsCount: -1 } });
    } else {
      await LegalEntity.findByIdAndUpdate(event.organizerId, { $inc: { eventsCount: -1 } });
    }

    res.json({ message: 'Мероприятие удалено' });

  } catch (err) {
    console.error('Ошибка удаления мероприятия:', err);
    res.status(500).json({ 
      message: 'Ошибка сервера',
      error: process.env.NODE_ENV === 'development' ? err.message : undefined
    });
  }
};

// Регистрация на мероприятие
// Полная регистрация на мероприятие (ЗАМЕНЯЕМ существующую функцию)
exports.registerForEvent = async (req, res) => {
  try {
    const { id } = req.params;
    const user = req.user;
    const { message, experience, skills, portfolioLink } = req.body;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: 'Некорректный ID мероприятия' });
    }

    const event = await Event.findById(id);
    
    if (!event) {
      return res.status(404).json({ message: 'Мероприятие не найдено' });
    }

    if (event.registrationStatus !== 'open') {
      return res.status(400).json({ 
        message: 'Регистрация закрыта' 
      });
    }

    if (event.maxParticipants > 0 && event.currentParticipants >= event.maxParticipants) {
      return res.status(400).json({ 
        message: 'Мест нет' 
      });
    }

    // Проверяем, не зарегистрирован ли уже
    const existingRegistration = await EventRegistration.findOne({
      eventId: id,
      userId: user._id,
      userType: user.companyName ? 'LegalEntity' : 'User'
    });

    if (existingRegistration) {
      if (existingRegistration.status === 'withdrawn') {
        // Если заявка была отозвана, обновляем её
        existingRegistration.status = 'pending';
        existingRegistration.message = message;
        existingRegistration.appliedAt = new Date();
        await existingRegistration.save();
        
        return res.json({ 
          message: 'Заявка на участие отправлена',
          eventId: event._id,
          status: 'pending'
        });
      } else {
        return res.status(400).json({ 
          message: 'Вы уже подали заявку на это мероприятие' 
        });
      }
    } else {
      // Создаем новую заявку
      const registration = new EventRegistration({
        eventId: id,
        userId: user._id,
        userType: user.companyName ? 'LegalEntity' : 'User',
        userName: user.name || user.companyName,
        userEmail: user.email,
        userAvatar: user.avatar,
        message: message || '',
        experience,
        skills: skills ? skills.split(',').map(s => s.trim()) : [],
        portfolioLink,
        status: 'pending'
      });

      await registration.save();
    }

    // Не обновляем счетчик участников - только после принятия
    // event.currentParticipants остается прежним

    res.json({ 
      message: 'Заявка на участие отправлена',
      eventId: event._id,
      status: 'pending'
    });

  } catch (err) {
    console.error('Ошибка регистрации:', err);
    res.status(500).json({ 
      message: 'Ошибка сервера',
      error: process.env.NODE_ENV === 'development' ? err.message : undefined
    });
  }
};


// Публикация мероприятия
exports.publishEvent = async (req, res) => {
  try {
    const { id } = req.params;
    const user = req.user;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: 'Некорректный ID мероприятия' });
    }

    const event = await Event.findById(id);
    
    if (!event) {
      return res.status(404).json({ message: 'Мероприятие не найдено' });
    }

    // Проверка прав
    const isOrganizer = (
      (event.organizerType === 'User' && event.organizerId.toString() === user._id.toString()) ||
      (event.organizerType === 'LegalEntity' && event.organizerId.toString() === user._id.toString())
    );

    if (!isOrganizer) {
      return res.status(403).json({ message: 'Недостаточно прав' });
    }

    // Валидация
    if (!event.title || !event.description || !event.startDate || !event.endDate) {
      return res.status(400).json({ 
        message: 'Заполните все поля' 
      });
    }

    event.status = 'published';
    event.publishedAt = new Date();
    await event.save();

    res.json({ 
      message: 'Мероприятие опубликовано',
      event
    });

  } catch (err) {
    console.error('Ошибка публикации:', err);
    res.status(500).json({ 
      message: 'Ошибка сервера',
      error: process.env.NODE_ENV === 'development' ? err.message : undefined
    });
  }
};

// Получение мероприятий, на которые пользователь зарегистрирован
exports.getUserRegisteredEvents = async (req, res) => {
  try {
    const user = req.user;
    const { page = 1, limit = 10 } = req.query;

    // Получаем ID пользователя
    const userId = user._id;
    const userType = user.companyName ? 'LegalEntity' : 'User';

    // Здесь нужно иметь модель Registration для отслеживания регистраций
    // Пока будем возвращать мероприятия, созданные пользователем
    const events = await Event.find({
      $or: [
        { 
          organizerId: userId,
          organizerType: userType 
        }
      ]
    })
    .sort({ createdAt: -1 })
    .skip((page - 1) * limit)
    .limit(parseInt(limit));

    const total = await Event.countDocuments({
      $or: [
        { 
          organizerId: userId,
          organizerType: userType 
        }
      ]
    });

    res.json({
      events,
      total,
      page: parseInt(page),
      pages: Math.ceil(total / limit)
    });

  } catch (err) {
    console.error('Ошибка получения мероприятий пользователя:', err);
    res.status(500).json({ 
      message: 'Ошибка сервера',
      error: process.env.NODE_ENV === 'development' ? err.message : undefined
    });
  }
};


// Проверка регистрации пользователя
exports.checkUserRegistration = async (req, res) => {
  try {
    const { id } = req.params;
    const user = req.user;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: 'Некорректный ID мероприятия' });
    }

    const registration = await EventRegistration.findOne({
      eventId: id,
      userId: user._id,
      userType: user.companyName ? 'LegalEntity' : 'User'
    });

    res.json({ 
      isRegistered: !!registration,
      registration: registration || null,
      eventId: id 
    });

  } catch (err) {
    console.error('Ошибка проверки регистрации:', err);
    res.status(500).json({ 
      message: 'Ошибка сервера',
      error: process.env.NODE_ENV === 'development' ? err.message : undefined
    });
  }
};


// Получение всех публичных мероприятий (для всех авторизованных пользователей)
exports.getAllEvents = async (req, res) => {
  try {
    console.log('=== getAllEvents called ===');
    console.log('User:', req.user ? req.user._id : 'No user');
    console.log('Query params:', req.query);
    
    const user = req.user;
    if (!user) {
      return res.status(401).json({ message: 'Не авторизован' });
    }
    
    const { 
      category, 
      format, 
      status = 'published',
      page = 1, 
      limit = 20,
      search = '',
      sortBy = 'startDate',
      sortOrder = 'asc'
    } = req.query;

    // Базовый запрос для публичных мероприятий
    const query = {
      $or: [
        { visibility: 'public' },
        { visibility: 'invite_only' }
      ]
    };

    // Добавляем статус только если он указан
    if (status) {
      query.status = status;
    }

    // Фильтры
    if (category && category !== 'all') {
      query.category = category;
    }

    if (format && format !== 'all') {
      query.format = format;
    }

    // Поиск по тексту
    if (search && search.trim()) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
        { tags: { $regex: search, $options: 'i' } },
        { fullDescription: { $regex: search, $options: 'i' } }
      ];
    }

    console.log('Final query:', JSON.stringify(query, null, 2));

    // Сортировка
    const sortOptions = {};
    if (sortBy === 'startDate') {
      sortOptions.startDate = sortOrder === 'desc' ? -1 : 1;
    } else if (sortBy === 'createdAt') {
      sortOptions.createdAt = sortOrder === 'desc' ? -1 : 1;
    } else if (sortBy === 'popularity') {
      sortOptions.currentParticipants = sortOrder === 'desc' ? -1 : 1;
    }

    const events = await Event.find(query)
      .populate({
        path: 'organizerId',
        select: 'name companyName email avatar',
        model: function(doc) {
          return doc.organizerType === 'LegalEntity' ? 'LegalEntity' : 'User';
        }
      })
      .sort(sortOptions)
      .skip((page - 1) * parseInt(limit))
      .limit(parseInt(limit));

    const total = await Event.countDocuments(query);

    console.log(`Found ${events.length} events, total: ${total}`);

    // Форматируем ответ для фронтенда
    const formattedEvents = events.map(event => ({
      _id: event._id,
      title: event.title,
      description: event.description,
      fullDescription: event.fullDescription,
      category: event.category,
      startDate: event.startDate,
      endDate: event.endDate,
      format: event.format,
      location: event.location,
      address: event.address,
      city: event.city,
      onlineLink: event.onlineLink,
      currentParticipants: event.currentParticipants,
      maxParticipants: event.maxParticipants,
      isFree: event.isFree,
      price: event.price,
      currency: event.currency,
      requirements: event.requirements,
      tags: event.tags,
      difficulty: event.difficulty,
      languages: event.languages,
      coverImage: event.coverImage,
      gallery: event.gallery,
      schedule: event.schedule,
      prizesDescription: event.prizesDescription,
      prizeFund: event.prizeFund,
      organizerId: event.organizerId ? {
        _id: event.organizerId._id,
        name: event.organizerId.name || event.organizerId.companyName,
        email: event.organizerId.email,
        companyName: event.organizerId.companyName,
        avatar: event.organizerId.avatar,
        type: event.organizerType === 'LegalEntity' ? 'legal' : 'user'
      } : null,
      contactEmail: event.contactEmail,
      contactPhone: event.contactPhone,
      website: event.website,
      partners: event.partners,
      registrationStatus: event.registrationStatus,
      status: event.status,
      visibility: event.visibility,
      views: event.views,
      likes: event.likes,
      shares: event.shares,
      createdAt: event.createdAt,
      updatedAt: event.updatedAt,
      publishedAt: event.publishedAt,
      isMock: false,
      source: 'db'
    }));

    res.json({
      success: true,
      events: formattedEvents,
      total,
      page: parseInt(page),
      pages: Math.ceil(total / parseInt(limit)),
      hasMore: (page * limit) < total
    });

  } catch (err) {
    console.error('Ошибка получения всех мероприятий:', err);
    res.status(500).json({ 
      success: false,
      message: 'Ошибка сервера',
      error: err.message
    });
  }
};

// Добавьте новую функцию перед getAllEvents
exports.getAllEventsForUser = async (req, res) => {
  try {
    console.log('=== getAllEventsForUser called ===');
    console.log('User ID:', req.user._id);
    console.log('User type:', req.user.companyName ? 'LegalEntity' : 'User');
    
    const user = req.user;
    if (!user) {
      return res.status(401).json({ message: 'Не авторизован' });
    }
    
    const { 
      page = 1, 
      limit = 100
    } = req.query;

    // Упрощенный запрос без populate
    console.log('Получаем мероприятия...');
    
    // Сначала просто получим мероприятия без populate
    const events = await Event.find({})
      .sort({ createdAt: -1 })
      .limit(parseInt(limit));

    console.log(`Найдено ${events.length} мероприятий`);

    // Получим информацию об организаторах отдельно
    const formattedEvents = [];
    
    for (const event of events) {
      try {
        let organizer = null;
        
        if (event.organizerType === 'LegalEntity') {
          organizer = await LegalEntity.findById(event.organizerId)
            .select('companyName email avatar');
        } else {
          organizer = await User.findById(event.organizerId)
            .select('name email avatar');
        }
        
        formattedEvents.push({
          _id: event._id.toString(),
          title: event.title || 'Без названия',
          description: event.description || '',
          category: event.category || 'other',
          startDate: event.startDate,
          endDate: event.endDate,
          format: event.format || 'offline',
          location: event.location || '',
          currentParticipants: event.currentParticipants || 0,
          maxParticipants: event.maxParticipants || 0,
          isFree: event.isFree !== false,
          price: event.price || 0,
          currency: event.currency || '₸',
          tags: event.tags || [],
          coverImage: event.coverImage || '/events/default-cover.jpg',
          organizerId: organizer ? {
            _id: organizer._id.toString(),
            name: organizer.name || organizer.companyName || 'Неизвестно',
            companyName: organizer.companyName,
            avatar: organizer.avatar
          } : null,
          registrationStatus: event.registrationStatus || 'open',
          status: event.status || 'draft',
          visibility: event.visibility || 'public',
          isMock: false,
          source: 'db'
        });
      } catch (error) {
        console.error('Error processing event:', error.message, event._id);
        // Продолжаем с другими мероприятиями
      }
    }

    console.log(`Обработано ${formattedEvents.length} мероприятий`);

    res.json({
      success: true,
      events: formattedEvents,
      total: formattedEvents.length,
      page: parseInt(page),
      pages: 1,
      hasMore: false,
      debug: {
        totalEventsInDb: events.length,
        userType: user.companyName ? 'LegalEntity' : 'User',
        userId: user._id.toString()
      }
    });

  } catch (err) {
    console.error('Ошибка получения мероприятий для пользователя:', err);
    console.error('Stack trace:', err.stack);
    res.status(500).json({ 
      success: false,
      message: 'Ошибка сервера',
      error: err.message,
      stack: err.stack
    });
  }
};