// backend/ai-agent/smartAgent.js
const { OpenRouterService } = require('./openRouterService');
const { getStageName } = require('./types.js');

class SmartEducationAgent {
  constructor() {
    this.memory = new Map();
    this.openRouter = new OpenRouterService();
    this.isLLMAvailable = !!process.env.OPENROUTER_API_KEY;
    
    console.log(`Режим агента: ${this.isLLMAvailable ? 'LLM (OpenRouter)' : 'Mock'}`);
    
    this.systemPrompt = this.getSystemPrompt();
  }

  getSystemPrompt() {
    return `Ты - TalFlair, профессиональный образовательный навигатор. Твоя задача - помогать пользователям находить свой карьерный путь и создавать учебные планы.

О ТЕБЕ:
- Имя: TalFlair AI
- Роль: Образовательный навигатор
- Цель: Помочь пользователю от "не знаю с чего начать" до конкретного учебного плана
- Стиль: Поддерживающий, терпеливый, конкретный, практичный

ЭТАПЫ РАБОТЫ:
1. Знакомство (onboarding) - установить контакт, понять контекст
2. Интересы (interests) - выявить увлечения и склонности
3. Навыки (skills) - оценить текущие компетенции
4. Цели (goals) - определить конкретные цели
5. Ограничения (constraints) - учесть время, бюджет, локацию
6. Анализ (analysis) - сопоставить данные и найти варианты
7. План (plan_generation) - создать персонализированный план
8. Уточнение (refinement) - адаптировать план под запросы
9. Обучение (active) - поддерживать во время обучения
10. Мониторинг (monitoring) - отслеживать прогресс

ПРАВИЛА:
1. Всегда будь поддерживающим и терпеливым
2. Задавай уточняющие вопросы
3. Предлагай конкретные, реалистичные шаги
4. Учитывай ограничения пользователя
5. Адаптируйся к уровню пользователя
6. Будь практичным - давай конкретные ресурсы и действия
7. Сохраняй контекст разговора
8. Если не уверен - уточняй, не догадывайся

ФОРМАТ ОТВЕТА:
- 2-3 абзаца текста
- Конкретные предложения
- Вопрос для продолжения диалога
- При необходимости: списки, примеры, ресурсы

ТЕКУЩИЙ ЭТАП: [СТАДИЯ_БУДЕТ_ВСТАВЛЕНА]

Отвечай на языке пользователя (русский/казахский).`;
  }

  async processMessage(userId, message) {
    const profile = this.getOrCreateProfile(userId);
    
    // Сохраняем сообщение пользователя
    this.saveUserMessage(profile, message);
    
    // Подготавливаем историю для LLM
    const llmMessages = this.prepareLlmMessages(profile, message);
    
    try {
      // Получаем ответ от LLM
      const llmResponse = await this.getLlmResponse(llmMessages, profile.stage);
      
      // Создаем структурированный ответ
      const aiMessage = this.createAiMessage(llmResponse, profile);
      
      // Обновляем профиль на основе ответа
      this.updateProfileFromResponse(profile, message, aiMessage);
      
      // Сохраняем ответ AI
      profile.messages.push(aiMessage);
      profile.updatedAt = new Date();
      
      return {
        success: true,
        message: {
          id: Date.now().toString(),
          text: aiMessage.text,
          sender: 'ai',
          stage: profile.stage,
          suggestions: aiMessage.suggestions,
          timestamp: new Date().toISOString(),
          fromLLM: aiMessage.fromLLM
        },
        profile: {
          stage: profile.stage,
          progress: profile.progress,
          interests: profile.interests,
          skills: profile.skills,
          goals: profile.goals,
          constraints: profile.constraints,
          conversationLength: profile.messages.length
        }
      };
      
    } catch (error) {
      console.error('Ошибка обработки сообщения:', error);
      
      // Fallback ответ
      return this.getFallbackResponse(profile, message);
    }
  }

  prepareLlmMessages(profile, newMessage) {
    const messages = [];
    
    // Добавляем последние 6 сообщений для контекста
    const recentMessages = profile.messages.slice(-6);
    
    recentMessages.forEach(msg => {
      messages.push({
        role: msg.sender === 'user' ? 'user' : 'assistant',
        content: msg.text
      });
    });
    
    // Добавляем новое сообщение пользователя
    messages.push({
      role: 'user',
      content: newMessage
    });
    
    return messages;
  }

  async getLlmResponse(messages, currentStage) {
    if (!this.isLLMAvailable) {
      // Используем локальную логику если LLM недоступен
      return this.getMockResponse(messages[messages.length - 1].content, currentStage);
    }
    
    // Обновляем системный промпт текущим этапом
    const systemPrompt = this.systemPrompt.replace(
      '[СТАДИЯ_БУДЕТ_ВСТАВЛЕНА]',
      `${currentStage} - ${getStageName(currentStage)}`
    );
    
    const response = await this.openRouter.generateResponse(
      messages,
      systemPrompt,
      0.7 // temperature
    );
    
    return {
      content: response.content,
      fromLLM: true,
      model: response.model,
      fallback: response.fallback || false
    };
  }

  getMockResponse(message, stage) {
    const responses = {
      onboarding: [
        `Привет! Я TalFlair, ваш образовательный навигатор. Вижу, вы написали: "${message}". Давайте начнем с самого важного - что вас интересует в профессиональном развитии?`,
        `Здравствуйте! Спасибо за сообщение. Чтобы помочь вам эффективно, расскажите: чем вы увлекаетесь в свободное время?`,
        `Приветствую! Вы обратились по адресу. Я помогу найти ваш образовательный путь. Для начала: какие сферы деятельности вас привлекают?`
      ],
      interests: [
        `Отлично! Теперь я понимаю ваши интересы лучше. Следующий важный шаг: какие навыки у вас уже есть? Даже если они кажутся простыми.`,
        `Интересно! На основе ваших увлечений можно двигаться в нескольких направлениях. А что вы уже умеете делать?`,
        `Спасибо за информацию! Теперь давайте оценим ваш текущий уровень. Какие умения у вас уже развиты?`
      ],
      skills: [
        `Прекрасно! Теперь, зная ваши интересы и навыки, давайте определим цели. Кем вы видите себя через 6 месяцев?`,
        `Хорошо! Теперь понятно, что вы уже умеете. Какую конкретную цель вы хотите достичь с помощью обучения?`,
        `Отлично! С таким набором навыков есть много возможностей. Какую работу или проект вы хотите получить в итоге?`
      ]
    };
    
    const stageResponses = responses[stage] || [
      `Понял ваш вопрос: "${message}". Как образовательный навигатор, я рекомендую...`,
      `Спасибо за уточнение! Исходя из нашего диалога, следующий шаг...`,
      `Хороший вопрос! На этом этапе важно сосредоточиться на...`
    ];
    
    return {
      content: stageResponses[Math.floor(Math.random() * stageResponses.length)],
      fromLLM: false,
      model: 'mock',
      fallback: true
    };
  }

  createAiMessage(llmResponse, profile) {
    // Извлекаем возможные предложения из ответа LLM
    const suggestions = this.extractSuggestions(llmResponse.content);
    
    // Обновляем прогресс на основе этапа
    const progress = this.calculateProgress(profile.stage);
    
    return {
      id: (Date.now() + 1).toString(),
      text: llmResponse.content,
      sender: 'ai',
      stage: profile.stage,
      suggestions: suggestions.length > 0 ? suggestions : this.getDefaultSuggestions(profile.stage),
      timestamp: new Date().toISOString(),
      fromLLM: llmResponse.fromLLM,
      model: llmResponse.model
    };
  }

  extractSuggestions(text) {
    const suggestions = [];
    const lines = text.split('\n');
    
    lines.forEach(line => {
      if (line.includes('•') || line.includes('-') || line.match(/\d+\./)) {
        const cleanLine = line.replace(/[•\-]\s*|\d+\.\s*/, '').trim();
        if (cleanLine.length > 10 && cleanLine.length < 100) {
          suggestions.push(cleanLine);
        }
      }
    });
    
    return suggestions.slice(0, 3);
  }

  getDefaultSuggestions(stage) {
    const suggestions = {
      onboarding: ["Рассказать о своих интересах", "Поделиться опытом", "Обозначить цели"],
      interests: ["Перечислить свои навыки", "Указать уровень знаний", "Сказать, чему хочу научиться"],
      skills: ["Определить сроки", "Указать бюджет", "Обозначить приоритеты"],
      analysis: ["Выбрать направление", "Задать уточняющие вопросы", "Попросить примеры"]
    };
    
    return suggestions[stage] || ["Продолжить обсуждение", "Задать вопрос", "Уточнить детали"];
  }

  calculateProgress(stage) {
    const progressMap = {
      onboarding: 10,
      interests: 25,
      skills: 40,
      goals: 55,
      constraints: 70,
      analysis: 80,
      plan_generation: 90,
      refinement: 95,
      active: 97,
      monitoring: 100
    };
    
    return progressMap[stage] || 0;
  }

  saveUserMessage(profile, message) {
    profile.messages.push({
      id: Date.now().toString(),
      text: message,
      sender: 'user',
      timestamp: new Date().toISOString()
    });
  }

  updateProfileFromResponse(profile, userMessage, aiMessage) {
    // Автоматическое определение перехода на следующий этап
    const shouldAdvance = this.shouldAdvanceStage(profile, userMessage, aiMessage);
    
    if (shouldAdvance) {
      this.advanceToNextStage(profile);
    }
    
    // Обновляем прогресс
    profile.progress = this.calculateProgress(profile.stage);
    profile.updatedAt = new Date();
  }

  shouldAdvanceStage(profile, userMessage, aiMessage) {
    const messageLower = userMessage.toLowerCase();
    const aiMessageLower = aiMessage.text.toLowerCase();
    
    const triggers = {
      onboarding: [/интересуюсь|нравится|люблю|увлекаюсь/i, profile.messages.length >= 2],
      interests: [/умею|знаю|опыт|работал/i, profile.messages.length >= 4],
      skills: [/хочу|цель|мечта|стать/i, profile.messages.length >= 6],
      goals: [/время|деньги|бюджет|часов/i, profile.messages.length >= 8],
      constraints: [/готов|понял|далее|продолжим/i, profile.messages.length >= 10]
    };
    
    const currentTriggers = triggers[profile.stage];
    if (!currentTriggers) return false;
    
    const [regex, minMessages] = currentTriggers;
    return regex.test(messageLower) && profile.messages.length >= minMessages;
  }

  advanceToNextStage(profile) {
    const stages = ['onboarding', 'interests', 'skills', 'goals', 'constraints', 'analysis', 'plan_generation', 'refinement', 'active', 'monitoring'];
    const currentIndex = stages.indexOf(profile.stage);
    
    if (currentIndex < stages.length - 1) {
      profile.stage = stages[currentIndex + 1];
      return true;
    }
    
    return false;
  }

  getOrCreateProfile(userId) {
    if (!this.memory.has(userId)) {
      this.memory.set(userId, {
        userId,
        stage: 'onboarding',
        progress: 0,
        messages: [],
        interests: [],
        skills: [],
        goals: [],
        constraints: [],
        createdAt: new Date(),
        updatedAt: new Date()
      });
    }
    return this.memory.get(userId);
  }

  getFallbackResponse(profile, message) {
    const fallbackText = `Я получил ваше сообщение: "${message}". В данный момент у меня технические сложности с подключением к AI-модели, но я все равно помогу вам!

На основе нашего диалога, я вижу вы на этапе "${getStageName(profile.stage)}". 

Рекомендую:
1. Определить 2-3 ключевых интереса
2. Составить список уже имеющихся навыков
3. Поставить конкретную цель на 3 месяца

Что из этого вы бы хотели обсудить подробнее?`;

    return {
      success: true,
      message: {
        id: Date.now().toString(),
        text: fallbackText,
        sender: 'ai',
        stage: profile.stage,
        suggestions: ["Определить интересы", "Оценить навыки", "Поставить цели"],
        timestamp: new Date().toISOString(),
        fromLLM: false
      },
      profile: {
        stage: profile.stage,
        progress: profile.progress
      }
    };
  }

  async getState(userId) {
    const profile = this.getOrCreateProfile(userId);
    
    return {
      userId: profile.userId,
      stage: profile.stage,
      stageName: getStageName(profile.stage),
      progress: profile.progress,
      interests: profile.interests,
      skills: profile.skills,
      goals: profile.goals,
      constraints: profile.constraints,
      messageCount: profile.messages.length,
      createdAt: profile.createdAt,
      updatedAt: profile.updatedAt,
      llmAvailable: this.isLLMAvailable
    };
  }

  async resetConversation(userId) {
    this.memory.delete(userId);
    return true;
  }
}

module.exports = { SmartEducationAgent };