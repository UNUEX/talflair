// backend/ai-agent/mockAgent.js
const { getStageName } = require('./types.js');

class MockEducationAgent {
  constructor() {
    this.memory = new Map();
    this.stagePrompts = this.getStagePrompts();
    this.professions = [
      "Frontend-разработчик",
      "Data Analyst",
      "UX/UI дизайнер",
      "Digital-маркетолог",
      "Менеджер проектов",
      "Контент-мейкер",
      "Специалист по кибербезопасности",
      "Аналитик данных",
      "Графический дизайнер",
      "SMM-специалист"
    ];
  }

  getStagePrompts() {
    return {
      onboarding: [
        "Привет! Я ваш образовательный навигатор. Помогу найти ваш профессиональный путь. Расскажите, что вам интересно? Чем увлекаетесь?",
        "Здравствуйте! Давайте начнем с ваших интересов. Что вас привлекает? Технологии, творчество, бизнес, наука?",
        "Приветствую! Чтобы создать персонализированный план, мне нужно узнать вас лучше. Какие у вас хобби или увлечения?"
      ],
      interests: [
        "Отлично! Теперь давайте поговорим о ваших текущих навыках. Что вы уже умеете? Есть ли опыт в каких-то областях?",
        "Интересно! А какие навыки у вас уже есть? Может быть, программирование, дизайн, языки, менеджмент?",
        "Спасибо! Теперь расскажите о своих умениях. Не обязательно профессиональных - бытовые навыки тоже важны!"
      ],
      skills: [
        "Прекрасно! Теперь определим цели. Кем вы видите себя через год? Какую работу хотите?",
        "Отлично! Давайте поставим цели. Чего вы хотите достичь? Новая профессия, повышение, свой бизнес?",
        "Хорошо! Теперь о целях. Что для вас важно в работе: доход, гибкость, интересные задачи?"
      ],
      goals: [
        "Ясно! Теперь учтем ограничения. Сколько времени готовы уделять? Есть ли бюджет на обучение?",
        "Понял! Давайте учтем реалии. Сколько часов в неделю можете учиться? Есть ли финансовые ограничения?",
        "Отлично! Теперь о возможностях. Готовы ли переезжать? Нужна ли удаленная работа?"
      ],
      constraints: [
        "Собираю всю информацию... Анализирую ваши интересы, навыки, цели и ограничения.",
        "Обрабатываю данные... Ищу оптимальные направления для вашего развития.",
        "Анализирую... Подбираю подходящие варианты на основе вашего профиля."
      ],
      analysis: [
        "На основе анализа предлагаю вам следующие варианты: [ПРОФЕССИЯ]. Хотите создать детальный план?",
        "Я нашел несколько подходящих направлений. Самое перспективное: [ПРОФЕССИЯ]. Приступим к плану?",
        "Анализ показал, что вам подходит: [ПРОФЕССИЯ]. Начнем составлять учебный план?"
      ],
      plan_generation: [
        "Создаю ваш учебный план! Первый шаг: [ШАГ 1]. Второй шаг: [ШАГ 2].",
        "Генерирую персонализированный план обучения. Он будет включать курсы, книги и практические задачи.",
        "Составляю план! Он будет состоять из нескольких этапов, каждый с конкретными задачами."
      ],
      refinement: [
        "Хотите что-то изменить в плане? Добавить или убрать этапы?",
        "План готов! Нужны ли корректировки? Могу предложить альтернативы.",
        "Вот ваш план. Давайте его уточним под ваши предпочтения."
      ],
      active: [
        "Отлично! Вы начали обучение. Как продвигается первый этап?",
        "Супер! Вы в процессе. Нужна помощь с материалами или мотивация?",
        "Вы на пути! Расскажите, как идет учеба? Есть ли трудности?"
      ],
      monitoring: [
        "Отслеживаю ваш прогресс... Вы на [X]% завершили план. Так держать!",
        "Мониторю результаты... Вы молодец! Продолжайте в том же духе.",
        "Анализирую прогресс... Вы движетесь в правильном направлении!"
      ]
    };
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

  async processMessage(userId, message) {
    const profile = this.getOrCreateProfile(userId);
    const previousStage = profile.stage;

    // Анализируем сообщение пользователя
    const extractedData = this.extractDataFromMessage(message, profile.stage);
    
    // Обновляем профиль
    this.updateProfile(profile, extractedData);
    
    // Определяем, нужно ли менять этап
    this.updateStage(profile, message);
    
    // Генерируем ответ
    const aiMessage = this.generateResponse(profile, message, previousStage);
    
    // Сохраняем сообщения
    const userMessage = {
      id: Date.now().toString(),
      text: message,
      sender: 'user',
      stage: profile.stage,
      suggestions: [],
      timestamp: new Date().toISOString()
    };
    
    profile.messages.push(userMessage, aiMessage);
    profile.updatedAt = new Date();

    return {
      success: true,
      message: aiMessage,
      profile: {
        stage: profile.stage,
        progress: profile.progress,
        interests: profile.interests,
        skills: profile.skills,
        goals: profile.goals,
        constraints: profile.constraints
      }
    };
  }

  extractDataFromMessage(message, stage) {
    const data = {};
    const msgLower = message.toLowerCase();
    
    if (stage === 'onboarding' || stage === 'interests') {
      const interestsMap = [
        { keywords: ['программирование', 'код', 'разработка', 'айти', 'it', 'компьютер'], value: 'Технологии и IT' },
        { keywords: ['дизайн', 'рисование', 'графика', 'креатив', 'искусство', 'творчество'], value: 'Дизайн и творчество' },
        { keywords: ['анализ', 'данные', 'числа', 'статистика', 'математика', 'логика'], value: 'Аналитика и данные' },
        { keywords: ['маркетинг', 'продажи', 'реклама', 'соцсети', 'социальные', 'таргет'], value: 'Маркетинг и продажи' },
        { keywords: ['управление', 'проекты', 'команда', 'менеджмент', 'организация'], value: 'Управление и бизнес' },
        { keywords: ['наука', 'исследование', 'эксперименты', 'физика', 'химия', 'биология'], value: 'Наука и исследования' },
        { keywords: ['бизнес', 'стартап', 'предпринимательство', 'финансы', 'экономика'], value: 'Предпринимательство' },
        { keywords: ['писательство', 'тексты', 'контент', 'блог', 'журналистика', 'писать'], value: 'Контент и медиа' }
      ];
      
      interestsMap.forEach(item => {
        if (item.keywords.some(keyword => msgLower.includes(keyword))) {
          data.interests = data.interests || [];
          if (!data.interests.includes(item.value)) {
            data.interests.push(item.value);
          }
        }
      });
    }
    
    if (stage === 'skills') {
      const skillsMap = [
        { keywords: ['английский', 'язык', 'перевод', 'english', 'иностранный'], value: 'Английский язык' },
        { keywords: ['excel', 'таблицы', 'офис', 'word', 'powerpoint', 'документы'], value: 'Офисные программы' },
        { keywords: ['коммуникация', 'общение', 'презентация', 'переговоры', 'выступать'], value: 'Коммуникативные навыки' },
        { keywords: ['анализ', 'исследование', 'поиск', 'аналитик', 'мышление'], value: 'Аналитическое мышление' },
        { keywords: ['организация', 'планирование', 'тайм-менеджмент', 'время', 'расписание'], value: 'Организационные способности' },
        { keywords: ['команда', 'лидер', 'руководство', 'коллектив', 'сотрудничество'], value: 'Работа в команде' }
      ];
      
      skillsMap.forEach(item => {
        if (item.keywords.some(keyword => msgLower.includes(keyword))) {
          data.skills = data.skills || [];
          if (!data.skills.includes(item.value)) {
            data.skills.push(item.value);
          }
        }
      });
    }
    
    if (stage === 'goals') {
      if (msgLower.includes('хочу') || msgLower.includes('цель') || msgLower.includes('мечта')) {
        data.goals = data.goals || [];
        if (msgLower.includes('работ')) {
          data.goals.push('Найти интересную работу');
        }
        if (msgLower.includes('деньг') || msgLower.includes('зарплат') || msgLower.includes('доход')) {
          data.goals.push('Увеличить доход');
        }
        if (msgLower.includes('удален') || msgLower.includes('дом') || msgLower.includes('гибк')) {
          data.goals.push('Работать удаленно');
        }
      }
    }
    
    return data;
  }

  updateProfile(profile, data) {
    if (data.interests) {
      profile.interests = [...new Set([...profile.interests, ...data.interests])];
    }
    if (data.skills) {
      profile.skills = [...new Set([...profile.skills, ...data.skills])];
    }
    if (data.goals) {
      profile.goals = [...new Set([...profile.goals, ...data.goals])];
    }
    if (data.constraints) {
      profile.constraints = [...new Set([...profile.constraints, ...data.constraints])];
    }
  }

  updateStage(profile, message) {
    const stages = ['onboarding', 'interests', 'skills', 'goals', 'constraints', 'analysis', 'plan_generation', 'refinement', 'active', 'monitoring'];
    
    const currentIndex = stages.indexOf(profile.stage);
    
    if (currentIndex < stages.length - 1) {
      const transitionRules = {
        onboarding: profile.interests.length >= 1 || message.length > 10,
        interests: profile.skills.length >= 1 || message.toLowerCase().includes('умею') || message.includes('знаю'),
        skills: message.toLowerCase().includes('хочу') || message.includes('цель') || message.includes('мечта'),
        goals: message.toLowerCase().includes('время') || message.includes('бюджет') || message.includes('ограничен'),
        constraints: profile.interests.length >= 1 && profile.skills.length >= 1,
        analysis: message.toLowerCase().includes('давай') || message.includes('план') || message.includes('создай'),
        plan_generation: true,
        refinement: message.toLowerCase().includes('изменить') || message.includes('корректир') || message.includes('друг'),
        active: message.toLowerCase().includes('начал') || message.includes('учусь') || message.includes('делаю'),
        monitoring: message.toLowerCase().includes('прогресс') || message.includes('итог') || message.includes('завершил')
      };
      
      if (transitionRules[profile.stage]) {
        const nextIndex = Math.min(currentIndex + 1, stages.length - 1);
        profile.stage = stages[nextIndex];
        
        // Обновляем прогресс
        const progressMap = {
          onboarding: 10, interests: 20, skills: 30, goals: 40,
          constraints: 50, analysis: 60, plan_generation: 70,
          refinement: 80, active: 90, monitoring: 100
        };
        profile.progress = progressMap[profile.stage];
      }
    }
  }

  generateResponse(profile, userMessage, previousStage) {
    const prompts = this.stagePrompts[profile.stage];
    const randomPrompt = prompts[Math.floor(Math.random() * prompts.length)];
    
    let response = randomPrompt;
    
    // Заменяем плейсхолдеры
    if (response.includes('[ПРОФЕССИЯ]') && profile.interests.length > 0) {
      const randomProfession = this.professions[
        Math.floor(Math.random() * this.professions.length)
      ];
      response = response.replace('[ПРОФЕССИЯ]', randomProfession);
      
      // Если генерируем план, добавляем детали
      if (profile.stage === 'plan_generation' || profile.stage === 'refinement') {
        const plan = this.generatePlan(profile);
        response += `\n\n📋 **Ваш учебный план:**\n**${plan.title}**\n\n`;
        response += `**Этапы:**\n`;
        plan.steps.forEach((step, i) => {
          response += `${i + 1}. ${step.title} (${step.duration})\n`;
        });
      }
    }
    
    // Заменяем прогресс
    if (response.includes('[X]')) {
      response = response.replace('[X]', profile.progress);
    }
    
    // Генерируем предложения для следующего шага
    const suggestions = this.generateSuggestions(profile.stage, userMessage);
    
    return {
      id: (Date.now() + 1).toString(),
      text: response,
      sender: 'ai',
      stage: profile.stage,
      suggestions,
      metadata: {
        extractedInterests: profile.interests,
        extractedSkills: profile.skills,
        extractedGoals: profile.goals,
        nextStage: this.getNextStage(profile.stage),
        confidence: 0.85
      },
      timestamp: new Date().toISOString()
    };
  }

  generateSuggestions(stage, userMessage) {
    const suggestionsMap = {
      onboarding: [
        "Интересуюсь технологиями",
        "Люблю творчество и дизайн",
        "Хочу работать с данными",
        "Мне нравится общаться с людьми"
      ],
      interests: [
        "Умею работать в команде",
        "Знаю английский язык",
        "Имею опыт в продажах",
        "Увлекаюсь аналитикой"
      ],
      skills: [
        "Хочу сменить профессию",
        "Мечтаю о высоком доходе",
        "Важен гибкий график",
        "Хочу работать удаленно"
      ],
      goals: [
        "Могу уделять 10 часов в неделю",
        "Бюджет 20 тысяч рублей",
        "Нужно обучение с нуля",
        "Готов к переезду"
      ],
      constraints: [
        "Какие варианты мне подходят?",
        "Что вы можете предложить?",
        "Покажите возможные направления"
      ],
      analysis: [
        "Да, создайте план!",
        "Покажите детали",
        "Какие будут этапы?"
      ],
      plan_generation: [
        "Добавьте больше практики",
        "Уменьшите сроки",
        "Предложите бесплатные ресурсы"
      ],
      refinement: [
        "Начну с первого этапа",
        "Покажите ресурсы",
        "Как отслеживать прогресс?"
      ],
      active: [
        "Иду по плану, все хорошо",
        "Возникли трудности",
        "Нужна помощь с материалом"
      ],
      monitoring: [
        "Что дальше?",
        "Как улучшить результаты?",
        "Готов к новым вызовам"
      ]
    };
    
    return suggestionsMap[stage] || ["Продолжайте рассказывать", "Что еще важно?", "Расскажите подробнее"];
  }

  getNextStage(currentStage) {
    const stages = ['onboarding', 'interests', 'skills', 'goals', 'constraints', 'analysis', 'plan_generation', 'refinement', 'active', 'monitoring'];
    const currentIndex = stages.indexOf(currentStage);
    return currentIndex < stages.length - 1 ? stages[currentIndex + 1] : currentStage;
  }

  generatePlan(profile) {
    const randomProfession = this.professions[0];
    
    return {
      title: `Путь к профессии "${randomProfession}"`,
      description: `Персонализированный план на основе ваших интересов: ${profile.interests.join(', ')}`,
      steps: [
        { id: 1, title: "Основы профессии", description: "Изучение базовых понятий", duration: "2 недели", completed: false },
        { id: 2, title: "Практические навыки", description: "Выполнение первых проектов", duration: "1 месяц", completed: false },
        { id: 3, title: "Углубленное изучение", description: "Специализированные темы", duration: "2 месяца", completed: false },
        { id: 4, title: "Портфолио", description: "Создание работ для показа", duration: "3 недели", completed: false },
        { id: 5, title: "Поиск работы", description: "Подготовка к собеседованиям", duration: "2 недели", completed: false }
      ],
      estimatedTime: "3-6 месяцев",
      resources: [
        { type: 'free', title: "Бесплатные курсы на Stepik", url: "https://stepik.org", description: "Основы программирования" },
        { type: 'free', title: "YouTube каналы", url: "https://youtube.com", description: "Практические уроки" },
        { type: 'book', title: "Книги по профессии", url: "", description: "Теоретическая база" }
      ],
      milestones: [
        {
          title: "Первый проект",
          description: "Завершение первого реального проекта",
          checkpoints: ["Идея", "Планирование", "Реализация", "Тестирование"]
        }
      ]
    };
  }

  async getState(userId) {
    const profile = this.getOrCreateProfile(userId);
    const lastMessage = profile.messages.length > 0 
      ? profile.messages[profile.messages.length - 1]
      : null;
    
    return {
      userId: profile.userId,
      stage: profile.stage,
      stageName: getStageName(profile.stage),
      progress: profile.progress,
      interests: profile.interests,
      skills: profile.skills,
      goals: profile.goals,
      constraints: profile.constraints,
      suggestions: lastMessage?.suggestions || [],
      messageCount: profile.messages.length,
      createdAt: profile.createdAt,
      updatedAt: profile.updatedAt
    };
  }

  async resetConversation(userId) {
    this.memory.delete(userId);
    return true;
  }
}

module.exports = { MockEducationAgent };