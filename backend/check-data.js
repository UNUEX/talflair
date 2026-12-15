// check-data.js
const mongoose = require('mongoose');
const LegalEntity = require('./models/LegalEntity');

async function checkData() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Подключение к базе данных установлено');

    const Blog = require('./models/Blog');
    
    // Находим все документы Blog
    const blogs = await Blog.find({});
    console.log(`Найдено ${blogs.length} документов в Blog:`);
    
    blogs.forEach(blog => {
      console.log(`ID: ${blog._id}`);
      console.log(`Title: ${blog.title}`);
      console.log(`Comments type: ${typeof blog.comments}`);
      console.log(`Comments value: ${blog.comments}`);
      console.log(`CommentsCount: ${blog.commentsCount}`);
      console.log('---');
    });
    
    process.exit(0);
  } catch (error) {
    console.error('Ошибка:', error);
    process.exit(1);
  }
}

checkData();