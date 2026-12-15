"use client";
import { useState, useRef, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { FiPlus, FiX, FiDollarSign, FiMapPin, FiBriefcase, FiTag, FiBarChart2, FiAward } from 'react-icons/fi';
import { RiMagicLine } from 'react-icons/ri';
import { FaChevronDown } from 'react-icons/fa';

const ALL_INDUSTRIES = [
  'IT',
  'Инженерия',
  'Наука',
  'Образование',
  'Медицина и здравоохранение',
  'Финансы',
  'Искусство',
  'Медиа и коммуникации',
  'Транспорт и логистика',
  'Юриспруденция',
  'Сельское хозяйство',
  'Экология',
  'Сфера услуг',
  'Розничная торговля (Retail)'
];

const ALL_PROFESSIONS = [
  'Программист (Frontend, Backend, Fullstack)',
  'Data Scientist, аналитик данных',
  'Инженер по искусственному интеллекту',
  'DevOps, системный администратор',
  'Кибербезопасность',
  'Game Developer, AR/VR-разработчик',
  'Тестировщик (QA)',
  'Машиностроитель',
  'Инженер-конструктор',
  'Электротехник',
  'Робототехник',
  'Авиастроитель',
  'Архитектор',
  'Строитель, проектировщик',
  'Учёный (физик, химик, биолог, математик)',
  'Исследователь в медицине или экологии',
  'Врач (терапевт, хирург, кардиолог и т.д.)',
  'Медсестра, фельдшер',
  'Фармацевт',
  'Психолог, психиатр',
  'Биотехнолог',
  'Предприниматель, стартапер',
  'Финансист, экономист',
  'Банкир, трейдер',
  'Страховой агент',
  'Менеджер (проектный, продуктовый, HR)',
  'Консультант',
  'Художник, скульптор',
  'Музыкант, композитор, певец',
  'Актёр, режиссёр, сценарист',
  'Дизайнер (графический, UX/UI, интерьер)',
  'Журналист, писатель, поэт',
  'Модельер',
  'PR-менеджер',
  'Маркетолог, SMM-специалист',
  'Блогер, видеомейкер',
  'Рекламщик',
  'Лётчик, капитан корабля',
  'Машинист, водитель',
  'Логист, диспетчер',
  'Специалист по цепочкам поставок',
  'Дорожный инженер',
  'Юрист, адвокат, прокурор',
  'Судья, нотариус',
  'Политолог, дипломат',
  'Чиновник, госслужащий',
  'Военный, полицейский',
  'Агроном',
  'Зоотехник',
  'Рыбак, лесничий',
  'Ветеринар',
  'Эколог',
  'Преподаватель (школа, вуз)',
  'EdTech-разработчик',
  'Социолог, историк, философ',
  'Повар, бариста, официант',
  'Туроператор, гид',
  'Администратор отеля',
  'Парикмахер, визажист',
  'Тренер, фитнес-инструктор',
  'Мастер ремонта',
  'Продавец-консультант техники',
  'Продавец-консультант одежды / обуви',
  'Кассир',
  'Мерчендайзер',
  'Менеджер торгового зала',
  'Администратор магазина'
];

export default function AddVacancyPage() {
  const [formData, setFormData] = useState({
    title: '',
    profession: '',
    company: '',
    salary: '',
    location: '',
    description: '',
    type: 'Все вакансии',
    industry: 'IT',
    level: 'Junior',
    tags: [] as string[],
  });
  const [currentTag, setCurrentTag] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [aiSuggestion, setAiSuggestion] = useState('');
  const [showAllIndustries, setShowAllIndustries] = useState(false);
  const [industrySearch, setIndustrySearch] = useState('');
  const [showProfessions, setShowProfessions] = useState(false);
  const [professionSearch, setProfessionSearch] = useState('');
  const router = useRouter();
  const formRef = useRef<HTMLFormElement>(null);
  const industrySelectRef = useRef<HTMLDivElement>(null);
  const professionSelectRef = useRef<HTMLDivElement>(null);

  // Фильтрация отраслей для поиска
  const filteredIndustries = ALL_INDUSTRIES.filter(industry =>
    industry.toLowerCase().includes(industrySearch.toLowerCase())
  );

  // Фильтрация профессий для поиска
  const filteredProfessions = ALL_PROFESSIONS.filter(profession =>
    profession.toLowerCase().includes(professionSearch.toLowerCase())
  );

  // Обработчик выбора отрасли
  const selectIndustry = (industry: string) => {
    setFormData(prev => ({ ...prev, industry }));
    setShowAllIndustries(false);
    setIndustrySearch('');
  };

  // Обработчик выбора профессии
  const selectProfession = (profession: string) => {
    setFormData(prev => ({ ...prev, title: profession, profession }));
    setShowProfessions(false);
    setProfessionSearch('');
  };

 const handleChange = (
  e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
) => {
  const { name, value } = e.target;
  setFormData(prev => ({
    ...prev,
    [name]: value,
    ...(name === 'title' ? { profession: value } : {})  // всегда дублируем в profession
  }));
};


  // AI генерация описания
  const generateDescription = () => {
    setAiSuggestion("Генерация...");
    setTimeout(() => {
      setAiSuggestion(`Ищем ${formData.level.toLowerCase()} ${formData.title} для работы в ${formData.industry.toLowerCase()}. 
      Требования: ${formData.tags.join(', ')}. Условия: ${formData.salary || 'конкурентная зарплата'}, ${formData.location || 'гибридный формат'}.`);
    }, 1500);
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        industrySelectRef.current && !industrySelectRef.current.contains(event.target as Node) &&
        professionSelectRef.current && !professionSelectRef.current.contains(event.target as Node)
      ) {
        setShowAllIndustries(false);
        setIndustrySearch('');
        setShowProfessions(false);
        setProfessionSearch('');
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  useEffect(() => {
    if (aiSuggestion && formRef.current) {
      formRef.current.scrollTo({
        top: formRef.current.scrollHeight,
        behavior: 'smooth'
      });
    }
  }, [aiSuggestion]);

  const addTag = () => {
    if (currentTag && !formData.tags.includes(currentTag)) {
      setFormData(prev => ({ ...prev, tags: [...prev.tags, currentTag] }));
      setCurrentTag('');
    }
  };

  const removeTag = (tagToRemove: string) => {
    setFormData(prev => ({
      ...prev,
      tags: prev.tags.filter(tag => tag !== tagToRemove)
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const response = await fetch('http://localhost:5000/api/vacancies', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        router.push('/programm/prog1');
      } else {
        throw new Error('Ошибка при сохранении вакансии');
      }
    } catch (error) {
      console.error(error);
      alert('Произошла ошибка при сохранении вакансии');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-emerald-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h1 className="text-5xl font-bold text-gray-900 mb-4">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-emerald-600 to-blue-500">
              Создать вакансию
            </span>
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Привлеките лучших специалистов с современным объявлением
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="bg-white/90 backdrop-blur-lg rounded-3xl shadow-2xl overflow-hidden border border-white/20"
        >
          <form 
            ref={formRef}
            onSubmit={handleSubmit} 
            className="p-8 space-y-8"
          >
            {/* Основная информация */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <motion.div 
                whileHover={{ y: -2 }}
                className="space-y-3"
                ref={professionSelectRef}
              >
                <label htmlFor="title" className="block text-sm font-medium text-gray-700 flex items-center">
                  <FiBriefcase className="mr-2 text-emerald-500" />
                  Название должности *
                </label>
                <div className="relative">
                  <input
                    type="text"
                    id="title"
                    name="title"
                    required
                    value={formData.title}
                    onChange={handleChange}
                    className="block w-full px-5 py-4 rounded-xl border border-gray-200 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-all duration-300 shadow-sm hover:shadow-md pr-12"
                    placeholder="Frontend Developer"
                  />
                  <button
                    type="button"
                    onClick={() => setShowProfessions(true)}
                    className="absolute right-2 top-0 h-full flex items-center text-sm text-emerald-600 hover:text-emerald-800"
                  >
                    <FaChevronDown />
                  </button>
                  <AnimatePresence>
                    {showProfessions && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        className="absolute z-10 mt-2 w-full bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden"
                      >
                        <div className="p-3 border-b border-gray-200">
                          <input
                            type="text"
                            value={professionSearch}
                            onChange={(e) => setProfessionSearch(e.target.value)}
                            placeholder="Поиск профессий..."
                            className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                          />
                        </div>
                        <div className="max-h-60 overflow-y-auto">
                          {filteredProfessions.map((profession) => (
                            <button
                              key={profession}
                              type="button"
                              onClick={() => selectProfession(profession)}
                              className={`w-full text-left px-4 py-3 hover:bg-emerald-50 ${formData.profession === profession ? 'bg-emerald-100 text-emerald-700' : 'text-gray-700'}`}
                            >
                              {profession}
                            </button>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>

              <motion.div 
                whileHover={{ y: -2 }}
                className="space-y-3"
              >
                <label htmlFor="company" className="block text-sm font-medium text-gray-700 flex items-center">
                  <FiBriefcase className="mr-2 text-blue-500" />
                  Компания *
                </label>
                <input
                  type="text"
                  id="company"
                  name="company"
                  required
                  value={formData.company}
                  onChange={handleChange}
                  className="block w-full px-5 py-4 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-300 shadow-sm hover:shadow-md"
                  placeholder="Название компании"
                />
              </motion.div>
            </div>

            {/* Зарплата и локация */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <motion.div 
                whileHover={{ y: -2 }}
                className="space-y-3"
              >
                <label htmlFor="salary" className="block text-sm font-medium text-gray-700 flex items-center">
                  <FiDollarSign className="mr-2 text-amber-500" />
                  Зарплата *
                </label>
                <input
                  type="text"
                  id="salary"
                  name="salary"
                  required
                  value={formData.salary}
                  onChange={handleChange}
                  className="block w-full px-5 py-4 rounded-xl border border-gray-200 focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-all duration-300 shadow-sm hover:shadow-md"
                  placeholder="300 000 - 450 000 ₸"
                />
              </motion.div>

              <motion.div 
                whileHover={{ y: -2 }}
                className="space-y-3"
              >
                <label htmlFor="location" className="block text-sm font-medium text-gray-700 flex items-center">
                  <FiMapPin className="mr-2 text-purple-500" />
                  Локация *
                </label>
                <input
                  type="text"
                  id="location"
                  name="location"
                  required
                  value={formData.location}
                  onChange={handleChange}
                  className="block w-full px-5 py-4 rounded-xl border border-gray-200 focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all duration-300 shadow-sm hover:shadow-md"
                  placeholder="Алматы, гибрид"
                />
              </motion.div>
            </div>

            {/* Тип и отрасль */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <motion.div 
                whileHover={{ y: -2 }}
                className="space-y-3"
              >
                <label htmlFor="type" className="block text-sm font-medium text-gray-700 flex items-center">
                  <FiTag className="mr-2 text-pink-500" />
                  Тип вакансии *
                </label>
                <select
                  id="type"
                  name="type"
                  required
                  value={formData.type}
                  onChange={handleChange}
                  className="block w-full px-5 py-4 rounded-xl border border-gray-200 focus:ring-2 focus:ring-pink-500 focus:border-pink-500 transition-all duration-300 shadow-sm hover:shadow-md appearance-none bg-white bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJub25lIiBzdHJva2U9ImN1cnJlbnRDb2xvciIgc3Ryb2tlLXdpZHRoPSIyIiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiIGNsYXNzPSJsdWNpZGUgbHVjaWRlLWNoZXZyb24tZG93biI+PHBhdGggZD0ibTYgOSA2IDYgNi02Ii8+PC9zdmc+')] bg-no-repeat bg-[center_right_1rem]"
                >
                  <option value="Все вакансии">Все вакансии</option>
                  <option value="Рекомендуемые">Рекомендуемые</option>
                  <option value="Премиум">Премиум</option>
                  <option value="Удалённые">Удалённые</option>
                  <option value="Стажировки">Стажировки</option>
                  <option value="Проекты">Проекты</option>
                </select>
              </motion.div>

              <motion.div 
                whileHover={{ y: -2 }}
                className="space-y-3 relative"
                ref={industrySelectRef}
              >
                <label htmlFor="industry" className="block text-sm font-medium text-gray-700 flex items-center">
                  <FiBarChart2 className="mr-2 text-indigo-500" />
                  Отрасль/Сфера *
                </label>
                <div className="relative">
                  <select
                    id="industry"
                    name="industry"
                    required
                    value={formData.industry}
                    onChange={handleChange}
                    className="block w-full px-5 py-4 rounded-xl border border-gray-200 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all duration-300 shadow-sm hover:shadow-md appearance-none bg-white bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJub25lIiBzdHJva2U9ImN1cnJlbnRDb2xvciIgc3Ryb2tlLXdpZHRoPSIyIiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91nmQiIGNsYXNzPSJsdWNpZGUgbHVjaWRlLWNoZXZyb24tZG93biI+PHBhdGggZD0ibTYgOSA2IDYgNi02Ii8+PC9zdmc+')] bg-no-repeat bg-[center_right_1rem]"
                  >
                    <option value="IT">IT</option>
                    <option value="Инженерия">Инженерия</option>
                    <option value="Наука">Наука</option>
                    <option value="Образование">Образование</option>
                    <option value="Медицина и здравоохранение">Медицина и здравоохранение</option>
                    <option value="Транспорт и логистика">Транспорт и логистика</option>
                  </select>
                  <button
                    type="button"
                    onClick={() => setShowAllIndustries(true)}
                    className="absolute right-12 top-0 h-full flex items-center text-sm text-indigo-600 hover:text-indigo-800"
                  >
                    Все
                  </button>
                </div>
                <AnimatePresence>
                  {showAllIndustries && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      className="absolute z-10 mt-2 w-full bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden"
                    >
                      <div className="p-3 border-b border-gray-200">
                        <input
                          type="text"
                          value={industrySearch}
                          onChange={(e) => setIndustrySearch(e.target.value)}
                          placeholder="Поиск отраслей..."
                          className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                        />
                      </div>
                      <div className="max-h-60 overflow-y-auto">
                        {filteredIndustries.map((industry) => (
                          <button
                            key={industry}
                            type="button"
                            onClick={() => selectIndustry(industry)}
                            className={`w-full text-left px-4 py-3 hover:bg-indigo-50 ${formData.industry === industry ? 'bg-indigo-100 text-indigo-700' : 'text-gray-700'}`}
                          >
                            {industry}
                          </button>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            </div>

            {/* Уровень опыта */}
            <motion.div 
              whileHover={{ y: -2 }}
              className="space-y-3"
            >
              <label htmlFor="level" className="block text-sm font-medium text-gray-700 flex items-center">
                <FiAward className="mr-2 text-yellow-500" />
                Уровень опыта *
              </label>
              <div className="grid grid-cols-5 gap-2">
                {['Intern', 'Junior', 'Middle', 'Senior', 'Lead'].map(level => (
                  <motion.button
                    key={level}
                    type="button"
                    onClick={() => setFormData(prev => ({ ...prev, level }))}
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.98 }}
                    className={`py-3 px-2 rounded-xl text-sm font-medium transition-all ${formData.level === level ? 'bg-gradient-to-r from-amber-400 to-amber-600 text-white shadow-lg' : 'bg-gray-100 text-gray-700 hover:bg-gray-200 shadow-sm'}`}
                  >
                    {level}
                  </motion.button>
                ))}
              </div>
            </motion.div>

            {/* Описание с AI помощником */}
            <motion.div 
              whileHover={{ y: -2 }}
              className="space-y-3"
            >
              <div className="flex justify-between items-center">
                <label htmlFor="description" className="block text-sm font-medium text-gray-700">
                  Описание вакансии *
                </label>
                <button
                  type="button"
                  onClick={generateDescription}
                  className="flex items-center text-sm text-emerald-600 hover:text-emerald-800"
                >
                  <RiMagicLine className="mr-1" />
                  Сгенерировать AI
                </button>
              </div>
              <textarea
                id="description"
                name="description"
                rows={5}
                required
                value={formData.description}
                onChange={handleChange}
                className="block w-full px-5 py-4 rounded-xl border border-gray-200 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-all duration-300 shadow-sm hover:shadow-md"
                placeholder="Опишите обязанности, требования и условия работы..."
              />
              <AnimatePresence>
                {aiSuggestion && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="mt-2 p-4 bg-blue-50 rounded-lg border border-blue-200"
                  >
                    <div className="flex justify-between items-start">
                      <p className="text-sm text-blue-800">{aiSuggestion}</p>
                      <button
                        type="button"
                        onClick={() => setAiSuggestion('')}
                        className="text-blue-500 hover:text-blue-700"
                      >
                        <FiX />
                      </button>
                    </div>
                    <button
                      type="button"
                      onClick={() => setFormData(prev => ({ ...prev, description: aiSuggestion }))}
                      className="mt-2 text-sm text-blue-600 hover:text-blue-800 underline"
                    >
                      Использовать это описание
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>

            {/* Теги */}
            <motion.div 
              whileHover={{ y: -2 }}
              className="space-y-3"
            >
              <label htmlFor="tags" className="block text-sm font-medium text-gray-700">
                Ключевые навыки
              </label>
              <div className="flex">
                <input
                  type="text"
                  id="tags"
                  value={currentTag}
                  onChange={e => setCurrentTag(e.target.value)}
                  onKeyDown={e => e.key === 'Enter' && (e.preventDefault(), addTag())}
                  className="flex-1 px-5 py-4 rounded-l-xl border border-gray-200 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-all duration-300 shadow-sm"
                  placeholder="React, TypeScript, Node.js..."
                />
                <motion.button
                  type="button"
                  onClick={addTag}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-5 bg-gradient-to-r from-emerald-500 to-teal-500 text-white rounded-r-xl hover:from-emerald-600 hover:to-teal-600 transition-all shadow-md flex items-center"
                >
                  <FiPlus className="text-xl" />
                </motion.button>
              </div>
              <div className="flex flex-wrap gap-2 mt-2">
                {formData.tags.map(tag => (
                  <motion.span 
                    key={tag}
                    layout
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    className="inline-flex items-center px-4 py-2 rounded-full text-sm font-medium bg-gradient-to-r from-blue-100 to-emerald-100 text-gray-800 shadow-sm"
                  >
                    {tag}
                    <button
                      type="button"
                      onClick={() => removeTag(tag)}
                      className="ml-2 text-gray-500 hover:text-gray-700"
                    >
                      <FiX size={16} />
                    </button>
                  </motion.span>
                ))}
              </div>
            </motion.div>

            {/* Кнопка отправки */}
            <motion.div
              onHoverStart={() => setIsHovered(true)}
              onHoverEnd={() => setIsHovered(false)}
              className="pt-6"
            >
              <button
                type="submit"
                disabled={isSubmitting}
                className="relative w-full py-5 px-6 bg-gradient-to-r from-emerald-500 to-blue-500 hover:from-emerald-600 hover:to-blue-600 text-white font-medium rounded-xl shadow-xl transition-all overflow-hidden"
              >
                <motion.span
                  animate={isHovered ? { x: 5 } : { x: 0 }}
                  transition={{ type: 'spring', stiffness: 300 }}
                  className="relative z-10 flex items-center justify-center"
                >
                  {isSubmitting ? (
                    <>
                      <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Публикация...
                    </>
                  ) : (
                    <>
                      Опубликовать вакансию
                      <motion.span
                        animate={isHovered ? { x: 5 } : { x: 0 }}
                        transition={{ type: 'spring', stiffness: 300 }}
                        className="ml-2"
                      >
                        →
                      </motion.span>
                    </>
                  )}
                </motion.span>
                <motion.div
                  initial={{ x: '-100%' }}
                  animate={isHovered ? { x: '0%' } : { x: '-100%' }}
                  transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute inset-0 bg-gradient-to-r from-emerald-600 to-blue-600 mix-blend-overlay"
                />
              </button>
            </motion.div>
          </form>
        </motion.div>
      </div>
    </div>
  );
}