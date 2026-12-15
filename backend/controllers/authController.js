//authcontroller.js
const User = require('../models/User');
const LegalEntity = require('../models/LegalEntity');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const cookieParser = require('cookie-parser');

exports.register = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // Проверка обязательных полей
    if (!name || !email || !password) {
      return res.status(400).json({ message: 'Все поля обязательны для заполнения' });
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: 'Пользователь уже существует' });
    }

    const hashedPassword = await bcrypt.hash(password, 12);

    const newUser = await User.create({
      name,
      email,
      password: hashedPassword
    });

    const token = jwt.sign(
      { userId: newUser._id },
      process.env.JWT_SECRET,
      { expiresIn: '1h' }
    );

    res.cookie('token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      maxAge: 3600000
    });

    res.status(201).json({ 
      message: 'Регистрация успешна',
      user: { 
        name: newUser.name, 
        email: newUser.email, 
        type: 'user', 
        avatar: newUser.avatar || "/avatars/default.jpg",
        cover: newUser.cover || "/covers/default.jpg",
        position: newUser.position || "Member",
        about: newUser.about || "",
        connections: newUser.connections || 0
      }
    });
  } catch (err) {
    console.error('Ошибка регистрации:', err);
    
    if (err.name === 'ValidationError') {
      return res.status(400).json({ 
        message: 'Некорректные данные',
        errors: err.errors 
      });
    }
    
    if (err.code === 11000) {
      return res.status(400).json({ 
        message: 'Пользователь с таким email уже существует' 
      });
    }
    
    res.status(500).json({ 
      message: 'Ошибка сервера при регистрации',
      error: process.env.NODE_ENV === 'development' ? err.message : undefined
    });
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: 'Email и пароль обязательны' });
    }

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: 'Неверный email или пароль' });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: 'Неверный email или пароль' });
    }

    const token = jwt.sign(
      { userId: user._id }, 
      process.env.JWT_SECRET, 
      { expiresIn: '1h' }
    );

    res.cookie('token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      maxAge: 3600000
    });

   res.json({ 
    message: 'Вход выполнен успешно',
    user: { 
      name: user.name, 
      email: user.email, 
      type: 'user',
      avatar: user.avatar || "/avatars/default.jpg",
      cover: user.cover || "/covers/default.jpg",
      position: user.position || "Member",
      about: user.about || "",
      connections: user.connections || 0
    } 
  });

  } catch (err) {
    console.error('Ошибка входа:', err);
    res.status(500).json({ 
      message: 'Ошибка сервера при входе',
      error: process.env.NODE_ENV === 'development' ? err.message : undefined
    });
  }
};

exports.registerLegal = async (req, res) => {
  try {
    const {
      name,
      organizationType,
      country,
      city,
      bin,
      industry,
      about,
      email,
      password
    } = req.body;

    // Проверка обязательных полей
    const requiredFields = ['name', 'organizationType', 'country', 'city', 'bin', 'industry', 'email', 'password'];
    const missingFields = requiredFields.filter(field => !req.body[field]);
    
    if (missingFields.length > 0) {
      return res.status(400).json({ 
        message: `Отсутствуют обязательные поля: ${missingFields.join(', ')}` 
      });
    }

    const existingCompany = await LegalEntity.findOne({ email });
    if (existingCompany) {
      return res.status(400).json({ message: 'Юр. лицо с таким email уже зарегистрировано' });
    }

    const existingBin = await LegalEntity.findOne({ bin });
    if (existingBin) {
      return res.status(400).json({ message: 'Юр. лицо с таким БИН уже зарегистрировано' });
    }

    const hashedPassword = await bcrypt.hash(password, 12);

    const newLegal = await LegalEntity.create({
      companyName: name,
      organizationType,
      country,
      city,
      bin,
      industry,
      about,
      email,
      password: hashedPassword,
    });

    const token = jwt.sign(
      { legalId: newLegal._id, role: 'legal' },
      process.env.JWT_SECRET,
      { expiresIn: '1h' }
    );

    res.cookie('token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      maxAge: 3600000
    });

    res.status(201).json({
      message: 'Регистрация юр. лица успешна',
      user: {
        name: newLegal.companyName,
        email: newLegal.email,
        type: 'legal',
        avatar: newLegal.avatar || "/avatars/default-company.jpg",
        cover: newLegal.cover || "/covers/default-company.jpg",
        position: newLegal.position || "Organization",
        about: newLegal.about || "",
        connections: newLegal.connections || 0
      }
    });
  } catch (err) {
    console.error("Ошибка при регистрации юр. лица:", err);
    
    if (err.name === 'ValidationError') {
      return res.status(400).json({ 
        message: 'Некорректные данные',
        errors: err.errors 
      });
    }
    
    if (err.code === 11000) {
      const field = Object.keys(err.keyValue)[0];
      return res.status(400).json({ 
        message: `Юр. лицо с таким ${field === 'email' ? 'email' : 'БИН'} уже существует` 
      });
    }
    
    res.status(500).json({ 
      message: 'Ошибка сервера при регистрации юр. лица',
      error: process.env.NODE_ENV === 'development' ? err.message : undefined
    });
  }
};

exports.loginLegal = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: 'Email и пароль обязательны' });
    }

    const legal = await LegalEntity.findOne({ email });
    if (!legal) {
      return res.status(400).json({ message: 'Неверный email или пароль' });
    }

    const isMatch = await bcrypt.compare(password, legal.password);
    if (!isMatch) {
      return res.status(400).json({ message: 'Неверный email или пароль' });
    }

    const token = jwt.sign(
      { legalId: legal._id, role: 'legal' },
      process.env.JWT_SECRET,
      { expiresIn: '1h' }
    );

    res.cookie('token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      maxAge: 3600000
    });

    res.json({
      message: 'Вход юр. лица выполнен успешно',
      user: {
        name: legal.companyName,
        email: legal.email,
        type: 'legal',
        avatar: legal.avatar || "/avatars/default-company.jpg",
        cover: legal.cover || "/covers/default-company.jpg",
        position: legal.position || "Organization",
        about: legal.about || "",
        connections: legal.connections || 0
      }
    });

  } catch (err) {
    console.error('Ошибка входа юр. лица:', err);
    res.status(500).json({ 
      message: 'Ошибка сервера при входе юр. лица',
      error: process.env.NODE_ENV === 'development' ? err.message : undefined
    });
  }
};

exports.checkAuth = async (req, res) => {
  try {
    const token = req.cookies.token;

    if (!token) {
      return res.status(401).json({ message: 'Не авторизован' });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    let user;
    let type;

    if (decoded.userId) {
      user = await User.findById(decoded.userId).select('-password'); 
      type = 'user';
    } else if (decoded.legalId) {
      user = await LegalEntity.findById(decoded.legalId).select('-password'); 
      type = 'legal';
    }

    if (!user) {
      return res.status(401).json({ message: 'Не авторизован' });
    }

    res.json({ 
      user: { 
        ...user.toObject(), 
        type,
        name: user.name || user.companyName,
        avatar: user.avatar || (type === 'user' ? "/avatars/default.jpg" : "/avatars/default-company.jpg"),
        cover: user.cover || (type === 'user' ? "/covers/default.jpg" : "/covers/default-company.jpg")
      } 
    });

  } catch (err) {
    console.error('Ошибка проверки авторизации:', err);
    res.status(401).json({ message: 'Не авторизован' });
  }
};

exports.logout = (req, res) => {
  res.clearCookie('token');
  res.json({ message: 'Выход выполнен успешно' });
};

exports.updateProfile = async (req, res) => {
  try {
    const token = req.cookies.token;
    if (!token) {
      return res.status(401).json({ message: 'Не авторизован' });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const { name, position, about, connections } = req.body;
    
    // Обрабатываем загруженные файлы
    const avatar = req.files?.avatar ? `/uploads/${req.files.avatar[0].filename}` : undefined;
    const cover = req.files?.cover ? `/uploads/${req.files.cover[0].filename}` : undefined;

    let updateData = { 
      position, 
      about, 
      connections: parseInt(connections) || 0 
    };
    
    // Добавляем только если файлы были загружены
    if (avatar) updateData.avatar = avatar;
    if (cover) updateData.cover = cover;

    let updatedUser;
    if (decoded.userId) {
      updateData.name = name;
      updatedUser = await User.findByIdAndUpdate(
        decoded.userId,
        updateData,
        { new: true, runValidators: true }
      ).select('-password');
    } else if (decoded.legalId) {
      updateData.companyName = name;
      updatedUser = await LegalEntity.findByIdAndUpdate(
        decoded.legalId,
        updateData,
        { new: true, runValidators: true }
      ).select('-password');
    }

    if (!updatedUser) {
      return res.status(404).json({ message: 'Пользователь не найден' });
    }

    res.json({
      message: 'Профиль обновлен',
      user: {
        name: updatedUser.name || updatedUser.companyName,
        email: updatedUser.email,
        type: decoded.userId ? 'user' : 'legal',
        avatar: updatedUser.avatar,
        cover: updatedUser.cover,
        position: updatedUser.position,
        about: updatedUser.about,
        connections: updatedUser.connections
      }
    });
  } catch (err) {
    console.error('Ошибка обновления профиля:', err);
    if (err.name === 'ValidationError') {
      return res.status(400).json({ message: 'Некорректные данные' });
    }
    res.status(500).json({ 
      message: 'Ошибка сервера при обновлении профиля',
      error: process.env.NODE_ENV === 'development' ? err.message : undefined
    });
  }
};

exports.getProfileById = async (req, res) => {
  try {
    const { userId } = req.params;
    const { type = 'user' } = req.query;

    let Model;
    if (type === 'legal') {
      Model = LegalEntity;
    } else {
      Model = User;
    }

    const user = await Model.findById(userId)
      .select('name companyName email avatar position about connections completedProjects totalProjects rating')
      .lean();
    
    if (!user) {
      return res.status(404).json({ message: 'Пользователь не найден' });
    }

    // Получаем статистику проектов
    const ProjectOpportunity = require('../models/ProjectOpportunity');
    const totalProjectsCount = await ProjectOpportunity.countDocuments({
      'postedBy.id': userId,
      'postedBy.type': type
    });

    const completedProjectsCount = await ProjectOpportunity.countDocuments({
      'postedBy.id': userId,
      'postedBy.type': type,
      status: 'completed'
    });

    res.json({
      _id: user._id,
      name: user.name || user.companyName,
      companyName: user.companyName,
      email: user.email,
      avatar: user.avatar,
      position: user.position,
      about: user.about,
      connections: user.connections || 0,
      completedProjects: completedProjectsCount,
      totalProjects: totalProjectsCount,
      rating: user.rating || 0,
      type: type
    });
  } catch (error) {
    console.error('Ошибка при получении профиля:', error);
    res.status(500).json({ 
      message: 'Ошибка сервера',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
};


// authController.js - добавьте этот метод
exports.getUserWithProjectStats = async (userId, userType) => {
  try {
    let Model;
    if (userType === 'legal') {
      Model = LegalEntity;
    } else {
      Model = User;
    }

    // Получаем пользователя
    const user = await Model.findById(userId)
      .select('name companyName avatar rating completedProjects totalProjects');
    
    if (!user) return null;

    // Рассчитываем актуальные статистики
    const totalProjects = await ProjectOpportunity.countDocuments({
      'postedBy.id': userId,
      'postedBy.type': userType
    });

    const completedProjects = await ProjectOpportunity.countDocuments({
      'postedBy.id': userId,
      'postedBy.type': userType,
      status: 'completed'
    });

    // Обновляем данные пользователя
    await Model.findByIdAndUpdate(userId, {
      totalProjects,
      completedProjects
    });

    return {
      name: user.name || user.companyName,
      avatar: user.avatar,
      rating: user.rating || 0,
      completedProjects,
      totalProjects
    };
  } catch (error) {
    console.error('Ошибка при получении статистики пользователя:', error);
    return null;
  }
};




exports.getMyProfile = async (req, res) => {
  try {
    const token = req.cookies.token;
    
    if (!token) {
      return res.status(401).json({ message: 'Не авторизован' });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    let user;
    let type;

    if (decoded.userId) {
      user = await User.findById(decoded.userId).select('-password');
      type = 'user';
    } else if (decoded.legalId) {
      user = await LegalEntity.findById(decoded.legalId).select('-password');
      type = 'legal';
    }

    if (!user) {
      return res.status(404).json({ message: 'Пользователь не найден' });
    }

    res.json({
      _id: user._id,
      name: user.name || user.companyName,
      companyName: user.companyName,
      email: user.email,
      avatar: user.avatar || (type === 'user' ? "/avatars/default.jpg" : "/avatars/default-company.jpg"),
      position: user.position,
      about: user.about,
      type: type,
      connections: user.connections || 0,
      completedProjects: user.completedProjects || 0,
      totalProjects: user.totalProjects || 0,
      rating: user.rating || 0
    });
  } catch (err) {
    console.error('Ошибка получения профиля:', err);
    res.status(500).json({ 
      message: 'Ошибка сервера',
      error: process.env.NODE_ENV === 'development' ? err.message : undefined
    });
  }
};