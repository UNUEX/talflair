const mongoose = require('mongoose');
const Team = require('../models/Team');
const TeamApplication = require('../models/TeamApplication');

// Используем ваш URI из .env
const MONGODB_URI = process.env.MONGO_URI;

async function fixTeams() {
  try {
    console.log('=== НАЧИНАЕМ ФИКС КОМАНД ===');
    console.log('Подключаемся к MongoDB Atlas...');
    
    // Подключаемся к MongoDB Atlas
    await mongoose.connect(MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
      serverSelectionTimeoutMS: 5000
    });
    
    console.log('✅ Успешное подключение к MongoDB Atlas');
    console.log(`База данных: ${mongoose.connection.db.databaseName}`);
    
    // Проверяем модели
    console.log('\n=== ПРОВЕРКА МОДЕЛЕЙ ===');
    
    // Получаем все команды
    const teams = await Team.find({});
    console.log(`Найдено команд: ${teams.length}`);
    
    // Получаем все заявки
    const allApplications = await TeamApplication.find({});
    console.log(`Найдено заявок: ${allApplications.length}`);
    
    // Покажем статистику по статусам заявок
    const pendingApps = allApplications.filter(app => app.status === 'pending');
    const acceptedApps = allApplications.filter(app => app.status === 'accepted');
    const rejectedApps = allApplications.filter(app => app.status === 'rejected');
    
    console.log(`Заявок на рассмотрении: ${pendingApps.length}`);
    console.log(`Принятых заявок: ${acceptedApps.length}`);
    console.log(`Отклоненных заявок: ${rejectedApps.length}`);
    
    let totalUpdated = 0;
    let totalMembersAdded = 0;
    
    for (const team of teams) {
      console.log(`\n--- Обрабатываем команду: "${team.name}" (${team._id}) ---`);
      console.log(`Создатель: ${team.creatorName || 'Не указан'} (${team.creatorId})`);
      
      // 1. Находим все принятые заявки для этой команды
      const acceptedApplications = await TeamApplication.find({
        teamId: team._id,
        status: 'accepted'
      });
      
      console.log(`Принятых заявок для этой команды: ${acceptedApplications.length}`);
      
      // 2. Создаем массив участников
      const members = [];
      let creatorAdded = false;
      
      // Добавляем создателя
      if (team.creatorId) {
        members.push({
          userId: team.creatorId,
          userName: team.creatorName || 'Создатель команды',
          role: 'Основатель / Team Lead',
          joinedAt: team.createdAt,
          isCreator: true
        });
        creatorAdded = true;
        console.log(`Добавлен создатель: ${team.creatorName || 'Создатель'}`);
      }
      
      // Добавляем принятых пользователей
      for (const app of acceptedApplications) {
        // Пропускаем если это создатель
        if (app.userId.toString() === team.creatorId.toString()) {
          console.log(`Пропускаем - это создатель: ${app.userName}`);
          continue;
        }
        
        // Проверяем, не добавлен ли уже этот пользователь
        const isAlreadyAdded = members.some(member => 
          member.userId.toString() === app.userId.toString()
        );
        
        if (isAlreadyAdded) {
          console.log(`Пропускаем - уже добавлен: ${app.userName}`);
          continue;
        }
        
        // Определяем роль из сообщения
        let role = 'Участник';
        if (app.reviewMessage) {
          // Пробуем найти роль в сообщении
          if (app.reviewMessage.includes('роль:')) {
            const roleMatch = app.reviewMessage.match(/роль:\s*([^\n]+)/i);
            if (roleMatch) {
              role = roleMatch[1].trim();
            }
          } else if (app.reviewMessage.includes('роль')) {
            const roleMatch = app.reviewMessage.match(/роль\s*([^\n]+)/i);
            if (roleMatch) {
              role = roleMatch[1].trim();
            }
          }
        }
        
        members.push({
          userId: app.userId,
          userName: app.userName,
          role: role,
          joinedAt: app.reviewedAt || app.appliedAt || team.createdAt,
          isCreator: false
        });
        
        totalMembersAdded++;
        console.log(`Добавлен участник: ${app.userName} (${role})`);
      }
      
      // 3. Обновляем команду
      team.members = members;
      team.membersCount = members.length;
      
      // Сохраняем изменения
      await team.save();
      
      totalUpdated++;
      console.log(`✅ Обновлена команда "${team.name}": ${members.length} участников`);
    }
    
    console.log(`\n=== ФИКС ЗАВЕРШЕН ===`);
    console.log(`Всего обновлено команд: ${totalUpdated}`);
    console.log(`Всего добавлено участников: ${totalMembersAdded}`);
    
    // Закрываем соединение
    await mongoose.disconnect();
    console.log('\n✅ Отключение от MongoDB Atlas');
    console.log('✅ Скрипт выполнен успешно!');
    
  } catch (error) {
    console.error('❌ КРИТИЧЕСКАЯ ОШИБКА:', error);
    console.error('Stack trace:', error.stack);
    
    try {
      await mongoose.disconnect();
    } catch (disconnectError) {
      console.error('Ошибка при отключении:', disconnectError);
    }
    
    process.exit(1);
  }
}

// Проверяем, запущен ли скрипт напрямую
if (require.main === module) {
  console.log('🚀 Запуск скрипта фикса команд...');
  console.log('Используем MongoDB Atlas');
  fixTeams().then(() => {
    console.log('🎉 Скрипт завершен успешно');
    process.exit(0);
  }).catch(error => {
    console.error('💥 Ошибка при запуске:', error);
    process.exit(1);
  });
}

module.exports = fixTeams;