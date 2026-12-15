//routes/auth.js
const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const multer = require('multer');
const path = require('path');
const fs = require('fs');

// Создаем папку uploads если ее нет
const uploadsDir = path.join(__dirname, '../uploads');
if (!fs.existsSync(uploadsDir)) {
    fs.mkdirSync(uploadsDir, { recursive: true });
}

const storage = multer.diskStorage({
    destination: (req, file, cb) => cb(null, uploadsDir),
    filename: (req, file, cb) => {
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
        cb(null, uniqueSuffix + path.extname(file.originalname));
    }
});

const upload = multer({
    storage,
    limits: { fileSize: 5 * 1024 * 1024 }, // 5MB limit
    fileFilter: (req, file, cb) => {
        if (file.mimetype.startsWith('image/')) {
            cb(null, true);
        } else {
            cb(new Error('Только изображения разрешены'), false);
        }
    }
});

// Обработчик ошибок multer
const handleMulterError = (err, req, res, next) => {
    if (err instanceof multer.MulterError) {
        if (err.code === 'LIMIT_FILE_SIZE') {
            return res.status(400).json({ message: 'Размер файла не должен превышать 5MB' });
        }
        return res.status(400).json({ message: `Ошибка загрузки: ${err.message}` });
    } else if (err) {
        return res.status(400).json({ message: err.message });
    }
    next();
};

// Асинхронный обработчик ошибок
const asyncHandler = (fn) => (req, res, next) => {
    Promise.resolve(fn(req, res, next)).catch(next);
};

router.post('/register', asyncHandler(authController.register));
router.post('/login', asyncHandler(authController.login));
router.post('/logout', asyncHandler(authController.logout));
router.get('/check', asyncHandler(authController.checkAuth));
router.post('/legal/register', asyncHandler(authController.registerLegal));
router.post('/legal/login', asyncHandler(authController.loginLegal));
router.put('/profile', 
    upload.fields([{ name: 'avatar', maxCount: 1 }, { name: 'cover', maxCount: 1 }]),
    handleMulterError,
    asyncHandler(authController.updateProfile)
);

// Получить профиль по ID
router.get('/profile/:userId', asyncHandler(authController.getProfileById));

// Получить текущий профиль
router.get('/my-profile', asyncHandler(authController.getMyProfile));

// Глобальный обработчик ошибок для этого роутера
router.use((err, req, res, next) => {
    console.error('Auth route error:', err);
    res.status(500).json({ 
        message: 'Внутренняя ошибка сервера',
        error: process.env.NODE_ENV === 'development' ? err.message : undefined
    });
});






// routes/auth.js - добавьте этот роут
router.get('/profile/:userId', async (req, res) => {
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
      .select('name companyName email avatar position about')
      .lean();
    
    if (!user) {
      return res.status(404).json({ message: 'Пользователь не найден' });
    }
    
    res.json({
      _id: user._id,
      name: user.name || user.companyName,
      companyName: user.companyName,
      email: user.email,
      avatar: user.avatar,
      position: user.position,
      about: user.about,
      type: type
    });
    
  } catch (error) {
    console.error('Ошибка получения профиля:', error);
    res.status(500).json({ 
      message: 'Ошибка сервера',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
});


module.exports = router;