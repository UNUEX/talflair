const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const cookieParser = require('cookie-parser');

// ЗАГРУЗКА ПЕРЕМЕННЫХ ОКРУЖЕНИЯ ПЕРВОЙ СТРОКОЙ
dotenv.config(); // <-- ОЧЕНЬ ВАЖНО: ДО ВСЕХ ОСТАЛЬНЫХ ИМПОРТОВ!

const connectDB = require('./config/db');
const statsRouter = require('./routes/stats');
const applicationsRoutes = require('./routes/application');
const authRoutes = require('./routes/auth');
const vacanciesRoutes = require('./routes/vacancies');
const scienceRoutes = require('./routes/science');
const questionsRoutes = require('./routes/questions');
const blogsRoutes = require('./routes/blogs');
const discussionsRoutes = require('./routes/discussions');
const newsRoutes = require('./routes/news');
const resourcesRoutes = require('./routes/resources');
const coursesRoutes = require('./routes/courses');
const path = require('path');
const postRoutes = require('./routes/posts');
const bodyParser = require('body-parser');
const startupsRoutes = require('./routes/startups');
const projectRoutes = require('./routes/projectRoutes');
const teamsRoutes = require('./routes/teams');
const communitiesRoutes = require('./routes/communities');
const eventsRoutes = require('./routes/events');
const aiAgentRoutes = require('./routes/ai-agent');

// Импорт моделей (добавьте ваши модели в соответствии с вашей структурой)
const Question = require('./models/Question');
const Blog = require('./models/Blog');
const Discussion = require('./models/Discussion');
const News = require('./models/News');
const Resource = require('./models/Resource');

const app = express();

// Подключение к БД
connectDB();

// Middlewares
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
  next();
});

// Увеличиваем лимиты - УБРАТЬ ДУБЛИРОВАНИЕ!
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ limit: '50mb', extended: true }));
app.use(bodyParser.json({ limit: '50mb' }));
app.use(bodyParser.urlencoded({ limit: '50mb', extended: true }));
app.use(cookieParser());
app.use(cors({
  origin: 'http://localhost:3000',
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With', 'Accept']
}));

// УДАЛИТЬ ЭТО ДУБЛИРОВАНИЕ:
// app.use(bodyParser.json({ limit: '5mb' }));
// app.use(bodyParser.urlencoded({ limit: '5mb', extended: true }));

// Маршруты
app.use('/api/stats', statsRouter);
app.use('/api/applications', applicationsRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/vacancies', vacanciesRoutes);
app.use('/api/science', scienceRoutes);
app.use('/api/questions', questionsRoutes);
app.use('/api/blogs', blogsRoutes);
app.use('/api/discussions', discussionsRoutes);
app.use('/api/news', newsRoutes);
app.use('/api/resources', resourcesRoutes);
app.use('/api/courses', coursesRoutes);
app.use('/api/projects', projectRoutes);
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));
app.use('/api/teams', teamsRoutes);
app.use("/uploads/videos", express.static(path.join(__dirname, "uploads/videos")));
app.use("/uploads/images", express.static(path.join(__dirname, "uploads/images")));
app.use('/uploads/presentations', express.static(path.join(__dirname, 'uploads/presentations')));
app.use('/api/communities', communitiesRoutes);
app.use("/api/upload", require("./routes/upload"));
app.use('/api/posts', postRoutes);
app.use('/api/startups', startupsRoutes);
app.use('/api/events', eventsRoutes);
app.use('/api/ai', aiAgentRoutes);

// Универсальный роут для получения постов по ID
app.get('/api/:type/:id', async (req, res) => {
  try {
    const { type, id } = req.params;
    const models = {
      'questions': Question,
      'blogs': Blog,
      'discussions': Discussion,
      'news': News,
      'resources': Resource
    };

    if (!models[type]) {
      return res.status(404).json({ message: 'Тип не найден' });
    }

    const item = await models[type].findById(id);
    if (!item) {
      return res.status(404).json({ message: 'Пост не найден' });
    }

    res.json(item);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Проверка работоспособности сервера
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'ok', 
    timestamp: new Date().toISOString(),
    agentType: process.env.AGENT_TYPE || 'mock',
    hasApiKey: !!process.env.OPENROUTER_API_KEY // <-- Добавлено для проверки
  });
});

// Глобальный обработчик ошибок
app.use((err, req, res, next) => {
  console.error('Server error:', err.stack);
  res.status(500).json({ 
    message: 'Внутренняя ошибка сервера',
    error: process.env.NODE_ENV === 'development' ? err.message : undefined
  });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Сервер запущен на порту ${PORT}`);
  console.log(`🤖 Режим агента: ${process.env.AGENT_TYPE || 'auto'}`);
  console.log(`🔑 API ключ: ${process.env.OPENROUTER_API_KEY ? 'есть' : 'нет'}`);
});