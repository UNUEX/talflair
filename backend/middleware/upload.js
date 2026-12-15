// middleware/upload.js
const multer = require('multer');
const path = require('path');
const fs = require('fs');

// Функция для создания папки если не существует
const ensureDirectory = (dirPath) => {
  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath, { recursive: true });
    console.log('Created directory:', dirPath);
  }
};

// Инициализация папок при запуске
const initUploadDirectories = () => {
  const directories = [
    'uploads/images',
    'uploads/videos', 
    'uploads/presentations',
    'uploads/documents'
  ];
  
  directories.forEach(dir => {
    const fullPath = path.join(process.cwd(), dir);
    ensureDirectory(fullPath);
  });
};

// Вызываем при экспорте
initUploadDirectories();

// Конфигурация для загрузки изображений
const imageStorage = multer.diskStorage({
  destination: function (req, file, cb) {
    const uploadsDir = path.join(process.cwd(), 'uploads/images');
    ensureDirectory(uploadsDir);
    cb(null, uploadsDir);
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, 'image-' + uniqueSuffix + path.extname(file.originalname));
  }
});

// Конфигурация для загрузки видео
const videoStorage = multer.diskStorage({
  destination: function (req, file, cb) {
    const uploadsDir = path.join(process.cwd(), 'uploads/videos');
    ensureDirectory(uploadsDir);
    cb(null, uploadsDir);
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, 'video-' + uniqueSuffix + path.extname(file.originalname));
  }
});

// Конфигурация для загрузки презентаций
const presentationStorage = multer.diskStorage({
  destination: function (req, file, cb) {
    const uploadsDir = path.join(process.cwd(), 'uploads/presentations');
    ensureDirectory(uploadsDir);
    cb(null, uploadsDir);
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, 'presentation-' + uniqueSuffix + path.extname(file.originalname));
  }
});

// Фильтры файлов
const imageFilter = (req, file, cb) => {
  if (file.mimetype.startsWith('image/')) {
    cb(null, true);
  } else {
    cb(new Error('Разрешены только изображения'), false);
  }
};

const videoFilter = (req, file, cb) => {
  if (file.mimetype.startsWith('video/')) {
    cb(null, true);
  } else {
    cb(new Error('Разрешены только видео файлы'), false);
  }
};

const presentationFilter = (req, file, cb) => {
  const allowedTypes = [
    'application/pdf',
    'application/vnd.ms-powerpoint',
    'application/vnd.openxmlformats-officedocument.presentationml.presentation',
    'application/vnd.openxmlformats-officedocument.presentationml.slideshow'
  ];
  
  if (allowedTypes.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new Error('Разрешены только файлы презентаций (PDF, PPT, PPTX)'), false);
  }
};

// Создаем экземпляры multer
const uploadImage = multer({
  storage: imageStorage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB
  fileFilter: imageFilter
});

const uploadVideo = multer({
  storage: videoStorage,
  limits: { fileSize: 500 * 1024 * 1024 }, // 500MB
  fileFilter: videoFilter
});

const uploadPresentation = multer({
  storage: presentationStorage,
  limits: { fileSize: 50 * 1024 * 1024 }, // 50MB
  fileFilter: presentationFilter
});

const documentStorage = multer.diskStorage({
  destination: function (req, file, cb) {
    const uploadsDir = path.join(process.cwd(), 'uploads/documents');
    ensureDirectory(uploadsDir);
    cb(null, uploadsDir);
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, 'document-' + uniqueSuffix + path.extname(file.originalname));
  }
});

const documentFilter = (req, file, cb) => {
  const allowedTypes = [
    'application/pdf',
    'application/msword',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
  ];
  
  if (allowedTypes.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new Error('Разрешены только файлы документов (PDF, DOC, DOCX)'), false);
  }
};

const uploadDocument = multer({
  storage: documentStorage,
  limits: { fileSize: 20 * 1024 * 1024 }, // 20MB
  fileFilter: documentFilter
});


module.exports = {
  uploadImage,
  uploadVideo,
  uploadPresentation,
  uploadDocument
};