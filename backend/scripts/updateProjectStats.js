// scripts/updateProjectStats.js
const mongoose = require('mongoose');
const path = require('path');

// Загружаем .env файл из корня проекта
require('dotenv').config({ path: path.join(__dirname, '../.env') });

// Укажите правильные пути к вашим моделям
const ProjectOpportunity = require('../models/ProjectOpportunity');
const User = require('../models/User');
const LegalEntity = require('../models/LegalEntity');

async function updateAllProjectsStats() {
  try {
    console.log('Starting stats update...');
    
    // Используем MONGO_URI вместо MONGODB_URI
    const mongoUri = process.env.MONGO_URI || process.env.MONGODB_URI;
    
    if (!mongoUri) {
      console.error('❌ MONGO_URI/MONGODB_URI is not defined in .env file');
      
      // Попробуем стандартный локальный URI
      const defaultUri = 'mongodb://127.0.0.1:27017/platform';
      console.log(`Trying default: ${defaultUri}`);
      await mongoose.connect(defaultUri);
    } else {
      console.log('Connecting to MongoDB with URI:', mongoUri.replace(/:([^:@]+)@/, ':****@')); // Скрываем пароль
      await mongoose.connect(mongoUri, {
        useNewUrlParser: true,
        useUnifiedTopology: true
      });
    }
    
    console.log('✅ Connected to MongoDB');

    // Находим все проекты
    const projects = await ProjectOpportunity.find({});
    console.log(`📊 Found ${projects.length} projects`);

    let updatedCount = 0;
    let errorCount = 0;
    
    for (const [index, project] of projects.entries()) {
      try {
        console.log(`\nProcessing project ${index + 1}/${projects.length}: ${project.title}`);
        
        if (project.ownerId && project.ownerType) {
          const userType = project.ownerType === 'User' ? 'user' : 'legal';
          const Model = userType === 'user' ? User : LegalEntity;
          
          console.log(`Owner ID: ${project.ownerId}, Type: ${project.ownerType}`);
          
          const user = await Model.findById(project.ownerId);
          if (user) {
            console.log(`Found user: ${user.name || user.companyName}`);
            
            // Рассчитываем статистику
            const totalProjects = await ProjectOpportunity.countDocuments({
              $or: [
                { 'postedBy.id': project.ownerId, 'postedBy.type': userType },
                { ownerId: project.ownerId, ownerType: project.ownerType }
              ]
            });

            const completedProjects = await ProjectOpportunity.countDocuments({
              $or: [
                { 'postedBy.id': project.ownerId, 'postedBy.type': userType, status: 'completed' },
                { ownerId: project.ownerId, ownerType: project.ownerType, status: 'completed' }
              ]
            });

            console.log(`Stats: ${totalProjects} total projects, ${completedProjects} completed`);

            // Обновляем проект
            await ProjectOpportunity.findByIdAndUpdate(project._id, {
              $set: {
                'postedBy.totalProjects': totalProjects,
                'postedBy.completedProjects': completedProjects,
                'postedBy.rating': user.rating || 0,
                'postedBy.name': user.name || user.companyName,
                'postedBy.avatar': user.avatar || ''
              }
            });

            // Обновляем пользователя
            await Model.findByIdAndUpdate(project.ownerId, {
              totalProjects,
              completedProjects
            });

            updatedCount++;
            console.log(`✅ Updated project ${project._id}`);
          } else {
            console.log(`⚠️  User not found for project ${project._id}`);
            errorCount++;
          }
        } else {
          console.log(`⚠️  Project ${project._id} has no ownerId or ownerType`);
          errorCount++;
        }
      } catch (error) {
        errorCount++;
        console.error(`❌ Error updating project ${project._id}:`, error.message);
      }
    }

    console.log(`\n📈 Final Results:`);
    console.log(`✅ Successfully updated ${updatedCount} projects`);
    console.log(`❌ Errors/Skipped: ${errorCount}`);
    console.log(`📊 Total projects processed: ${projects.length}`);
    
    // Закрываем соединение
    await mongoose.disconnect();
    console.log('🔌 Disconnected from MongoDB');
    
    process.exit(0);
  } catch (error) {
    console.error('💥 Fatal Error:', error.message);
    process.exit(1);
  }
}

// Запускаем функцию
updateAllProjectsStats();