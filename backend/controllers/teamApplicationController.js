const TeamApplication = require('../models/TeamApplication');
const Team = require('../models/Team');
const mongoose = require('mongoose');

// Подать заявку в команду
exports.applyToTeam = async (req, res) => {
  try {
    const { teamId } = req.params;
    const { message } = req.body;

    console.log('=== Подача заявки в команду ===');
    console.log('Team ID:', teamId);
    console.log('User ID:', req.userId);
    console.log('Message:', message);

    // Проверка авторизации
    if (!req.userId) {
      return res.status(401).json({
        success: false,
        message: 'Необходима авторизация для подачи заявки'
      });
    }

    // Проверка существования команды
    const team = await Team.findById(teamId);
    if (!team) {
      return res.status(404).json({
        success: false,
        message: 'Команда не найдена'
      });
    }

    // Проверка, не является ли пользователь создателем команды
    if (team.creatorId.toString() === req.userId.toString()) {
      return res.status(400).json({
        success: false,
        message: 'Вы не можете подать заявку в свою команду'
      });
    }

    // Проверка, не подана ли уже заявка
    const existingApplication = await TeamApplication.findOne({
      teamId,
      userId: req.userId
    });

    if (existingApplication) {
      return res.status(400).json({
        success: false,
        message: 'Вы уже подали заявку в эту команду',
        data: {
          status: existingApplication.status,
          appliedAt: existingApplication.appliedAt
        }
      });
    }

    // Создание заявки
    const application = await TeamApplication.create({
      teamId,
      userId: req.userId,
      userType: req.userType,
      userName: req.userName,
      userEmail: req.userEmail,
      message: message || `Хочу присоединиться к команде ${team.name}!`,
      status: 'pending'
    });

    console.log('✅ Заявка создана успешно:', application._id);

    res.status(201).json({
      success: true,
      message: 'Заявка успешно отправлена!',
      data: {
        id: application._id,
        status: application.status,
        appliedAt: application.appliedAt,
        team: {
          id: team._id,
          name: team.name
        }
      }
    });

  } catch (error) {
    console.error('❌ Ошибка при подаче заявки:', error);
    
    if (error.code === 11000) {
      return res.status(400).json({
        success: false,
        message: 'Заявка уже существует'
      });
    }

    res.status(500).json({
      success: false,
      message: 'Внутренняя ошибка сервера',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
};

// Проверить статус заявки пользователя
exports.checkUserApplication = async (req, res) => {
  try {
    const { teamId } = req.params;

    if (!req.userId) {
      return res.status(200).json({
        success: true,
        data: null // Не авторизован - нет заявки
      });
    }

    const application = await TeamApplication.findOne({
      teamId,
      userId: req.userId
    });

    if (!application) {
      return res.status(200).json({
        success: true,
        data: null
      });
    }

    res.status(200).json({
      success: true,
      data: {
        id: application._id,
        status: application.status,
        message: application.message,
        appliedAt: application.appliedAt,
        reviewedAt: application.reviewedAt,
        reviewMessage: application.reviewMessage
      }
    });

  } catch (error) {
    console.error('Ошибка при проверке заявки:', error);
    res.status(500).json({
      success: false,
      message: 'Ошибка при проверке заявки'
    });
  }
};

// Получить заявки пользователя (отправленные)
exports.getUserApplications = async (req, res) => {
  try {
    console.log('=== getUserApplications вызван ===');
    console.log('User ID:', req.userId);
    
    if (!req.userId) {
      console.log('Ошибка: нет userId');
      return res.status(401).json({
        success: false,
        message: 'Необходима авторизация'
      });
    }

    console.log('Ищем заявки для пользователя:', req.userId);
    
    const applications = await TeamApplication.find({
      userId: req.userId
    })
    .populate({
      path: 'teamId',
      select: 'name description category location membersCount',
      model: 'Team'
    })
    .sort({ appliedAt: -1 })
    .lean();

    console.log('Найдено заявок:', applications.length);

    // Форматируем данные для ответа
    const formattedApplications = applications.map(app => {
      console.log('Обработка заявки:', app._id, 'Team:', app.teamId);
      
      return {
        _id: app._id,
        team: {
          _id: app.teamId ? app.teamId._id : null,
          name: app.teamId ? app.teamId.name : 'Неизвестная команда',
          description: app.teamId ? app.teamId.description : '',
          category: app.teamId ? app.teamId.category : 'technical',
          location: app.teamId ? app.teamId.location : 'Удалённо',
          membersCount: app.teamId ? (app.teamId.membersCount || 1) : 1
        },
        message: app.message || '',
        status: app.status || 'pending',
        appliedAt: app.appliedAt,
        reviewedAt: app.reviewedAt,
        reviewMessage: app.reviewMessage
      };
    });

    console.log('Отправляем ответ с', formattedApplications.length, 'заявками');
    
    res.status(200).json({
      success: true,
      count: formattedApplications.length,
      data: formattedApplications
    });

  } catch (error) {
    console.error('❌ Ошибка при получении заявок пользователя:', error);
    console.error('Stack trace:', error.stack);
    
    res.status(500).json({
      success: false,
      message: 'Ошибка при загрузке заявок',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
};

// Получить входящие заявки на команды пользователя (полученные)
exports.getTeamApplications = async (req, res) => {
  try {
    const { teamId } = req.params;

    console.log('=== getTeamApplications вызван ===');
    console.log('Team ID из параметров:', teamId);
    console.log('User ID:', req.userId);

    if (!req.userId) {
      return res.status(401).json({
        success: false,
        message: 'Необходима авторизация'
      });
    }

    // Проверяем, что teamId - это валидный ObjectId
    if (!mongoose.Types.ObjectId.isValid(teamId)) {
      console.error('Некорректный Team ID:', teamId);
      return res.status(400).json({
        success: false,
        message: 'Некорректный идентификатор команды'
      });
    }

    // Проверка, что пользователь является создателем команды
    const team = await Team.findById(teamId);
    if (!team) {
      return res.status(404).json({
        success: false,
        message: 'Команда не найдена'
      });
    }

    console.log('Найдена команда:', team.name);
    console.log('Создатель команды:', team.creatorId);
    console.log('Текущий пользователь:', req.userId);

    if (team.creatorId.toString() !== req.userId.toString()) {
      return res.status(403).json({
        success: false,
        message: 'Нет доступа к заявкам этой команды'
      });
    }

    const applications = await TeamApplication.find({
      teamId
    })
    .sort({ appliedAt: -1 });

    console.log('Найдено заявок для команды:', applications.length);

    res.status(200).json({
      success: true,
      count: applications.length,
      data: applications.map(app => ({
        _id: app._id,
        userId: app.userId,
        userType: app.userType,
        userName: app.userName,
        userEmail: app.userEmail,
        message: app.message,
        status: app.status,
        appliedAt: app.appliedAt,
        reviewedAt: app.reviewedAt,
        reviewMessage: app.reviewMessage
      }))
    });

  } catch (error) {
    console.error('❌ Ошибка при получении заявок команды:', error);
    console.error('Stack trace:', error.stack);
    
    res.status(500).json({
      success: false,
      message: 'Ошибка при загрузке заявок',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
};
// Обработать заявку (принять/отклонить)
exports.reviewApplication = async (req, res) => {
  try {
    const { teamId, applicationId } = req.params;
    const { status, reviewMessage } = req.body;

    if (!['accepted', 'rejected'].includes(status)) {
      return res.status(400).json({
        success: false,
        message: 'Неверный статус. Допустимые значения: accepted, rejected'
      });
    }

    if (!req.userId) {
      return res.status(401).json({
        success: false,
        message: 'Необходима авторизация'
      });
    }

    // Проверка, что пользователь является создателем команды
    const team = await Team.findById(teamId);
    if (!team) {
      return res.status(404).json({
        success: false,
        message: 'Команда не найдена'
      });
    }

    if (team.creatorId.toString() !== req.userId.toString()) {
      return res.status(403).json({
        success: false,
        message: 'Нет прав для обработки заявок'
      });
    }

    // Находим и обновляем заявку
    const application = await TeamApplication.findOne({
      _id: applicationId,
      teamId
    });

    if (!application) {
      return res.status(404).json({
        success: false,
        message: 'Заявка не найдена'
      });
    }

    if (application.status !== 'pending') {
      return res.status(400).json({
        success: false,
        message: 'Эта заявка уже обработана'
      });
    }

    // Обновляем заявку
    application.status = status;
    application.reviewMessage = reviewMessage || '';
    application.reviewedAt = new Date();
    
    await application.save();

    // Если заявка принята, обновляем количество участников в команде
    if (status === 'accepted') {
      team.membersCount = (team.membersCount || 1) + 1;
      await team.save();
    }

    res.status(200).json({
      success: true,
      message: status === 'accepted' 
        ? 'Заявка принята!' 
        : 'Заявка отклонена',
      data: {
        id: application._id,
        status: application.status,
        reviewedAt: application.reviewedAt,
        reviewMessage: application.reviewMessage
      }
    });

  } catch (error) {
    console.error('Ошибка при обработке заявки:', error);
    res.status(500).json({
      success: false,
      message: 'Ошибка при обработке заявки'
    });
  }
};

// Отозвать свою заявку
exports.withdrawApplication = async (req, res) => {
  try {
    const { applicationId } = req.params;

    if (!req.userId) {
      return res.status(401).json({
        success: false,
        message: 'Необходима авторизация'
      });
    }

    const application = await TeamApplication.findOne({
      _id: applicationId,
      userId: req.userId
    });

    if (!application) {
      return res.status(404).json({
        success: false,
        message: 'Заявка не найдена'
      });
    }

    if (application.status !== 'pending') {
      return res.status(400).json({
        success: false,
        message: 'Нельзя отозвать обработанную заявку'
      });
    }

    application.status = 'withdrawn';
    await application.save();

    res.status(200).json({
      success: true,
      message: 'Заявка отозвана',
      data: {
        id: application._id,
        status: application.status
      }
    });

  } catch (error) {
    console.error('Ошибка при отзыве заявки:', error);
    res.status(500).json({
      success: false,
      message: 'Ошибка при отзыве заявки'
    });
  }
};