// backend/routes/vacancies.js
const express = require('express');
const router = express.Router();
const Vacancy = require('../models/Vacancy');

// Получение списка вакансий с фильтрацией
router.get('/', async (req, res) => {
  try {
    const { search, type, location, level, industry, minSalary, maxSalary } = req.query;
    const query = {};
    
    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { company: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
        { tags: { $regex: search, $options: 'i' } }
      ];
    }
    
    if (type && type !== 'Все вакансии') {
      query.type = type;
    }

    if (location) {
      query.location = { $regex: location, $options: 'i' };
    }

    if (level) {
      query.level = level;
    }

    if (industry) {
      query.industry = industry;
    }

    if (minSalary || maxSalary) {
      query.$expr = {
        $function: {
          body: function(salaryStr, min, max) {
              const numbers = salaryStr.match(/\d+/g)?.map(Number) || [];
              if (numbers.length === 0) return false;
              
              const minSalary = Math.min(...numbers);
              const maxSalary = Math.max(...numbers);
              
              if (min && minSalary < min) return false;
              if (max && maxSalary > max) return false;
              return true;
          },
          args: ["$salary", minSalary ? parseInt(minSalary) : null, maxSalary ? parseInt(maxSalary) : null],
          lang: "js"
        }
      };
    }
    
    const vacancies = await Vacancy.find(query).sort({ createdAt: -1 });
    res.json(vacancies);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Добавление новой вакансии
router.post('/', async (req, res) => {
  const vacancy = new Vacancy({
    title: req.body.title,
    company: req.body.company,
    salary: req.body.salary,
    location: req.body.location,
    description: req.body.description,
    type: req.body.type,
    industry: req.body.industry,
    level: req.body.level,
    tags: req.body.tags,
    profession: req.body.profession,
    posted: new Date().toLocaleDateString('ru-RU') + ' назад'
  });

  try {
    const newVacancy = await vacancy.save();
    res.status(201).json(newVacancy);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// backend/routes/vacancies.js
router.get('/:id', async (req, res) => {
  try {
    const vacancy = await Vacancy.findById(req.params.id);
    if (!vacancy) {
      return res.status(404).json({ message: 'Vacancy not found' });
    }
    res.json(vacancy);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;