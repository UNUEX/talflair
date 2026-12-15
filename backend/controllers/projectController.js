//projectController.js

const ProjectOpportunity = require('../models/ProjectOpportunity');
const mongoose = require('mongoose');
const User = require('../models/User');
const LegalEntity = require('../models/LegalEntity');


// Вспомогательная функция для получения статистики пользователя
const getUserWithProjectStats = async (userId, userType) => {
  try {
    let Model;
    if (userType === 'legal') {
      Model = LegalEntity;
    } else {
      Model = User;
    }

    const user = await Model.findById(userId)
      .select('name companyName avatar rating completedProjects totalProjects');
    
    if (!user) return null;

    // Рассчитываем актуальные статистики
    const totalProjects = await ProjectOpportunity.countDocuments({
      $or: [
        { 'postedBy.id': userId, 'postedBy.type': userType },
        { ownerId: userId, ownerType: userType === 'user' ? 'User' : 'LegalEntity' }
      ]
    });

    const completedProjects = await ProjectOpportunity.countDocuments({
      $or: [
        { 'postedBy.id': userId, 'postedBy.type': userType, status: 'completed' },
        { ownerId: userId, ownerType: userType === 'user' ? 'User' : 'LegalEntity', status: 'completed' }
      ]
    });

    // Обновляем данные пользователя
    await Model.findByIdAndUpdate(userId, {
      totalProjects,
      completedProjects
    });

    return {
      name: user.name || user.companyName,
      avatar: user.avatar || '',
      rating: user.rating || 0,
      completedProjects,
      totalProjects
    };
  } catch (error) {
    console.error('Ошибка при получении статистики пользователя:', error);
    return null;
  }
};


// Получить все проекты
exports.getAllProjects = async (req, res) => {
  try {
    const { type, location, urgency, search } = req.query;
    let query = {};

    // Фильтрация только проектов с валидными данными
    query.ownerId = { $exists: true, $ne: null };
    query.ownerType = { $exists: true, $ne: null };

    if (type && type !== 'all') query.type = type;
    if (location && location !== 'all') query.location = location;
    if (urgency && urgency !== 'all') query.urgency = urgency;
    
    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
        { skills: { $in: [new RegExp(search, 'i')] } }
      ];
    }

    const projects = await ProjectOpportunity.find(query)
      .sort({ createdAt: -1 })
      .limit(100);

    // Обогащаем проекты актуальными данными создателей
    const enrichedProjects = await Promise.all(projects.map(async (project) => {
      const projectObj = project.toObject();
      
      try {
        // Если postedBy данные устарели или отсутствуют, обновляем их
        if (!projectObj.postedBy || !projectObj.postedBy.totalProjects) {
          // Получаем актуальные данные создателя
          const userStats = await getUserWithProjectStats(
            project.ownerId, 
            project.ownerType === 'User' ? 'user' : 'legal'
          );
          
          if (userStats) {
            projectObj.postedBy = {
              ...projectObj.postedBy,
              ...userStats
            };
            
            // Обновляем проект в базе с актуальными данными
            await ProjectOpportunity.findByIdAndUpdate(project._id, {
              $set: {
                'postedBy.totalProjects': userStats.totalProjects,
                'postedBy.completedProjects': userStats.completedProjects,
                'postedBy.rating': userStats.rating
              }
            });
          }
        }
      } catch (error) {
        console.error('Ошибка при обогащении проекта:', error);
      }
      
      return {
        ...projectObj,
        applications: projectObj.applications || [],
        teamMembers: projectObj.teamMembers || [],
        skills: projectObj.skills || []
      };
    }));

    res.json(enrichedProjects);
  } catch (error) {
    console.error('Ошибка при получении проектов:', error);
    res.status(500).json({ 
      message: 'Ошибка сервера при получении проектов',
      projects: []
    });
  }
};

// Получить проект по ID
exports.getProjectById = async (req, res) => {
  try {
    const project = await ProjectOpportunity.findById(req.params.id);
    
    if (!project) {
      return res.status(404).json({ message: 'Проект не найден' });
    }
    
    res.json(project);
  } catch (error) {
    console.error('Ошибка при получении проекта:', error);
    res.status(500).json({ message: 'Ошибка сервера при получении проекта' });
  }
};

// Создать новый проект
exports.createProject = async (req, res) => {
  try {
    const user = req.user;
    
    if (!user) {
      return res.status(401).json({ message: 'Не авторизован' });
    }

    const {
      title,
      description,
      type,
      teamSize,
      timeline,
      compensation,
      skills,
      location,
      urgency
    } = req.body;

    // Валидация обязательных полей
    const requiredFields = ['title', 'description', 'type', 'timeline', 'compensation'];
    const missingFields = requiredFields.filter(field => !req.body[field]);
    
    if (missingFields.length > 0) {
      return res.status(400).json({ 
        message: `Отсутствуют обязательные поля: ${missingFields.join(', ')}` 
      });
    }

    // Подготовка данных создателя
    const postedBy = {
      id: user._id,
      type: user.email ? 'user' : 'legal',
      name: user.name || user.companyName,
      avatar: user.avatar || '',
      rating: user.rating || 0,
      completedProjects: user.completedProjects || 0,
      totalProjects: user.totalProjects || 0
    };

    // Создание проекта
const project = new ProjectOpportunity({
  title,
  description,
  type,
  teamSize: {
    current: 1, // Создатель автоматически становится первым участником
    needed: parseInt(teamSize.needed) || 1
  },
  timeline,
  compensation,
  skills: Array.isArray(skills) ? skills : skills?.split(',').map(s => s.trim()).filter(s => s) || [],
  location: location || 'remote',
  urgency: urgency || 'medium',
  ownerId: user._id,
  ownerType: user.email ? 'User' : 'LegalEntity',
  postedBy: {
    id: user._id,
    type: user.email ? 'user' : 'legal',
    name: user.name || user.companyName,
    avatar: user.avatar || '',
    rating: user.rating || 0,
    completedProjects: user.completedProjects || 0,
    totalProjects: (user.totalProjects || 0) + 1
  },
  teamMembers: [{
    userId: user._id,
    userName: user.name || user.companyName,
    userAvatar: user.avatar || '',
    userType: user.email ? 'user' : 'legal',
    userTypeModel: user.email ? 'User' : 'LegalEntity',
    role: 'Organizer',
    joinedAt: new Date()
  }],
  status: 'active'
});

    await project.save();

    res.status(201).json({
      message: 'Проект успешно создан',
      project
    });
  } catch (error) {
    console.error('Ошибка при создании проекта:', error);
    
    if (error.name === 'ValidationError') {
      return res.status(400).json({ 
        message: 'Некорректные данные',
        errors: error.errors 
      });
    }
    
    res.status(500).json({ 
      message: 'Ошибка сервера при создании проекта',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
};



// Обновить метод updateProject
exports.updateProject = async (req, res) => {
  try {
    const user = req.user;
    const { id } = req.params;

    if (!user) {
      return res.status(401).json({ message: 'Не авторизован' });
    }

    const project = await ProjectOpportunity.findById(id);
    
    if (!project) {
      return res.status(404).json({ message: 'Проект не найден' });
    }

    // Проверка, что пользователь является владельцем проекта
    if (!project.ownerId || project.ownerId.toString() !== user._id.toString()) {
      return res.status(403).json({ message: 'Нет прав для редактирования этого проекта' });
    }

    const updatedData = req.body;
    
    // Обработка skills
    if (updatedData.skills && typeof updatedData.skills === 'string') {
      updatedData.skills = updatedData.skills.split(',').map(s => s.trim()).filter(s => s);
    }

    const updatedProject = await ProjectOpportunity.findByIdAndUpdate(
      id,
      { $set: updatedData },
      { new: true, runValidators: true }
    );

    res.json({
      message: 'Проект успешно обновлен',
      project: updatedProject
    });
  } catch (error) {
    console.error('Ошибка при обновлении проекта:', error);
    
    if (error.name === 'ValidationError') {
      return res.status(400).json({ 
        message: 'Некорректные данные',
        errors: error.errors 
      });
    }
    
    res.status(500).json({ 
      message: 'Ошибка сервера при обновлении проекта',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
};

// Обновить метод deleteProject
exports.deleteProject = async (req, res) => {
  try {
    const user = req.user;
    const { id } = req.params;

    if (!user) {
      return res.status(401).json({ message: 'Не авторизован' });
    }

    const project = await ProjectOpportunity.findById(id);
    
    if (!project) {
      return res.status(404).json({ message: 'Проект не найден' });
    }

    // Проверка, что пользователь является владельцем проекта
    if (!project.ownerId || project.ownerId.toString() !== user._id.toString()) {
      return res.status(403).json({ message: 'Нет прав для удаления этого проекта' });
    }

    await project.deleteOne();

    res.json({ message: 'Проект успешно удален' });
  } catch (error) {
    console.error('Ошибка при удалении проекта:', error);
    res.status(500).json({ 
      message: 'Ошибка сервера при удалении проекта',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
};

// Получить проекты пользователя
exports.getUserProjects = async (req, res) => {
  try {
    const user = req.user;

    if (!user) {
      return res.status(401).json({ message: 'Не авторизован' });
    }

    // Ищем проекты, созданные пользователем
    const projects = await ProjectOpportunity.find({ 
      'postedBy.id': user._id 
    })
    .sort({ createdAt: -1 });

    // Преобразуем проекты, добавляя счетчики заявок
    const projectsWithDetails = projects.map(project => ({
      ...project.toObject(),
      applicationsCount: project.applications ? project.applications.length : 0,
      // Сохраняем массив заявок (или только количество pending)
      applications: project.applications || [],
      teamSize: project.teamSize || { current: 1, needed: 1 },
      pendingApplicationsCount: project.applications ? 
        project.applications.filter(app => app.status === 'pending').length : 0
    }));

    res.json(projectsWithDetails);
  } catch (error) {
    console.error('Ошибка при получении проектов пользователя:', error);
    res.status(500).json({ 
      message: 'Ошибка сервера при получении проектов',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
};



// projectController.js - исправленный метод applyToProject

exports.applyToProject = async (req, res) => {
  try {
    const user = req.user;
    const { id } = req.params;
    const { message } = req.body;

    if (!user) {
      return res.status(401).json({ message: 'Не авторизован' });
    }

    // Проверяем, что id валидный ObjectId
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: 'Некорректный ID проекта' });
    }

    const project = await ProjectOpportunity.findById(id);
    
    if (!project) {
      return res.status(404).json({ message: 'Проект не найден' });
    }

    // Проверяем, что проект имеет необходимые поля
    if (!project.ownerId || !project.ownerType) {
      return res.status(400).json({ message: 'Проект имеет некорректные данные' });
    }

    // Инициализируем applications если undefined
    if (!project.applications) {
      project.applications = [];
    }

    // Проверка, не подал ли уже заявку
    const alreadyApplied = project.applications.some(
      app => app.userId && app.userId.toString() === user._id.toString()
    );

    if (alreadyApplied) {
      return res.status(400).json({ message: 'Вы уже подали заявку на этот проект' });
    }

    // Проверка, является ли пользователь уже участником
    if (!project.teamMembers) {
      project.teamMembers = [];
    }

    const isAlreadyMember = project.teamMembers.some(
      member => member.userId && member.userId.toString() === user._id.toString()
    );

    if (isAlreadyMember) {
      return res.status(400).json({ message: 'Вы уже являетесь участником этого проекта' });
    }

    // Проверка, является ли пользователь владельцем
    if (project.ownerId && project.ownerId.toString() === user._id.toString()) {
      return res.status(400).json({ message: 'Вы являетесь владельцем этого проекта' });
    }

    // Добавление заявки
    const application = {
      userId: user._id,
      userName: user.name || user.companyName,
      userAvatar: user.avatar || '',
      userType: user.email ? 'user' : 'legal',
      userTypeModel: user.email ? 'User' : 'LegalEntity',
      message: message || '',
      status: 'pending',
      appliedAt: new Date()
    };

    // Добавляем заявку в массив
    project.applications.push(application);
    
    // Обновляем счетчик
    project.applicationsCount = project.applications.length;
    
    // Используем findByIdAndUpdate для предотвращения проблем с валидацией
    const updatedProject = await ProjectOpportunity.findByIdAndUpdate(
      id,
      {
        $push: { applications: application },
        $set: { 
          applicationsCount: project.applications.length,
          updatedAt: new Date()
        }
      },
      { new: true, runValidators: true }
    );

    res.json({
      message: 'Заявка успешно отправлена',
      application,
      project: updatedProject
    });
  } catch (error) {
    console.error('Ошибка при подаче заявки:', error);
    
    if (error.name === 'ValidationError') {
      return res.status(400).json({ 
        message: 'Ошибка валидации',
        errors: error.errors 
      });
    }
    
    res.status(500).json({ 
      message: 'Ошибка сервера при подаче заявки',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
};

exports.getUserApplications = async (req, res) => {
  try {
    const user = req.user;

    if (!user) {
      return res.status(401).json({ message: 'Не авторизован' });
    }

    // Находим все проекты, где есть заявки от пользователя
    const projects = await ProjectOpportunity.find({
      'applications.userId': user._id
    }).sort({ 'applications.appliedAt': -1 });

    // Формируем список заявок
    const applications = [];
    projects.forEach(project => {
      // Проверяем, что applications существует и не пустой
      if (project.applications && project.applications.length > 0) {
        const userApplication = project.applications.find(
          app => app.userId && app.userId.toString() === user._id.toString()
        );
        
        if (userApplication) {
          applications.push({
            projectId: project._id,
            projectTitle: project.title,
            projectDescription: project.description,
            projectStatus: project.status,
            application: userApplication,
            project: {
              title: project.title,
              description: project.description,
              type: project.type,
              status: project.status,
              ownerId: project.ownerId,
              teamSize: project.teamSize
            }
          });
        }
      }
    });

    res.json({ applications });
  } catch (error) {
    console.error('Ошибка при получении заявок:', error);
    res.status(500).json({ 
      message: 'Ошибка сервера при получении заявок',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
};

// Получить заявки на мои проекты
exports.getProjectApplications = async (req, res) => {
  try {
    const user = req.user;
    const { projectId } = req.params;

    if (!user) {
      return res.status(401).json({ message: 'Не авторизован' });
    }

    // Находим проект
    const project = await ProjectOpportunity.findById(projectId);
    
    if (!project) {
      return res.status(404).json({ message: 'Проект не найден' });
    }

    // Проверяем, что пользователь владелец проекта
    if (!project.ownerId || project.ownerId.toString() !== user._id.toString()) {
      return res.status(403).json({ message: 'Нет прав для просмотра заявок' });
    }

    // Возвращаем заявки на проект
    const applications = project.applications || [];
    
    // Фильтруем pending заявки (по умолчанию) или все если запрошено
    const { status } = req.query;
    let filteredApplications = applications;
    
    if (status && status !== 'all') {
      filteredApplications = applications.filter(app => app.status === status);
    }

    res.json({
      project: {
        id: project._id,
        title: project.title,
        status: project.status
      },
      applications: filteredApplications,
      total: filteredApplications.length,
      pending: applications.filter(app => app.status === 'pending').length,
      accepted: applications.filter(app => app.status === 'accepted').length,
      rejected: applications.filter(app => app.status === 'rejected').length
    });
  } catch (error) {
    console.error('Ошибка при получении заявок на проект:', error);
    res.status(500).json({ 
      message: 'Ошибка сервера при получении заявок',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
};

// Принять или отклонить заявку
exports.reviewApplication = async (req, res) => {
  try {
    const user = req.user;
    const { projectId, applicationId } = req.params;
    const { status, reviewMessage } = req.body;

    if (!user) {
      return res.status(401).json({ message: 'Не авторизован' });
    }

    if (!['accepted', 'rejected'].includes(status)) {
      return res.status(400).json({ message: 'Некорректный статус' });
    }

    // Находим проект
    const project = await ProjectOpportunity.findById(projectId);
    
    if (!project) {
      return res.status(404).json({ message: 'Проект не найден' });
    }

    // Проверяем, что пользователь владелец проекта
    if (!project.ownerId || project.ownerId.toString() !== user._id.toString()) {
      return res.status(403).json({ message: 'Нет прав для рассмотрения заявок' });
    }

    // Находим заявку
    const applicationIndex = project.applications.findIndex(
      app => app._id.toString() === applicationId
    );

    if (applicationIndex === -1) {
      return res.status(404).json({ message: 'Заявка не найдена' });
    }

    // Проверяем, что заявка еще pending
    if (project.applications[applicationIndex].status !== 'pending') {
      return res.status(400).json({ message: 'Заявка уже рассмотрена' });
    }

    // Обновляем заявку
    project.applications[applicationIndex].status = status;
    project.applications[applicationIndex].reviewedAt = new Date();
    project.applications[applicationIndex].reviewMessage = reviewMessage || '';

    // Если заявка принята, добавляем пользователя в команду
    if (status === 'accepted') {
      const application = project.applications[applicationIndex];
      
      // Проверяем, не является ли пользователь уже участником
      const isAlreadyMember = project.teamMembers.some(
        member => member.userId.toString() === application.userId.toString()
      );

      if (!isAlreadyMember) {
        project.teamMembers.push({
          userId: application.userId,
          userName: application.userName,
          userAvatar: application.userAvatar,
          userType: application.userType,
          userTypeModel: application.userTypeModel,
          role: 'Member',
          joinedAt: new Date()
        });

        // Увеличиваем счетчик текущих участников
        project.teamSize.current += 1;
      }
    }

    await project.save();

    res.json({
      message: `Заявка ${status === 'accepted' ? 'принята' : 'отклонена'}`,
      application: project.applications[applicationIndex],
      project: {
        teamSize: project.teamSize,
        teamMembers: project.teamMembers.length
      }
    });
  } catch (error) {
    console.error('Ошибка при рассмотрении заявки:', error);
    res.status(500).json({ 
      message: 'Ошибка сервера при рассмотрении заявки',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
};








// Завершить проект
exports.completeProject = async (req, res) => {
  try {
    const user = req.user;
    const { id } = req.params;

    if (!user) {
      return res.status(401).json({ message: 'Не авторизован' });
    }

    const project = await ProjectOpportunity.findById(id);
    
    if (!project) {
      return res.status(404).json({ message: 'Проект не найден' });
    }

    // Проверяем, что пользователь является владельцем
    if (!project.ownerId || project.ownerId.toString() !== user._id.toString()) {
      return res.status(403).json({ message: 'Нет прав для завершения проекта' });
    }

    // Проверяем, что проект еще не завершен
    if (project.status === 'completed') {
      return res.status(400).json({ message: 'Проект уже завершен' });
    }

    // Обновляем статус проекта
    project.status = 'completed';
    project.updatedAt = new Date();
    await project.save();

    // Увеличиваем счетчик завершенных проектов у владельца
    const OwnerModel = project.ownerType === 'User' ? User : LegalEntity;
    await OwnerModel.findByIdAndUpdate(
      project.ownerId,
      { 
        $inc: { completedProjects: 1 }
      }
    );

    // Также обновляем postedBy данные в проекте
    await ProjectOpportunity.findByIdAndUpdate(
      id,
      {
        $inc: { 'postedBy.completedProjects': 1 }
      }
    );

    res.json({ 
      message: 'Проект успешно завершён',
      project
    });
  } catch (error) {
    console.error('Ошибка при завершении проекта:', error);
    res.status(500).json({ 
      message: 'Ошибка сервера при завершении проекта',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
};