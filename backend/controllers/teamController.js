// controllers/teamController.js
const Team = require('../models/Team');
const TeamApplication = require('../models/TeamApplication'); 

// Создать новую команду
exports.createTeam = async (req, res) => {
  try {
    console.log('=== Создание команды ===');
    console.log('User ID:', req.userId);
    console.log('User Type:', req.userType);
    console.log('User Name:', req.userName);
    console.log('User Email:', req.userEmail);
    console.log('Request Body:', req.body);
    
    // Проверка авторизации
    if (!req.userId) {
      return res.status(401).json({ 
        success: false, 
        message: 'Необходима авторизация для создания команды' 
      });
    }

    // Проверка обязательных полей
    if (!req.body.name || !req.body.name.trim()) {
      return res.status(400).json({
        success: false,
        message: 'Название команды обязательно'
      });
    }

    if (!req.body.description || !req.body.description.trim()) {
      return res.status(400).json({
        success: false,
        message: 'Описание команды обязательно'
      });
    }

    // Подготовка данных команды
    const teamData = {
      name: req.body.name.trim(),
      description: req.body.description.trim(),
      fullDescription: req.body.fullDescription ? req.body.fullDescription.trim() : '',
      category: req.body.category || 'technical',
      location: req.body.location || 'Удалённо',
      founded: req.body.founded || new Date().getFullYear().toString(),
      
      // Массивы
      tags: Array.isArray(req.body.tags) ? req.body.tags : [],
      skills: Array.isArray(req.body.skills) ? req.body.skills : [],
      lookingForRoles: Array.isArray(req.body.lookingForRoles) ? req.body.lookingForRoles : [],
      
      // Контакты
      contactEmail: req.body.contactEmail ? req.body.contactEmail.trim() : req.userEmail || '',
      discordLink: req.body.discordLink ? req.body.discordLink.trim() : '',
      telegramLink: req.body.telegramLink ? req.body.telegramLink.trim() : '',
      
      // Флаги
      isRecruiting: req.body.isRecruiting !== undefined ? req.body.isRecruiting : true,
      isFormed: req.body.isFormed || false,
      openToProjects: req.body.openToProjects !== undefined ? req.body.openToProjects : true,
      
      // Информация о создателе
      creatorId: req.userId,
      creatorType: req.userType,
      creatorName: req.userName,
      
      // Статистика
      membersCount: 1,
      projectsCount: 0,
      
      // Статус на основе isRecruiting
      status: (req.body.isRecruiting === false) ? 'active' : 'recruiting'
    };

    console.log('Team data to save:', teamData);

    // Создаем команду
    const team = await Team.create(teamData);

    console.log('✅ Команда создана успешно:', team._id);

    res.status(201).json({
      success: true,
      message: 'Команда успешно создана!',
      data: {
        id: team._id,
        name: team.name,
        description: team.description,
        creatorName: team.creatorName,
        createdAt: team.createdAt
      }
    });
  } catch (error) {
    console.error('❌ Ошибка при создании команды:', error);
    
    // Ошибки валидации Mongoose
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map(err => err.message);
      return res.status(400).json({
        success: false,
        message: 'Ошибка валидации данных',
        errors: messages
      });
    }

    // Ошибка дублирования (уникальные поля)
    if (error.code === 11000) {
      return res.status(400).json({
        success: false,
        message: 'Команда с таким названием уже существует'
      });
    }

    // Общая ошибка сервера
    res.status(500).json({
      success: false,
      message: 'Внутренняя ошибка сервера',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
};

// Получить все команды
exports.getTeams = async (req, res) => {
  try {
    console.log('Получение списка команд');
    
    const teams = await Team.find()
      .sort({ createdAt: -1 })
      .limit(100);

    console.log(`Найдено ${teams.length} команд`);

    res.status(200).json({
      success: true,
      count: teams.length,
      data: teams
    });
  } catch (error) {
    console.error('Ошибка при получении команд:', error);
    res.status(500).json({
      success: false,
      message: 'Ошибка при загрузке команд',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
};

// Получить команду по ID
exports.getTeamById = async (req, res) => {
  try {
    console.log('Получение команды по ID:', req.params.id);
    
    const team = await Team.findById(req.params.id);
    
    if (!team) {
      return res.status(404).json({
        success: false,
        message: 'Команда не найдена'
      });
    }

    res.status(200).json({
      success: true,
      data: team
    });
  } catch (error) {
    console.error('Ошибка при получении команды:', error);
    
    if (error.kind === 'ObjectId') {
      return res.status(404).json({
        success: false,
        message: 'Команда не найдена'
      });
    }

    res.status(500).json({
      success: false,
      message: 'Ошибка при загрузке команды'
    });
  }
};

// Получить команды пользователя
exports.getUserTeams = async (req, res) => {
  try {
    console.log('Получение команд пользователя:', req.userId);
    
    if (!req.userId) {
      return res.status(401).json({
        success: false,
        message: 'Необходима авторизация'
      });
    }

    const teams = await Team.find({ creatorId: req.userId })
      .sort({ createdAt: -1 });

    console.log(`Найдено ${teams.length} команд пользователя`);

    res.status(200).json({
      success: true,
      count: teams.length,
      data: teams
    });
  } catch (error) {
    console.error('Ошибка при получении команд пользователя:', error);
    res.status(500).json({
      success: false,
      message: 'Ошибка при загрузке команд'
    });
  }
};


exports.getTeamMembers = async (req, res) => {
  try {
    const { teamId } = req.params;
    
    const team = await Team.findById(teamId)
      .select('members name');
    
    if (!team) {
      return res.status(404).json({
        success: false,
        message: 'Команда не найдена'
      });
    }
    
    res.status(200).json({
      success: true,
      data: {
        teamId: team._id,
        teamName: team.name,
        members: team.members
      }
    });

  } catch (error) {
    console.error('Ошибка при получении участников команды:', error);
    res.status(500).json({
      success: false,
      message: 'Ошибка при загрузке участников'
    });
  }
};



// Получить участников команды
exports.getTeamMembers = async (req, res) => {
  try {
    const { teamId } = req.params;

    console.log('=== getTeamMembers вызван ===');
    console.log('Team ID:', teamId);

    // Находим команду
    const team = await Team.findById(teamId);
    if (!team) {
      return res.status(404).json({
        success: false,
        message: 'Команда не найдена'
      });
    }

    // Получаем ВСЕХ участников команды:
    // 1. Создатель команды (всегда участник)
    // 2. Пользователи с принятыми заявками
    
    const members = [];

    // 1. Добавляем создателя команды как первого участника
    members.push({
      _id: team.creatorId,
      userId: team.creatorId,
      name: team.creatorName || 'Создатель команды',
      role: 'Team Lead / Основатель',
      avatar: '',
      skills: team.skills || ['Лидерство', 'Управление проектами'],
      email: team.contactEmail || '',
      isCreator: true,
      joinedAt: team.createdAt
    });

    // 2. Находим всех пользователей с принятыми заявками в эту команду
    const acceptedApplications = await TeamApplication.find({
      teamId: team._id,
      status: 'accepted'
    }).sort({ reviewedAt: -1 });

    console.log('Найдено принятых заявок:', acceptedApplications.length);

    // 3. Добавляем каждого пользователя с принятой заявкой
    for (const application of acceptedApplications) {
      try {
        const userRole = application.reviewMessage && application.reviewMessage.includes('роль') 
          ? application.reviewMessage.split('роль:')[1]?.trim() || 'Участник'
          : 'Участник';

        members.push({
          _id: application.userId,
          userId: application.userId,
          name: application.userName,
          role: userRole,
          avatar: '',
          skills: [], // Можно было бы получить из профиля пользователя
          email: application.userEmail,
          isCreator: false,
          joinedAt: application.reviewedAt || application.appliedAt,
          appliedMessage: application.message
        });
      } catch (error) {
        console.error('Ошибка обработки участника:', error);
      }
    }

    console.log('Всего участников для отображения:', members.length);

    res.status(200).json({
      success: true,
      data: {
        teamId: team._id,
        teamName: team.name,
        membersCount: members.length,
        members: members
      }
    });

  } catch (error) {
    console.error('❌ Ошибка при получении участников команды:', error);
    res.status(500).json({
      success: false,
      message: 'Ошибка при загрузке участников',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
};