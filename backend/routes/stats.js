const express = require('express');
const router = express.Router();
const Vacancy = require('../models/Vacancy');

// Получение статистики за текущую неделю
router.get('/market-pulse', async (req, res) => {
  try {
    const now = new Date();
    const startOfYear = new Date(now.getFullYear(), 0, 1);
    const currentWeek = Math.ceil((((now - startOfYear) / 86400000) + startOfYear.getDay() + 1) / 7);
    
    // Получаем вакансии за текущую неделю
    const weeklyVacancies = await Vacancy.find({ weekCreated: currentWeek });
    
    // Анализируем данные
    const titleFrequency = {};
    const salaryFrequency = {};
    const tagsFrequency = {};
    
    weeklyVacancies.forEach(vacancy => {
      // Считаем частоту названий
      titleFrequency[vacancy.title] = (titleFrequency[vacancy.title] || 0) + 1;
      
      // Считаем частоту зарплат
      salaryFrequency[vacancy.salary] = (salaryFrequency[vacancy.salary] || 0) + 1;
      
      // Считаем частоту навыков
      vacancy.tags.forEach(tag => {
        tagsFrequency[tag] = (tagsFrequency[tag] || 0) + 1;
      });
    });
    
    // Находим самые популярные
    const mostFrequentTitle = Object.keys(titleFrequency).reduce((a, b) => 
      titleFrequency[a] > titleFrequency[b] ? a : b, '');
    
    const mostFrequentSalary = Object.keys(salaryFrequency).reduce((a, b) => 
      salaryFrequency[a] > salaryFrequency[b] ? a : b, '');
    
    // Сортируем навыки по популярности
    const sortedTags = Object.keys(tagsFrequency)
      .sort((a, b) => tagsFrequency[b] - tagsFrequency[a])
      .slice(0, 5);
    
    // Вычисляем среднюю зарплату (упрощенный вариант)
    const salaries = weeklyVacancies
      .map(v => v.salary.match(/\d+/g)?.map(Number))
      .filter(v => v && v.length > 0)
      .flat();
    
    const avgSalary = salaries.length > 0 
      ? Math.round(salaries.reduce((a, b) => a + b, 0) / salaries.length)
      : 0;
    
    res.json({
      trendOfWeek: mostFrequentTitle,
      avgSalary: avgSalary.toLocaleString('ru-RU') + ' ₸',
      hotSkills: sortedTags,
      mostFrequentSalary
    });
    
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;