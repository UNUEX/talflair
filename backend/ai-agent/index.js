// backend/ai-agent/index.js
const { SmartEducationAgent } = require('./smartAgent');
const { MockEducationAgent } = require('./mockAgent');

class AgentFactory {
  static createAgent(type = 'auto') {
    const hasApiKey = !!process.env.OPENROUTER_API_KEY;
    
    // Автоматически выбираем тип агента
    if (type === 'auto') {
      type = hasApiKey ? 'smart' : 'mock';
    }
    
    console.log(`Создаю агент типа: ${type} (API ключ: ${hasApiKey ? 'есть' : 'нет'})`);
    
    switch (type) {
      case 'mock':
        return new MockEducationAgent();
      case 'smart':
      default:
        return new SmartEducationAgent();
    }
  }
}

// Синглтон для глобального доступа
let globalAgent = null;

function getAgent(type) {
  if (!globalAgent) {
    globalAgent = AgentFactory.createAgent(type || process.env.AGENT_TYPE || 'auto');
  }
  return globalAgent;
}

function setAgent(agent) {
  globalAgent = agent;
}

// Функция для проверки статуса API
async function checkAPIStatus() {
  const agent = getAgent();
  
  if (agent.openRouter) {
    try {
      const models = await agent.openRouter.getAvailableModels();
      console.log('Доступные модели OpenRouter:', 
        models.success ? models.models.map(m => m.id).slice(0, 3) : 'недоступно'
      );
      return models.success;
    } catch (error) {
      console.log('OpenRouter API недоступен:', error.message);
      return false;
    }
  }
  
  return false;
}

module.exports = {
  getAgent,
  setAgent,
  AgentFactory,
  checkAPIStatus,
  SmartEducationAgent,
  MockEducationAgent
};