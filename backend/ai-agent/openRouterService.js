// backend/ai-agent/openRouterService.js
const axios = require('axios');

class OpenRouterService {
  constructor() {
    // Получаем API ключ из переменных окружения
    this.apiKey = process.env.OPENROUTER_API_KEY;
    this.baseURL = 'https://openrouter.ai/api/v1';
    
    if (!this.apiKey) {
      console.warn('OPENROUTER_API_KEY не установлен. Агент будет работать в режиме Mock.');
    }
    
    // Модель Gemini 2.0 Flash (бесплатная)
    this.model = 'google/gemini-2.0-flash-exp:free';
    
    // Альтернативные бесплатные модели
    this.alternativeModels = [
      'mistralai/mistral-7b-instruct:free',
      'huggingfaceh4/zephyr-7b-beta:free',
      'google/gemini-flash-1.5:free'
    ];
  }

  async generateResponse(messages, systemPrompt = null, temperature = 0.7) {
    try {
      // Если нет API ключа, используем fallback
      if (!this.apiKey) {
        return await this.fallbackResponse(messages);
      }

      const headers = {
        'Authorization': `Bearer ${this.apiKey}`,
        'Content-Type': 'application/json',
        'HTTP-Referer': process.env.OPENROUTER_REFERER || 'http://localhost:3000',
        'X-Title': process.env.OPENROUTER_TITLE || 'TalFlair Education Platform'
      };

      const requestBody = {
        model: this.model,
        messages: [],
        temperature: temperature,
        max_tokens: 1000
      };

      // Добавляем системный промпт если есть
      if (systemPrompt) {
        requestBody.messages.push({
          role: 'system',
          content: systemPrompt
        });
      }

      // Добавляем историю диалога
      requestBody.messages.push(...messages);

      console.log('Отправка запроса к OpenRouter:', {
        model: this.model,
        messageCount: messages.length
      });

      const response = await axios.post(
        `${this.baseURL}/chat/completions`,
        requestBody,
        { headers, timeout: 30000 }
      );

      if (response.data && response.data.choices && response.data.choices[0]) {
        return {
          success: true,
          content: response.data.choices[0].message.content,
          usage: response.data.usage,
          model: response.data.model
        };
      }

      throw new Error('Неверный формат ответа от OpenRouter');

    } catch (error) {
      console.error('Ошибка OpenRouter:', error.message);
      
      // Пробуем альтернативные модели
      if (error.response?.status === 429 || error.message.includes('quota')) {
        return await this.tryAlternativeModels(messages, systemPrompt, temperature);
      }
      
      // Fallback на локальную логику
      return await this.fallbackResponse(messages);
    }
  }

  async tryAlternativeModels(messages, systemPrompt, temperature) {
    for (const model of this.alternativeModels) {
      try {
        console.log(`Пробуем модель: ${model}`);
        
        const headers = {
          'Authorization': `Bearer ${this.apiKey}`,
          'Content-Type': 'application/json'
        };

        const requestBody = {
          model: model,
          messages: systemPrompt ? [
            { role: 'system', content: systemPrompt },
            ...messages
          ] : messages,
          temperature: temperature,
          max_tokens: 800
        };

        const response = await axios.post(
          `${this.baseURL}/chat/completions`,
          requestBody,
          { headers, timeout: 20000 }
        );

        if (response.data?.choices?.[0]) {
          return {
            success: true,
            content: response.data.choices[0].message.content,
            usage: response.data.usage,
            model: model,
            fallback: true
          };
        }
      } catch (err) {
        console.log(`Модель ${model} недоступна:`, err.message);
        continue;
      }
    }
    
    return await this.fallbackResponse(messages);
  }

  async fallbackResponse(messages) {
    console.log('Использую fallback логику');
    
    const lastUserMessage = messages
      .filter(m => m.role === 'user')
      .pop()?.content || '';
    
    // Простая логика для тестирования
    const responses = [
      `Я понимаю ваш запрос: "${lastUserMessage}". Как образовательный навигатор, я рекомендую начать с определения ваших ключевых интересов. Что вас больше всего привлекает: технологии, творчество, бизнес или наука?`,
      `Спасибо за сообщение! Для создания персонализированного плана мне нужно узнать больше о вашем опыте и целях. Расскажите, какие навыки у вас уже есть?`,
      `Отличный вопрос! На основе моего опыта, большинству студентов помогает структурированный подход. Давайте создадим пошаговый план вместе.`,
      `Я ваш AI-навигатор TalFlair. Вижу, что вы интересуетесь развитием. Чтобы помочь эффективнее, поделитесь: сколько времени в неделю вы готовы уделять обучению?`
    ];
    
    return {
      success: true,
      content: responses[Math.floor(Math.random() * responses.length)],
      usage: { total_tokens: 0 },
      model: 'fallback',
      fallback: true
    };
  }

  // Метод для получения доступных моделей
  async getAvailableModels() {
    try {
      const response = await axios.get(`${this.baseURL}/models`, {
        headers: {
          'Authorization': `Bearer ${this.apiKey}`
        }
      });
      
      // Фильтруем бесплатные модели
      const freeModels = response.data.data.filter(model => 
        model.pricing?.prompt === '0' || 
        model.id.includes('free') ||
        model.name.toLowerCase().includes('free')
      );
      
      return {
        success: true,
        models: freeModels.map(model => ({
          id: model.id,
          name: model.name,
          context_length: model.context_length,
          description: model.description
        }))
      };
    } catch (error) {
      console.error('Ошибка получения моделей:', error.message);
      return {
        success: false,
        models: [],
        error: error.message
      };
    }
  }
}

module.exports = { OpenRouterService };