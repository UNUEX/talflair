'use client';

import { useState } from 'react';
import { FiCalendar, FiUsers, FiAward, FiBook, FiStar } from 'react-icons/fi';
import { FaFlask } from 'react-icons/fa';
import Link from 'next/link';
import { motion } from 'framer-motion';

// Define form data types
interface FormData {
  activities: {
    title: string; date: string; location: string; organizer: string;
    theme: string; participation: string; program: string; contacts: string; registrationLink: string;
  };
  projects: {
    title: string; organization: string; description: string; goals: string;
    stage: string; vacancies: string; partners: string; contacts: string;
  };
  research: {
    title: string; leader: string; university: string; relevance: string;
    methods: string; results: string; publications: string; collaboration: string; contacts: string;
  };
  contests: {
    title: string; organizer: string; direction: string; prizes: string;
    conditions: string; deadlines: string; contacts: string; applicationLink: string;
  };
  laboratories: {
    title: string; university: string; directions: string; equipment: string;
    projects: string; access: string; contacts: string; website: string;
  };
  associations: {
    title: string; organization: string; theme: string; activities: string;
    membership: string; schedule: string; contacts: string;
  };
}

type CategoryForm = 'activities' | 'projects' | 'research' | 'contests' | 'laboratories' | 'associations';

const categories = [
  { id: 'activities', label: 'Мероприятия', icon: <FiCalendar className="text-lg" /> },
  { id: 'projects', label: 'Проекты', icon: <FiStar className="text-lg" /> },
  { id: 'research', label: 'Исследования', icon: <FiBook className="text-lg" /> },
  { id: 'contests', label: 'Конкурсы', icon: <FiAward className="text-lg" /> },
  { id: 'laboratories', label: 'Лаборатории', icon: <FaFlask className="text-lg" /> },
  { id: 'associations', label: 'Научные объединения', icon: <FiUsers className="text-lg" /> },
];

export default function Science1Page() {
  const [activeCategory, setActiveCategory] = useState<CategoryForm>('activities');
  const [formData, setFormData] = useState<FormData>({
    activities: { title: '', date: '', location: '', organizer: '', theme: '', participation: '', program: '', contacts: '', registrationLink: '' },
    projects: { title: '', organization: '', description: '', goals: '', stage: '', vacancies: '', partners: '', contacts: '' },
    research: { title: '', leader: '', university: '', relevance: '', methods: '', results: '', publications: '', collaboration: '', contacts: '' },
    contests: { title: '', organizer: '', direction: '', prizes: '', conditions: '', deadlines: '', contacts: '', applicationLink: '' },
    laboratories: { title: '', university: '', directions: '', equipment: '', projects: '', access: '', contacts: '', website: '' },
    associations: { title: '', organization: '', theme: '', activities: '', membership: '', schedule: '', contacts: '' },
  });
  const [message, setMessage] = useState('');

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>, category: CategoryForm) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [category]: { ...prev[category], [name]: value },
    }));
  };

  const handleSubmit = async (e: React.FormEvent, category: CategoryForm) => {
    e.preventDefault();
    try {
      const response = await fetch(`http://localhost:5000/api/science/${category}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData[category]),
      });
      
      const result = await response.json();
      if (response.ok) {
        setMessage('Данные успешно добавлены!');
        setFormData((prev) => ({
          ...prev,
          [category]: Object.keys(prev[category]).reduce((acc, key) => ({ ...acc, [key]: '' }), {} as any)
        }));
      } else {
        setMessage(result.message || 'Ошибка при добавлении данных.');
      }
    } catch (error) {
      setMessage('Ошибка сервера.');
    }
  };

  const renderForm = () => {
    switch(activeCategory) {
      case 'activities':
        return (
          <motion.form
            onSubmit={(e) => handleSubmit(e, 'activities')}
            className="bg-indigo-800/30 backdrop-blur-md p-8 rounded-xl shadow-lg border border-indigo-700/30"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h3 className="text-2xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-indigo-400">
              Добавить мероприятие
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-indigo-200 mb-2">Название события</label>
                <input
                  type="text"
                  name="title"
                  value={formData.activities.title}
                  onChange={(e) => handleInputChange(e, 'activities')}
                  className="w-full p-3 rounded-lg bg-indigo-900/50 border border-indigo-600/50 text-white placeholder-indigo-400 focus:outline-none focus:ring-2 focus:ring-purple-400"
                  required
                />
              </div>
              <div>
                <label className="block text-indigo-200 mb-2">Дата</label>
                <input
                  type="text"
                  name="date"
                  value={formData.activities.date}
                  onChange={(e) => handleInputChange(e, 'activities')}
                  className="w-full p-3 rounded-lg bg-indigo-900/50 border border-indigo-600/50 text-white placeholder-indigo-400 focus:outline-none focus:ring-2 focus:ring-purple-400"
                  required
                />
              </div>
              <div>
                <label className="block text-indigo-200 mb-2">Место</label>
                <input
                  type="text"
                  name="location"
                  value={formData.activities.location}
                  onChange={(e) => handleInputChange(e, 'activities')}
                  className="w-full p-3 rounded-lg bg-indigo-900/50 border border-indigo-600/50 text-white placeholder-indigo-400 focus:outline-none focus:ring-2 focus:ring-purple-400"
                  required
                />
              </div>
              <div>
                <label className="block text-indigo-200 mb-2">Организатор</label>
                <input
                  type="text"
                  name="organizer"
                  value={formData.activities.organizer}
                  onChange={(e) => handleInputChange(e, 'activities')}
                  className="w-full p-3 rounded-lg bg-indigo-900/50 border border-indigo-600/50 text-white placeholder-indigo-400 focus:outline-none focus:ring-2 focus:ring-purple-400"
                  required
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-indigo-200 mb-2">Тема</label>
                <textarea
                  name="theme"
                  value={formData.activities.theme}
                  onChange={(e) => handleInputChange(e, 'activities')}
                  className="w-full p-3 rounded-lg bg-indigo-900/50 border border-indigo-600/50 text-white placeholder-indigo-400 focus:outline-none focus:ring-2 focus:ring-purple-400"
                  rows={3}
                  required
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-indigo-200 mb-2">Участие</label>
                <textarea
                  name="participation"
                  value={formData.activities.participation}
                  onChange={(e) => handleInputChange(e, 'activities')}
                  className="w-full p-3 rounded-lg bg-indigo-900/50 border border-indigo-600/50 text-white placeholder-indigo-400 focus:outline-none focus:ring-2 focus:ring-purple-400"
                  rows={3}
                  required
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-indigo-200 mb-2">Программа</label>
                <textarea
                  name="program"
                  value={formData.activities.program}
                  onChange={(e) => handleInputChange(e, 'activities')}
                  className="w-full p-3 rounded-lg bg-indigo-900/50 border border-indigo-600/50 text-white placeholder-indigo-400 focus:outline-none focus:ring-2 focus:ring-purple-400"
                  rows={4}
                  required
                />
              </div>
              <div>
                <label className="block text-indigo-200 mb-2">Контакты</label>
                <input
                  type="text"
                  name="contacts"
                  value={formData.activities.contacts}
                  onChange={(e) => handleInputChange(e, 'activities')}
                  className="w-full p-3 rounded-lg bg-indigo-900/50 border border-indigo-600/50 text-white placeholder-indigo-400 focus:outline-none focus:ring-2 focus:ring-purple-400"
                  required
                />
              </div>
              <div>
                <label className="block text-indigo-200 mb-2">Ссылка на регистрацию</label>
                <input
                  type="url"
                  name="registrationLink"
                  value={formData.activities.registrationLink}
                  onChange={(e) => handleInputChange(e, 'activities')}
                  className="w-full p-3 rounded-lg bg-indigo-900/50 border border-indigo-600/50 text-white placeholder-indigo-400 focus:outline-none focus:ring-2 focus:ring-purple-400"
                />
              </div>
            </div>
            <motion.button
              type="submit"
              className="mt-6 bg-gradient-to-r from-purple-600 to-indigo-600 text-white px-8 py-3 rounded-lg hover:shadow-lg transition-all"
              whileHover={{ scale: 1.05, boxShadow: '0 0 15px rgba(168, 85, 247, 0.8)' }}
              whileTap={{ scale: 0.95 }}
            >
              Добавить
            </motion.button>
          </motion.form>
        );
      case 'projects':
        return (
          <motion.form
            onSubmit={(e) => handleSubmit(e, 'projects')}
            className="bg-indigo-800/30 backdrop-blur-md p-8 rounded-xl shadow-lg border border-indigo-700/30"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h3 className="text-2xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-indigo-400">
              Добавить проект
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-indigo-200 mb-2">Название проекта</label>
                <input
                  type="text"
                  name="title"
                  value={formData.projects.title}
                  onChange={(e) => handleInputChange(e, 'projects')}
                  className="w-full p-3 rounded-lg bg-indigo-900/50 border border-indigo-600/50 text-white placeholder-indigo-400 focus:outline-none focus:ring-2 focus:ring-purple-400"
                  required
                />
              </div>
              <div>
                <label className="block text-indigo-200 mb-2">Университет/компания</label>
                <input
                  type="text"
                  name="organization"
                  value={formData.projects.organization}
                  onChange={(e) => handleInputChange(e, 'projects')}
                  className="w-full p-3 rounded-lg bg-indigo-900/50 border border-indigo-600/50 text-white placeholder-indigo-400 focus:outline-none focus:ring-2 focus:ring-purple-400"
                  required
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-indigo-200 mb-2">Краткое описание</label>
                <textarea
                  name="description"
                  value={formData.projects.description}
                  onChange={(e) => handleInputChange(e, 'projects')}
                  className="w-full p-3 rounded-lg bg-indigo-900/50 border border-indigo-600/50 text-white placeholder-indigo-400 focus:outline-none focus:ring-2 focus:ring-purple-400"
                  rows={3}
                  required
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-indigo-200 mb-2">Цели и задачи</label>
                <textarea
                  name="goals"
                  value={formData.projects.goals}
                  onChange={(e) => handleInputChange(e, 'projects')}
                  className="w-full p-3 rounded-lg bg-indigo-900/50 border border-indigo-600/50 text-white placeholder-indigo-400 focus:outline-none focus:ring-2 focus:ring-purple-400"
                  rows={3}
                  required
                />
              </div>
              <div>
                <label className="block text-indigo-200 mb-2">Этап</label>
                <input
                  type="text"
                  name="stage"
                  value={formData.projects.stage}
                  onChange={(e) => handleInputChange(e, 'projects')}
                  className="w-full p-3 rounded-lg bg-indigo-900/50 border border-indigo-600/50 text-white placeholder-indigo-400 focus:outline-none focus:ring-2 focus:ring-purple-400"
                  required
                />
              </div>
              <div>
                <label className="block text-indigo-200 mb-2">Участники/вакансии</label>
                <textarea
                  name="vacancies"
                  value={formData.projects.vacancies}
                  onChange={(e) => handleInputChange(e, 'projects')}
                  className="w-full p-3 rounded-lg bg-indigo-900/50 border border-indigo-600/50 text-white placeholder-indigo-400 focus:outline-none focus:ring-2 focus:ring-purple-400"
                  rows={3}
                />
              </div>
              <div>
                <label className="block text-indigo-200 mb-2">Партнёры и финансирование</label>
                <textarea
                  name="partners"
                  value={formData.projects.partners}
                  onChange={(e) => handleInputChange(e, 'projects')}
                  className="w-full p-3 rounded-lg bg-indigo-900/50 border border-indigo-600/50 text-white placeholder-indigo-400 focus:outline-none focus:ring-2 focus:ring-purple-400"
                  rows={3}
                />
              </div>
              <div>
                <label className="block text-indigo-200 mb-2">Контакты</label>
                <input
                  type="text"
                  name="contacts"
                  value={formData.projects.contacts}
                  onChange={(e) => handleInputChange(e, 'projects')}
                  className="w-full p-3 rounded-lg bg-indigo-900/50 border border-indigo-600/50 text-white placeholder-indigo-400 focus:outline-none focus:ring-2 focus:ring-purple-400"
                  required
                />
              </div>
            </div>
            <motion.button
              type="submit"
              className="mt-6 bg-gradient-to-r from-purple-600 to-indigo-600 text-white px-8 py-3 rounded-lg hover:shadow-lg transition-all"
              whileHover={{ scale: 1.05, boxShadow: '0 0 15px rgba(168, 85, 247, 0.8)' }}
              whileTap={{ scale: 0.95 }}
            >
              Добавить
            </motion.button>
          </motion.form>
        );
      case 'research':
        return (
          <motion.form
            onSubmit={(e) => handleSubmit(e, 'research')}
            className="bg-indigo-800/30 backdrop-blur-md p-8 rounded-xl shadow-lg border border-indigo-700/30"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h3 className="text-2xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-indigo-400">
              Добавить исследование
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-indigo-200 mb-2">Название</label>
                <input
                  type="text"
                  name="title"
                  value={formData.research.title}
                  onChange={(e) => handleInputChange(e, 'research')}
                  className="w-full p-3 rounded-lg bg-indigo-900/50 border border-indigo-600/50 text-white placeholder-indigo-400 focus:outline-none focus:ring-2 focus:ring-purple-400"
                  required
                />
              </div>
              <div>
                <label className="block text-indigo-200 mb-2">Руководитель</label>
                <input
                  type="text"
                  name="leader"
                  value={formData.research.leader}
                  onChange={(e) => handleInputChange(e, 'research')}
                  className="w-full p-3 rounded-lg bg-indigo-900/50 border border-indigo-600/50 text-white placeholder-indigo-400 focus:outline-none focus:ring-2 focus:ring-purple-400"
                  required
                />
              </div>
              <div>
                <label className="block text-indigo-200 mb-2">Университет</label>
                <input
                  type="text"
                  name="university"
                  value={formData.research.university}
                  onChange={(e) => handleInputChange(e, 'research')}
                  className="w-full p-3 rounded-lg bg-indigo-900/50 border border-indigo-600/50 text-white placeholder-indigo-400 focus:outline-none focus:ring-2 focus:ring-purple-400"
                  required
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-indigo-200 mb-2">Актуальность</label>
                <textarea
                  name="relevance"
                  value={formData.research.relevance}
                  onChange={(e) => handleInputChange(e, 'research')}
                  className="w-full p-3 rounded-lg bg-indigo-900/50 border border-indigo-600/50 text-white placeholder-indigo-400 focus:outline-none focus:ring-2 focus:ring-purple-400"
                  rows={3}
                  required
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-indigo-200 mb-2">Методы</label>
                <textarea
                  name="methods"
                  value={formData.research.methods}
                  onChange={(e) => handleInputChange(e, 'research')}
                  className="w-full p-3 rounded-lg bg-indigo-900/50 border border-indigo-600/50 text-white placeholder-indigo-400 focus:outline-none focus:ring-2 focus:ring-purple-400"
                  rows={3}
                  required
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-indigo-200 mb-2">Результаты</label>
                <textarea
                  name="results"
                  value={formData.research.results}
                  onChange={(e) => handleInputChange(e, 'research')}
                  className="w-full p-3 rounded-lg bg-indigo-900/50 border border-indigo-600/50 text-white placeholder-indigo-400 focus:outline-none focus:ring-2 focus:ring-purple-400"
                  rows={3}
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-indigo-200 mb-2">Публикации</label>
                <textarea
                  name="publications"
                  value={formData.research.publications}
                  onChange={(e) => handleInputChange(e, 'research')}
                  className="w-full p-3 rounded-lg bg-indigo-900/50 border border-indigo-600/50 text-white placeholder-indigo-400 focus:outline-none focus:ring-2 focus:ring-purple-400"
                  rows={3}
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-indigo-200 mb-2">Сотрудничество</label>
                <textarea
                  name="collaboration"
                  value={formData.research.collaboration}
                  onChange={(e) => handleInputChange(e, 'research')}
                  className="w-full p-3 rounded-lg bg-indigo-900/50 border border-indigo-600/50 text-white placeholder-indigo-400 focus:outline-none focus:ring-2 focus:ring-purple-400"
                  rows={3}
                />
              </div>
              <div>
                <label className="block text-indigo-200 mb-2">Контакты</label>
                <input
                  type="text"
                  name="contacts"
                  value={formData.research.contacts}
                  onChange={(e) => handleInputChange(e, 'research')}
                  className="w-full p-3 rounded-lg bg-indigo-900/50 border border-indigo-600/50 text-white placeholder-indigo-400 focus:outline-none focus:ring-2 focus:ring-purple-400"
                  required
                />
              </div>
            </div>
            <motion.button
              type="submit"
              className="mt-6 bg-gradient-to-r from-purple-600 to-indigo-600 text-white px-8 py-3 rounded-lg hover:shadow-lg transition-all"
              whileHover={{ scale: 1.05, boxShadow: '0 0 15px rgba(168, 85, 247, 0.8)' }}
              whileTap={{ scale: 0.95 }}
            >
              Добавить
            </motion.button>
          </motion.form>
        );
      case 'contests':
        return (
          <motion.form
            onSubmit={(e) => handleSubmit(e, 'contests')}
            className="bg-indigo-800/30 backdrop-blur-md p-8 rounded-xl shadow-lg border border-indigo-700/30"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h3 className="text-2xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-indigo-400">
              Добавить конкурс
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-indigo-200 mb-2">Название</label>
                <input
                  type="text"
                  name="title"
                  value={formData.contests.title}
                  onChange={(e) => handleInputChange(e, 'contests')}
                  className="w-full p-3 rounded-lg bg-indigo-900/50 border border-indigo-600/50 text-white placeholder-indigo-400 focus:outline-none focus:ring-2 focus:ring-purple-400"
                  required
                />
              </div>
              <div>
                <label className="block text-indigo-200 mb-2">Организатор</label>
                <input
                  type="text"
                  name="organizer"
                  value={formData.contests.organizer}
                  onChange={(e) => handleInputChange(e, 'contests')}
                  className="w-full p-3 rounded-lg bg-indigo-900/50 border border-indigo-600/50 text-white placeholder-indigo-400 focus:outline-none focus:ring-2 focus:ring-purple-400"
                  required
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-indigo-200 mb-2">Направление</label>
                <textarea
                  name="direction"
                  value={formData.contests.direction}
                  onChange={(e) => handleInputChange(e, 'contests')}
                  className="w-full p-3 rounded-lg bg-indigo-900/50 border border-indigo-600/50 text-white placeholder-indigo-400 focus:outline-none focus:ring-2 focus:ring-purple-400"
                  rows={3}
                  required
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-indigo-200 mb-2">Призы</label>
                <textarea
                  name="prizes"
                  value={formData.contests.prizes}
                  onChange={(e) => handleInputChange(e, 'contests')}
                  className="w-full p-3 rounded-lg bg-indigo-900/50 border border-indigo-600/50 text-white placeholder-indigo-400 focus:outline-none focus:ring-2 focus:ring-purple-400"
                  rows={3}
                  required
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-indigo-200 mb-2">Условия</label>
                <textarea
                  name="conditions"
                  value={formData.contests.conditions}
                  onChange={(e) => handleInputChange(e, 'contests')}
                  className="w-full p-3 rounded-lg bg-indigo-900/50 border border-indigo-600/50 text-white placeholder-indigo-400 focus:outline-none focus:ring-2 focus:ring-purple-400"
                  rows={3}
                  required
                />
              </div>
              <div>
                <label className="block text-indigo-200 mb-2">Дедлайны</label>
                <input
                  type="text"
                  name="deadlines"
                  value={formData.contests.deadlines}
                  onChange={(e) => handleInputChange(e, 'contests')}
                  className="w-full p-3 rounded-lg bg-indigo-900/50 border border-indigo-600/50 text-white placeholder-indigo-400 focus:outline-none focus:ring-2 focus:ring-purple-400"
                  required
                />
              </div>
              <div>
                <label className="block text-indigo-200 mb-2">Контакты</label>
                <input
                  type="text"
                  name="contacts"
                  value={formData.contests.contacts}
                  onChange={(e) => handleInputChange(e, 'contests')}
                  className="w-full p-3 rounded-lg bg-indigo-900/50 border border-indigo-600/50 text-white placeholder-indigo-400 focus:outline-none focus:ring-2 focus:ring-purple-400"
                  required
                />
              </div>
              <div>
                <label className="block text-indigo-200 mb-2">Ссылка на заявку</label>
                <input
                  type="url"
                  name="applicationLink"
                  value={formData.contests.applicationLink}
                  onChange={(e) => handleInputChange(e, 'contests')}
                  className="w-full p-3 rounded-lg bg-indigo-900/50 border border-indigo-600/50 text-white placeholder-indigo-400 focus:outline-none focus:ring-2 focus:ring-purple-400"
                />
              </div>
            </div>
            <motion.button
              type="submit"
              className="mt-6 bg-gradient-to-r from-purple-600 to-indigo-600 text-white px-8 py-3 rounded-lg hover:shadow-lg transition-all"
              whileHover={{ scale: 1.05, boxShadow: '0 0 15px rgba(168, 85, 247, 0.8)' }}
              whileTap={{ scale: 0.95 }}
            >
              Добавить
            </motion.button>
          </motion.form>
        );
      case 'laboratories':
        return (
          <motion.form
            onSubmit={(e) => handleSubmit(e, 'laboratories')}
            className="bg-indigo-800/30 backdrop-blur-md p-8 rounded-xl shadow-lg border border-indigo-700/30"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h3 className="text-2xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-indigo-400">
              Добавить лабораторию
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-indigo-200 mb-2">Название</label>
                <input
                  type="text"
                  name="title"
                  value={formData.laboratories.title}
                  onChange={(e) => handleInputChange(e, 'laboratories')}
                  className="w-full p-3 rounded-lg bg-indigo-900/50 border border-indigo-600/50 text-white placeholder-indigo-400 focus:outline-none focus:ring-2 focus:ring-purple-400"
                  required
                />
              </div>
              <div>
                <label className="block text-indigo-200 mb-2">Университет</label>
                <input
                  type="text"
                  name="university"
                  value={formData.laboratories.university}
                  onChange={(e) => handleInputChange(e, 'laboratories')}
                  className="w-full p-3 rounded-lg bg-indigo-900/50 border border-indigo-600/50 text-white placeholder-indigo-400 focus:outline-none focus:ring-2 focus:ring-purple-400"
                  required
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-indigo-200 mb-2">Направления</label>
                <textarea
                  name="directions"
                  value={formData.laboratories.directions}
                  onChange={(e) => handleInputChange(e, 'laboratories')}
                  className="w-full p-3 rounded-lg bg-indigo-900/50 border border-indigo-600/50 text-white placeholder-indigo-400 focus:outline-none focus:ring-2 focus:ring-purple-400"
                  rows={3}
                  required
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-indigo-200 mb-2">Оборудование</label>
                <textarea
                  name="equipment"
                  value={formData.laboratories.equipment}
                  onChange={(e) => handleInputChange(e, 'laboratories')}
                  className="w-full p-3 rounded-lg bg-indigo-900/50 border border-indigo-600/50 text-white placeholder-indigo-400 focus:outline-none focus:ring-2 focus:ring-purple-400"
                  rows={3}
                  required
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-indigo-200 mb-2">Проекты</label>
                <textarea
                  name="projects"
                  value={formData.laboratories.projects}
                  onChange={(e) => handleInputChange(e, 'laboratories')}
                  className="w-full p-3 rounded-lg bg-indigo-900/50 border border-indigo-600/50 text-white placeholder-indigo-400 focus:outline-none focus:ring-2 focus:ring-purple-400"
                  rows={3}
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-indigo-200 mb-2">Доступ</label>
                <textarea
                  name="access"
                  value={formData.laboratories.access}
                  onChange={(e) => handleInputChange(e, 'laboratories')}
                  className="w-full p-3 rounded-lg bg-indigo-900/50 border border-indigo-600/50 text-white placeholder-indigo-400 focus:outline-none focus:ring-2 focus:ring-purple-400"
                  rows={3}
                  required
                />
              </div>
              <div>
                <label className="block text-indigo-200 mb-2">Контакты</label>
                <input
                  type="text"
                  name="contacts"
                  value={formData.laboratories.contacts}
                  onChange={(e) => handleInputChange(e, 'laboratories')}
                  className="w-full p-3 rounded-lg bg-indigo-900/50 border border-indigo-600/50 text-white placeholder-indigo-400 focus:outline-none focus:ring-2 focus:ring-purple-400"
                  required
                />
              </div>
              <div>
                <label className="block text-indigo-200 mb-2">Веб-сайт</label>
                <input
                  type="url"
                  name="website"
                  value={formData.laboratories.website}
                  onChange={(e) => handleInputChange(e, 'laboratories')}
                  className="w-full p-3 rounded-lg bg-indigo-900/50 border border-indigo-600/50 text-white placeholder-indigo-400 focus:outline-none focus:ring-2 focus:ring-purple-400"
                />
              </div>
            </div>
            <motion.button
              type="submit"
              className="mt-6 bg-gradient-to-r from-purple-600 to-indigo-600 text-white px-8 py-3 rounded-lg hover:shadow-lg transition-all"
              whileHover={{ scale: 1.05, boxShadow: '0 0 15px rgba(168, 85, 247, 0.8)' }}
              whileTap={{ scale: 0.95 }}
            >
              Добавить
            </motion.button>
          </motion.form>
        );
      case 'associations':
        return (
          <motion.form
            onSubmit={(e) => handleSubmit(e, 'associations')}
            className="bg-indigo-800/30 backdrop-blur-md p-8 rounded-xl shadow-lg border border-indigo-700/30"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h3 className="text-2xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-indigo-400">
              Добавить научное объединение
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-indigo-200 mb-2">Название</label>
                <input
                  type="text"
                  name="title"
                  value={formData.associations.title}
                  onChange={(e) => handleInputChange(e, 'associations')}
                  className="w-full p-3 rounded-lg bg-indigo-900/50 border border-indigo-600/50 text-white placeholder-indigo-400 focus:outline-none focus:ring-2 focus:ring-purple-400"
                  required
                />
              </div>
              <div>
                <label className="block text-indigo-200 mb-2">Организация</label>
                <input
                  type="text"
                  name="organization"
                  value={formData.associations.organization}
                  onChange={(e) => handleInputChange(e, 'associations')}
                  className="w-full p-3 rounded-lg bg-indigo-900/50 border border-indigo-600/50 text-white placeholder-indigo-400 focus:outline-none focus:ring-2 focus:ring-purple-400"
                  required
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-indigo-200 mb-2">Тема</label>
                <textarea
                  name="theme"
                  value={formData.associations.theme}
                  onChange={(e) => handleInputChange(e, 'associations')}
                  className="w-full p-3 rounded-lg bg-indigo-900/50 border border-indigo-600/50 text-white placeholder-indigo-400 focus:outline-none focus:ring-2 focus:ring-purple-400"
                  rows={3}
                  required
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-indigo-200 mb-2">Активности</label>
                <textarea
                  name="activities"
                  value={formData.associations.activities}
                  onChange={(e) => handleInputChange(e, 'associations')}
                  className="w-full p-3 rounded-lg bg-indigo-900/50 border border-indigo-600/50 text-white placeholder-indigo-400 focus:outline-none focus:ring-2 focus:ring-purple-400"
                  rows={3}
                  required
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-indigo-200 mb-2">Членство</label>
                <textarea
                  name="membership"
                  value={formData.associations.membership}
                  onChange={(e) => handleInputChange(e, 'associations')}
                  className="w-full p-3 rounded-lg bg-indigo-900/50 border border-indigo-600/50 text-white placeholder-indigo-400 focus:outline-none focus:ring-2 focus:ring-purple-400"
                  rows={3}
                  required
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-indigo-200 mb-2">Расписание</label>
                <textarea
                  name="schedule"
                  value={formData.associations.schedule}
                  onChange={(e) => handleInputChange(e, 'associations')}
                  className="w-full p-3 rounded-lg bg-indigo-900/50 border border-indigo-600/50 text-white placeholder-indigo-400 focus:outline-none focus:ring-2 focus:ring-purple-400"
                  rows={3}
                />
              </div>
              <div>
                <label className="block text-indigo-200 mb-2">Контакты</label>
                <input
                  type="text"
                  name="contacts"
                  value={formData.associations.contacts}
                  onChange={(e) => handleInputChange(e, 'associations')}
                  className="w-full p-3 rounded-lg bg-indigo-900/50 border border-indigo-600/50 text-white placeholder-indigo-400 focus:outline-none focus:ring-2 focus:ring-purple-400"
                  required
                />
              </div>
            </div>
            <motion.button
              type="submit"
              className="mt-6 bg-gradient-to-r from-purple-600 to-indigo-600 text-white px-8 py-3 rounded-lg hover:shadow-lg transition-all"
              whileHover={{ scale: 1.05, boxShadow: '0 0 15px rgba(168, 85, 247, 0.8)' }}
              whileTap={{ scale: 0.95 }}
            >
              Добавить
            </motion.button>
          </motion.form>
        );
      default:
        return (
          <motion.div
            className="bg-indigo-800/30 backdrop-blur-md p-8 rounded-xl shadow-lg border border-indigo-700/30"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <p className="text-indigo-300 text-lg">Форма для категории "{categories.find(c => c.id === activeCategory)?.label}" в разработке.</p>
          </motion.div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-indigo-900 to-purple-900 text-white">
      {/* Header */}
      <header className="bg-indigo-950/70 backdrop-blur-lg sticky top-0 z-20 py-6 px-4 sm:px-6 lg:px-8 border-b border-indigo-700/30">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <motion.h1
            className="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-indigo-400"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            Создание научного контента
          </motion.h1>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Link href="/science/all" className="text-purple-400 hover:text-purple-300 transition-all hover:shadow-glow">
              Назад к Science Nexus Hub
            </Link>
          </motion.div>
        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        {/* Category Tabs */}
        <div className="flex overflow-x-auto space-x-3 mb-8">
          {categories.map((category) => (
            <motion.button
              key={category.id}
              onClick={() => setActiveCategory(category.id as CategoryForm)}
              className={`flex items-center space-x-2 px-5 py-3 rounded-xl font-medium whitespace-nowrap transition-all shadow-md ${
                activeCategory === category.id
                  ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white'
                  : 'bg-indigo-800/50 text-indigo-200 border border-indigo-600/50 hover:bg-indigo-700/50'
              }`}
              whileHover={{ scale: 1.05, rotate: 1, boxShadow: '0 0 15px rgba(168, 85, 247, 0.5)' }}
              whileTap={{ scale: 0.95 }}
            >
              {category.icon}
              <span>{category.label}</span>
            </motion.button>
          ))}
        </div>

        {/* Form */}
        {renderForm()}

        {/* Feedback Message */}
        {message && (
          <motion.p
            className={`mt-6 p-4 rounded-xl ${
              message.includes('успешно')
                ? 'bg-green-900/40 text-green-300 border border-green-700/30'
                : 'bg-red-900/40 text-red-300 border border-red-700/30'
            } backdrop-blur-md shadow-lg`}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            {message}
          </motion.p>
        )}
      </div>
    </div>
  );
}