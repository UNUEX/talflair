// backend/ai-agent/types.js

module.exports = {
  // Типы этапов агента
  AGENT_STAGES: {
    ONBOARDING: 'onboarding',
    INTERESTS: 'interests',
    SKILLS: 'skills',
    GOALS: 'goals',
    CONSTRAINTS: 'constraints',
    ANALYSIS: 'analysis',
    PLAN_GENERATION: 'plan_generation',
    REFINEMENT: 'refinement',
    ACTIVE: 'active',
    MONITORING: 'monitoring'
  },

  // Функция для получения названия этапа
  getStageName(stage) {
    const stageNames = {
      onboarding: "Знакомство",
      interests: "Интересы",
      skills: "Навыки",
      goals: "Цели",
      constraints: "Ограничения",
      analysis: "Анализ",
      plan_generation: "Генерация плана",
      refinement: "Уточнение плана",
      active: "Активное обучение",
      monitoring: "Мониторинг"
    };
    
    return stageNames[stage] || stage;
  }
};