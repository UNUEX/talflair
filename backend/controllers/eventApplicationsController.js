// controllers/eventApplicationsController.js
const EventRegistration = require('../models/EventRegistration');
const Event = require('../models/Event');
const mongoose = require('mongoose');

// Получение заявок пользователя на мероприятия
exports.getUserEventApplications = async (req, res) => {
  try {
    const user = req.user;
    
    const applications = await EventRegistration.find({
      userId: user._id,
      userType: user.companyName ? 'LegalEntity' : 'User'
    })
    .populate({
      path: 'eventId',
      select: 'title description startDate endDate format location coverImage organizerId organizerType',
      populate: {
        path: 'organizerId',
        select: 'name companyName email avatar'
      }
    })
    .sort({ appliedAt: -1 });

    const formattedApplications = applications.map(app => ({
      _id: app._id,
      eventId: app.eventId?._id,
      eventTitle: app.eventId?.title,
      eventDescription: app.eventId?.description,
      eventStartDate: app.eventId?.startDate,
      eventEndDate: app.eventId?.endDate,
      eventFormat: app.eventId?.format,
      eventLocation: app.eventId?.location,
      eventCoverImage: app.eventId?.coverImage,
      organizer: app.eventId?.organizerId,
      message: app.message,
      status: app.status,
      appliedAt: app.appliedAt,
      reviewedAt: app.reviewedAt,
      reviewMessage: app.reviewMessage
    }));

    res.json({
      success: true,
      applications: formattedApplications
    });

  } catch (err) {
    console.error('Ошибка получения заявок на мероприятия:', err);
    res.status(500).json({ 
      success: false,
      message: 'Ошибка сервера'
    });
  }
};

// Получение входящих заявок на мероприятия пользователя (как организатора)
exports.getReceivedEventApplications = async (req, res) => {
  try {
    const user = req.user;
    
    // Находим все мероприятия пользователя
    const userEvents = await Event.find({
      organizerId: user._id,
      organizerType: user.companyName ? 'LegalEntity' : 'User'
    }).select('_id');

    const eventIds = userEvents.map(event => event._id);
    
    // Находим все заявки на эти мероприятия
    const applications = await EventRegistration.find({
      eventId: { $in: eventIds }
    })
    .populate({
      path: 'eventId',
      select: 'title description'
    })
    .sort({ appliedAt: -1 });

    res.json({
      success: true,
      applications
    });

  } catch (err) {
    console.error('Ошибка получения входящих заявок:', err);
    res.status(500).json({ 
      success: false,
      message: 'Ошибка сервера'
    });
  }
};

// Принятие/отклонение заявки
exports.reviewEventApplication = async (req, res) => {
  try {
    const { eventId, applicationId } = req.params;
    const { status, reviewMessage } = req.body;
    const user = req.user;

    if (!['accepted', 'rejected'].includes(status)) {
      return res.status(400).json({ message: 'Некорректный статус' });
    }

    // Проверяем, что мероприятие принадлежит пользователю
    const event = await Event.findOne({
      _id: eventId,
      organizerId: user._id,
      organizerType: user.companyName ? 'LegalEntity' : 'User'
    });

    if (!event) {
      return res.status(403).json({ message: 'Недостаточно прав' });
    }

    const application = await EventRegistration.findOneAndUpdate(
      {
        _id: applicationId,
        eventId: eventId
      },
      {
        status,
        reviewMessage,
        reviewedAt: new Date()
      },
      { new: true }
    );

    if (!application) {
      return res.status(404).json({ message: 'Заявка не найдена' });
    }

    // Если заявка принята, обновляем счетчик участников
    if (status === 'accepted') {
      event.currentParticipants += 1;
      await event.save();
    }

    res.json({
      success: true,
      message: 'Заявка обновлена',
      application
    });

  } catch (err) {
    console.error('Ошибка обработки заявки:', err);
    res.status(500).json({ 
      success: false,
      message: 'Ошибка сервера'
    });
  }
};

// Отзыв заявки
exports.withdrawEventApplication = async (req, res) => {
  try {
    const { applicationId } = req.params;
    const user = req.user;

    const application = await EventRegistration.findOneAndUpdate(
      {
        _id: applicationId,
        userId: user._id,
        userType: user.companyName ? 'LegalEntity' : 'User'
      },
      {
        status: 'withdrawn',
        reviewedAt: new Date(),
        reviewMessage: 'Заявка отозвана пользователем'
      },
      { new: true }
    );

    if (!application) {
      return res.status(404).json({ message: 'Заявка не найдена' });
    }

    // Если заявка была принята, уменьшаем счетчик участников
    if (application.status === 'accepted') {
      const event = await Event.findById(application.eventId);
      if (event && event.currentParticipants > 0) {
        event.currentParticipants -= 1;
        await event.save();
      }
    }

    res.json({
      success: true,
      message: 'Заявка отозвана',
      application
    });

  } catch (err) {
    console.error('Ошибка отзыва заявки:', err);
    res.status(500).json({ 
      success: false,
      message: 'Ошибка сервера'
    });
  }
};