// check-users.js
const mongoose = require('mongoose');
const User = require('./models/User'); // Путь к вашей модели User

async function checkUsers() {
  try {
    // Подключение к базе данных
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Подключение к базе данных установлено');

    // Находим все документы User
    const users = await User.find({});
    console.log(`\nНайдено ${users.length} пользователей:`);
    console.log('========================================');

    users.forEach((user, index) => {
      console.log(`\n${index + 1}. Пользователь:`);
      console.log(`   ID: ${user._id}`);
      console.log(`   Имя: ${user.name}`);
      console.log(`   Email: ${user.email}`);
      console.log(`   Пароль (хеш): ${user.password}`);
      console.log(`   Дата создания: ${user.createdAt || 'Не указана'}`);
      console.log(`   Дата обновления: ${user.updatedAt || 'Не указана'}`);
    });

    // Дополнительная статистика
    console.log('\n========================================');
    console.log('СТАТИСТИКА:');
    console.log(`Общее количество пользователей: ${users.length}`);

    // Проверяем наличие дубликатов email
    const emailCounts = {};
    users.forEach(user => {
      emailCounts[user.email] = (emailCounts[user.email] || 0) + 1;
    });

    const duplicates = Object.entries(emailCounts).filter(([email, count]) => count > 1);
    if (duplicates.length > 0) {
      console.log('\n⚠️  Обнаружены дубликаты email:');
      duplicates.forEach(([email, count]) => {
        console.log(`   ${email}: ${count} раз(а)`);
      });
    } else {
      console.log('\n✅ Дубликатов email не обнаружено');
    }

    // Проверяем обязательные поля
    const usersWithMissingFields = users.filter(user => 
      !user.name || !user.email || !user.password
    );
    
    if (usersWithMissingFields.length > 0) {
      console.log('\n⚠️  Пользователи с отсутствующими обязательными полями:');
      usersWithMissingFields.forEach(user => {
        console.log(`   ID: ${user._id}`);
        if (!user.name) console.log('     - Отсутствует имя');
        if (!user.email) console.log('     - Отсутствует email');
        if (!user.password) console.log('     - Отсутствует пароль');
      });
    } else {
      console.log('\n✅ Все пользователи имеют все обязательные поля');
    }

  } catch (error) {
    console.error('Ошибка при проверке пользователей:', error);
  } finally {
    await mongoose.connection.close();
    console.log('\nПодключение к базе данных закрыто');
    process.exit(0);
  }
}

checkUsers();