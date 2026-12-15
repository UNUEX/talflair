const express = require('express');
const router = express.Router();
const path = require('path');

// Правильный путь к модулю агента
const { getAgent } = require(path.join(__dirname, '../ai-agent'));

// Глобальный агент
const agent = getAgent(process.env.AGENT_TYPE || 'mock');

// Главный эндпоинт для навигатора
router.post('/navigator', async (req, res) => {
  try {
    const { message, userId, action = 'chat' } = req.body;
    
    if (!userId) {
      return res.status(400).json({ 
        success: false, 
        error: 'userId обязателен' 
      });
    }

    if (action === 'reset') {
      await agent.resetConversation(userId);
      return res.json({ 
        success: true, 
        message: 'Диалог сброшен' 
      });
    }

    if (!message || typeof message !== 'string') {
      return res.status(400).json({ 
        success: false, 
        error: 'message обязателен' 
      });
    }
    
    const response = await agent.processMessage(userId, message);
    res.json(response);
  } catch (error) {
    console.error('Agent error:', error);
    res.status(500).json({ 
      success: false, 
      error: error.message 
    });
  }
});

// Получить состояние пользователя
router.get('/navigator', async (req, res) => {
  try {
    const { userId } = req.query;
    
    if (!userId) {
      return res.status(400).json({ 
        success: false, 
        error: 'userId обязателен' 
      });
    }
    
    const state = await agent.getState(userId);
    res.json({ 
      success: true, 
      ...state 
    });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      error: error.message 
    });
  }
});

// Сброс диалога (отдельный эндпоинт)
router.post('/navigator/reset', async (req, res) => {
  try {
    const { userId } = req.body;
    
    if (!userId) {
      return res.status(400).json({ 
        success: false, 
        error: 'userId обязателен' 
      });
    }
    
    await agent.resetConversation(userId);
    res.json({ 
      success: true,
      message: 'Диалог успешно сброшен' 
    });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      error: error.message 
    });
  }
});

// Получить план пользователя
router.get('/navigator/plan/:userId', async (req, res) => {
  try {
    const state = await agent.getState(req.params.userId);
    
    // В mock-версии генерируем план на лету
    const mockPlan = {
      title: "Путь к новой профессии",
      description: "Персонализированный план обучения",
      steps: [
        { 
          title: "Самоанализ", 
          description: "Определение интересов и навыков",
          completed: true,
          duration: "1 неделя"
        },
        { 
          title: "Выбор направления", 
          description: "Подбор подходящей профессии",
          completed: state.stage !== 'onboarding',
          duration: "1 неделя"
        },
        { 
          title: "Базовые курсы", 
          description: "Изучение основ выбранной специальности",
          completed: false,
          duration: "1-2 месяца"
        },
        { 
          title: "Практика", 
          description: "Выполнение реальных проектов",
          completed: false,
          duration: "2-3 месяца"
        },
        { 
          title: "Портфолио", 
          description: "Создание работ для демонстрации навыков",
          completed: false,
          duration: "1 месяц"
        }
      ],
      progress: state.progress || 0,
      estimatedTime: "4-7 месяцев",
      resources: [
        {
          type: "free",
          title: "Бесплатные курсы",
          url: "https://stepik.org/catalog",
          description: "Курсы по программированию, дизайну и анализу данных"
        },
        {
          type: "community",
          title: "Сообщества",
          url: "https://t.me/freelancers_community",
          description: "Telegram-чаты по профессиям"
        }
      ]
    };
    
    res.json({ 
      success: true, 
      plan: mockPlan 
    });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      error: error.message 
    });
  }
});

// Проверка работоспособности агента
router.get('/health', (req, res) => {
  res.json({ 
    success: true, 
    status: 'Agent is running',
    type: process.env.AGENT_TYPE || 'mock',
    timestamp: new Date().toISOString()
  });
});

module.exports = router;