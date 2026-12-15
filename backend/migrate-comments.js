// migrate-comments.js
const mongoose = require('mongoose');
const Blog = require('./models/Blog');
const Discussion = require('./models/Discussion');
const News = require('./models/News');
const Question = require('./models/Question');
const Resource = require('./models/Resource');

async function migrateComments() {
  try {
    // Подключение к базе данных
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Подключение к базе данных установлено');

    // Миграция для каждой модели
    const models = [
      { name: 'Blog', model: Blog },
      { name: 'Discussion', model: Discussion },
      { name: 'News', model: News },
      { name: 'Question', model: Question },
      { name: 'Resource', model: Resource },
    ];

    for (const { name, model } of models) {
      console.log(`\nМиграция ${name}...`);
      
      // Находим все документы, где comments не является массивом
      const allDocs = await model.find({});
      const docsToMigrate = allDocs.filter(doc => 
        !Array.isArray(doc.comments) || 
        typeof doc.commentsCount !== 'number'
      );

      console.log(`Найдено ${docsToMigrate.length} документов ${name} для миграции`);

      for (const doc of docsToMigrate) {
        console.log(`Обработка документа ${name} с ID: ${doc._id}`);
        console.log(`Текущие значения: comments=${doc.comments}, commentsCount=${doc.commentsCount}`);
        
        // Если comments - число, преобразуем его в commentsCount
        if (typeof doc.comments === 'number') {
          doc.commentsCount = doc.comments;
          doc.comments = [];
          console.log(`Преобразовано число в commentsCount: ${doc.commentsCount}`);
        }
        
        // Если comments не массив, устанавливаем как пустой массив
        if (!Array.isArray(doc.comments)) {
          doc.comments = [];
          console.log('Установлен пустой массив comments');
        }
        
        // Убеждаемся, что commentsCount установлено правильно
        if (doc.commentsCount === undefined || typeof doc.commentsCount !== 'number') {
          doc.commentsCount = doc.comments.length;
          console.log(`Установлен commentsCount: ${doc.commentsCount}`);
        }
        
        await doc.save();
        console.log(`Документ ${name} с ID: ${doc._id} обновлен`);
        console.log(`Новые значения: comments=[], commentsCount=${doc.commentsCount}`);
      }
    }

    console.log('\nМиграция завершена успешно!');
    process.exit(0);
  } catch (error) {
    console.error('Ошибка миграции:', error);
    process.exit(1);
  }
}

migrateComments();