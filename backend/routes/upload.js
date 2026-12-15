// routes/upload.js
const express = require("express");
const multer = require("multer");
const path = require("path");
const { uploadVideo, uploadImage, uploadPresentation, uploadDocument } = require('../middleware/upload');
const { requireAuth } = require('../middleware/auth'); 

const router = express.Router();

// конфигурация хранения файлов
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/"); // папка для сохранения
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  },
});

const upload = multer({ storage });

// POST /api/upload/avatar
router.post("/avatar", upload.single("avatar"), (req, res) => {
  if (!req.file) {
    return res.status(400).json({ message: "Файл не загружен" });
  }

  // возвращаем полный URL (с доменом и портом)
  const fileUrl = `http://localhost:5000/uploads/${req.file.filename}`;
  res.json({ url: fileUrl });
});

// Загрузка видео для уроков
router.post('/video', uploadVideo.single('video'), (req, res) => {
  if (!req.file) return res.status(400).json({ message: 'Файл не загружен' });
  
  res.json({
    message: 'Видео успешно загружено',
    filePath: `/uploads/videos/${req.file.filename}`,
    fullUrl: `http://localhost:5000/uploads/videos/${req.file.filename}`,
    filename: req.file.filename
  });
});

// Загрузка изображений
router.post('/image', uploadImage.single('image'), (req, res) => {
  if (!req.file) return res.status(400).json({ message: 'Файл не загружен' });
  
  res.json({
    message: 'Изображение успешно загружено',
    filePath: `/uploads/images/${req.file.filename}`,
    fullUrl: `http://localhost:5000/uploads/images/${req.file.filename}`,
    filename: req.file.filename
  });
});

// Загрузка презентации
router.post('/presentation', requireAuth, uploadPresentation.single('presentation'), (req, res) => {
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

router.post('/document', requireAuth, uploadDocument.single('document'), (req, res) => {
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