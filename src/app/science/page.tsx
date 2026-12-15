//science.tsx
"use client";
import "@/app/globals.css";
import { useState, useEffect } from "react";
import React from 'react';
import { motion } from 'framer-motion';
import {
  FaLightbulb,
  FaMicrochip,
  FaProjectDiagram,
  FaFlask,
  FaCalendarAlt,
  FaMoneyBill,
  FaUsers,
  FaGraduationCap,
  FaBook,
  FaChartLine,
} from 'react-icons/fa';
import { FiBook, FiUsers, FiStar, FiAward } from 'react-icons/fi';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import AIAssistant from "@/components/ai-assistant";
import Sidebar from "@/components/sidebar";

const tabs = [
  { label: 'Все', id: 'all' },
  { label: 'Проекты', id: 'projects' },
  { label: 'Лаборатории', id: 'laboratories' },
  { label: 'Мероприятия', id: 'activities'  },
  { label: 'Гранты', id: 'grants' },
  { label: 'Исследования', id: 'research' },
  { label: 'Конкурсы', id: 'contests' },
  { label: 'Научные объединения', id: 'associations' }
];

export default function SciencePage() {
  const searchParams = useSearchParams();
  const [activeTab, setActiveTab] = useState<string>('all');
  const [expandedCard, setExpandedCard] = useState<number | null>(null);
  const [categoryData, setCategoryData] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const categories = [
    'projects', 'laboratories', 'activities', 'research', 'contests', 'associations'
  ];

  const toggleExpand = (id: number) => {
    setExpandedCard(expandedCard === id ? null : id);
  };

  const fetchAllData = async () => {
    setLoading(true);
    setError(null);
    try {
      const allData = [];
      
      for (const category of categories) {
        try {
          const response = await fetch(`http://localhost:5000/api/science/${category}`);
          if (response.ok) {
            const data = await response.json();
            allData.push(...data.map((item: any) => ({ ...item, category })));
          }
        } catch (error) {
          console.error(`Error fetching ${category}:`, error);
        }
      }
      
      setCategoryData(allData);
    } catch (error: any) {
      console.error('Error fetching all data:', error);
      setError(`Ошибка при загрузке данных: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  const fetchData = async (category: string) => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(`http://localhost:5000/api/science/${category}`);
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const data = await response.json();
      setCategoryData(data.map((item: any) => ({ ...item, category })));
    } catch (error: any) {
      console.error('Error fetching data:', error);
      setError(`Ошибка при загрузке данных: ${error.message}`);
      setCategoryData([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const category = searchParams.get('category') || 'all';
    
    if (category === 'all') {
      setActiveTab('all');
      fetchAllData();
    } else if (categories.includes(category)) {
      setActiveTab(category);
      fetchData(category);
    } else if (category === 'grants') {
      setActiveTab('grants');
      setCategoryData([]);
    } else {
      setActiveTab('all');
      fetchAllData();
    }
  }, [searchParams]);

  const getFilteredData = (cat: string) => categoryData.filter(item => item.category === cat);

  const renderCategoryData = (item: any, idx: number, cat: string) => {
    switch (cat) {
      case 'projects':
        return (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: idx * 0.1 }}
            className={`bg-white rounded-xl shadow-md overflow-hidden transition-all duration-300 ${expandedCard === idx ? 'lg:col-span-2' : ''}`}
          >
            <div className="md:flex">
              <div className="md:flex-shrink-0 md:w-1/3 bg-gradient-to-br from-purple-500 to-blue-500 p-6 flex items-center justify-center">
                <FaProjectDiagram className="text-white text-6xl opacity-80" />
              </div>
              <div className="p-8 flex-1">
                <div className="uppercase tracking-wide text-sm text-purple-600 font-semibold">Новый проект</div>
                <h3 className="mt-2 text-xl font-bold text-gray-900">{item.title}</h3>
                <p className="mt-3 text-gray-600">
                  {expandedCard === idx ? (
                    <>
                      <span className="font-medium">Организация:</span> {item.organization}<br />
                      <span className="font-medium">Описание:</span> {item.description}<br />
                      <span className="font-medium">Цели:</span> {item.goals}<br />
                      <span className="font-medium">Этап:</span> {item.stage}<br />
                      <span className="font-medium">Вакансии:</span> {item.vacancies || 'Нет информации'}<br />
                      <span className="font-medium">Партнеры:</span> {item.partners || 'Нет информации'}<br />
                      <span className="font-medium">Контакты:</span> {item.contacts}
                    </>
                  ) : (
                    item.description.length > 100 ? `${item.description.substring(0, 100)}...` : item.description
                  )}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-purple-100 text-purple-800">Проект</span>
                </div>
              </div>
            </div>
            <div className="px-8 py-4 bg-gray-50 border-t border-gray-100 flex justify-between items-center">
              <div className="text-sm text-gray-500">
                <span className="font-medium">Добавлено:</span> {new Date(item.createdAt).toLocaleDateString()}
              </div>
              <div className="flex gap-3">
                <button 
                  className="text-purple-600 hover:text-purple-800 font-medium text-sm"
                  onClick={() => toggleExpand(idx)}
                >
                  {expandedCard === idx ? 'Свернуть' : 'Подробнее'}
                </button>
                <Link 
                  href={`/science/all?category=projects`} 
                  className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
                >
                  Подать заявку
                </Link>
              </div>
            </div>
          </motion.div>
        );
      case 'laboratories':
        return (
          <motion.div
            key={idx}
            whileHover={{ y: -5 }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.4, delay: idx * 0.1 }}
            className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-100 hover:shadow-lg transition-all duration-300"
          >
            <div className="h-48 bg-gradient-to-r from-blue-500 to-purple-600 relative overflow-hidden">
              <div className="absolute inset-0 flex items-center justify-center opacity-20">
                <FaFlask className="text-white text-8xl" />
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/70 to-transparent">
                <h3 className="text-white text-xl font-bold">{item.title}</h3>
                <p className="text-white/80 text-sm mt-1">{item.directions}</p>
              </div>
            </div>
            <div className="p-6">
              <div className="flex items-center text-sm text-gray-500 mb-4">
                <FaUsers className="mr-2" />
                <span>Университет: {item.university}</span>
              </div>
              <p className="text-gray-600 mb-6">{item.description || 'Нет описания'}</p>
              <div className="flex justify-between items-center">
                <div className="bg-green-100 text-green-800 text-xs font-medium px-2.5 py-0.5 rounded-full">
                  {item.access || 'Нет информации о вакансиях'}
                </div>
                <Link 
                  href={`/science/all?category=laboratories`} 
                  className="text-purple-600 hover:text-purple-800 font-medium text-sm"
                >
                  Подробнее →
                </Link>
              </div>
            </div>
          </motion.div>
        );
      case 'activities':
        return (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: idx * 0.1 }}
            className="p-6"
          >
            <div className="flex items-start">
              <div className="bg-purple-100 text-purple-800 p-3 rounded-lg mr-4 flex-shrink-0">
                <FaCalendarAlt className="text-xl" />
              </div>
              <div>
                <div className="text-sm text-purple-600 font-medium mb-1">{item.theme}</div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{item.title}</h3>
                <div className="flex items-center text-sm text-gray-500 mb-3">
                  <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  {item.location}
                </div>
                <p className="text-gray-600 mb-4">{item.program}</p>
                <div className="flex justify-between items-center">
                  <div className="text-sm font-medium text-gray-900">{item.date}</div>
                  <Link href={item.registrationLink || '#'} className="text-purple-600 hover:text-purple-800 text-sm font-medium">
                    Зарегистрироваться
                  </Link>
                </div>
              </div>
            </div>
          </motion.div>
        );
      case 'research':
        return (
          <motion.div
            key={idx}
            whileHover={{ y: -5 }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.4, delay: idx * 0.1 }}
            className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-100 hover:shadow-lg transition-all duration-300"
          >
            <div className="h-48 bg-gradient-to-r from-blue-500 to-purple-600 relative overflow-hidden">
              <div className="absolute inset-0 flex items-center justify-center opacity-20">
                <FiBook className="text-white text-8xl" />
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/70 to-transparent">
                <h3 className="text-white text-xl font-bold">{item.title}</h3>
                <p className="text-white/80 text-sm mt-1">{item.relevance}</p>
              </div>
            </div>
            <div className="p-6">
              <div className="flex items-center text-sm text-gray-500 mb-4">
                <FaUsers className="mr-2" />
                <span>Руководитель: {item.leader}</span>
              </div>
              <p className="text-gray-600 mb-6">{item.description || 'Нет описания'}</p>
              <div className="flex justify-between items-center">
                <div className="bg-green-100 text-green-800 text-xs font-medium px-2.5 py-0.5 rounded-full">
                  {item.collaboration || 'Нет информации о сотрудничестве'}
                </div>
                <Link 
                  href={`/science/all?category=research`} 
                  className="text-purple-600 hover:text-purple-800 font-medium text-sm"
                >
                  Подробнее →
                </Link>
              </div>
            </div>
          </motion.div>
        );
      case 'contests':
        return (
          <motion.div
            key={idx}
            whileHover={{ y: -5 }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.4, delay: idx * 0.1 }}
            className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-100 hover:shadow-lg transition-all duration-300"
          >
            <div className="h-48 bg-gradient-to-r from-blue-500 to-purple-600 relative overflow-hidden">
              <div className="absolute inset-0 flex items-center justify-center opacity-20">
                <FiAward className="text-white text-8xl" />
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/70 to-transparent">
                <h3 className="text-white text-xl font-bold">{item.title}</h3>
                <p className="text-white/80 text-sm mt-1">{item.direction}</p>
              </div>
            </div>
            <div className="p-6">
              <div className="flex items-center text-sm text-gray-500 mb-4">
                <FaUsers className="mr-2" />
                <span>Организатор: {item.organizer}</span>
              </div>
              <p className="text-gray-600 mb-6">{item.description || 'Нет описания'}</p>
              <div className="flex justify-between items-center">
                <div className="bg-green-100 text-green-800 text-xs font-medium px-2.5 py-0.5 rounded-full">
                  {item.deadlines || 'Нет информации о дедлайнах'}
                </div>
                <Link 
                  href={item.applicationLink || `/science/all?category=contests`} 
                  className="text-purple-600 hover:text-purple-800 font-medium text-sm"
                >
                  Подать заявку
                </Link>
              </div>
            </div>
          </motion.div>
        );
      case 'associations':
        return (
          <motion.div
            key={idx}
            whileHover={{ y: -5 }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.4, delay: idx * 0.1 }}
            className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-100 hover:shadow-lg transition-all duration-300"
          >
            <div className="h-48 bg-gradient-to-r from-blue-500 to-purple-600 relative overflow-hidden">
              <div className="absolute inset-0 flex items-center justify-center opacity-20">
                <FiUsers className="text-white text-8xl" />
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/70 to-transparent">
                <h3 className="text-white text-xl font-bold">{item.title}</h3>
                <p className="text-white/80 text-sm mt-1">{item.theme}</p>
              </div>
            </div>
            <div className="p-6">
              <div className="flex items-center text-sm text-gray-500 mb-4">
                <FaUsers className="mr-2" />
                <span>Организация: {item.organization}</span>
              </div>
              <p className="text-gray-600 mb-6">{item.activities || 'Нет описания'}</p>
              <div className="flex justify-between items-center">
                <div className="bg-green-100 text-green-800 text-xs font-medium px-2.5 py-0.5 rounded-full">
                  {item.membership || 'Нет информации о членстве'}
                </div>
                <Link 
                  href={`/science/all?category=associations`} 
                  className="text-purple-600 hover:text-purple-800 font-medium text-sm"
                >
                  Подробнее →
                </Link>
              </div>
            </div>
          </motion.div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="bg-gradient-to-b from-gray-50 to-white text-gray-900 min-h-screen">
       {/* Sidebar */}
            <Sidebar />
            
      {/* Hero секция с фоновым изображением */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="/img/science-background.jpg"
            alt="Научная экосистема"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-black/20"></div>
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <motion.h1 
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-5xl md:text-6xl font-bold text-white mb-6 drop-shadow-lg"
            >
              Научная экосистема
            </motion.h1>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto drop-shadow-md"
            >
              Объединяем студентов, исследователей и инновации для решения глобальных вызовов
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="mt-10"
            >
              <Link href="/science/all" className="bg-purple-600 hover:bg-purple-700 text-white font-medium py-3 px-8 rounded-full shadow-lg transition-all duration-300 transform hover:scale-105">
                Присоединиться к сообществу
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Навигация */}
      <nav className="flex overflow-x-auto py-4 space-x-8 hide-scrollbar">
        {tabs.map((tab) => (
          <Link
            key={tab.id}
            href={`/science/all?category=${tab.id}`}
            className={`whitespace-nowrap px-4 py-2 font-medium rounded-full transition-all ${activeTab === tab.id ? 'bg-purple-100 text-purple-700' : 'text-gray-500 hover:text-gray-700 hover:bg-gray-100'}`}
            onClick={() => setActiveTab(tab.id)}
          >
            {tab.label}
          </Link>
        ))}
      </nav>

      {/* Миссия и ключевые направления */}
      <section id="mission" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-gradient-to-r from-purple-50 to-blue-50 rounded-3xl p-8 md:p-12 shadow-inner"
          >
            <div className="flex flex-col md:flex-row items-center gap-8">
              <div className="flex-1">
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                  Наша <span className="text-purple-600">миссия</span>
                </h2>
                <p className="text-lg text-gray-700 mb-6">
                  Мы создаем экосистему для междисциплинарных исследований, где студенты и ученые могут совместно работать над инновационными проектами, получать финансирование и делиться знаниями.
                </p>
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex items-center">
                    <div className="bg-purple-100 p-3 rounded-full mr-3">
                      <FaUsers className="text-purple-600 text-xl" />
                    </div>
                    <span className="font-medium">500+ участников</span>
                  </div>
                  <div className="flex items-center">
                    <div className="bg-blue-100 p-3 rounded-full mr-3">
                      <FaProjectDiagram className="text-blue-600 text-xl" />
                    </div>
                    <span className="font-medium">120+ проектов</span>
                  </div>
                  <div className="flex items-center">
                    <div className="bg-green-100 p-3 rounded-full mr-3">
                      <FaMoneyBill className="text-green-600 text-xl" />
                    </div>
                    <span className="font-medium">2.5M+ финансирования</span>
                  </div>
                  <div className="flex items-center">
                    <div className="bg-orange-100 p-3 rounded-full mr-3">
                      <FaBook className="text-orange-600 text-xl" />
                    </div>
                    <span className="font-medium">80+ публикаций</span>
                  </div>
                </div>
              </div>
              <div className="flex-1">
                <div className="relative h-64 md:h-80 bg-gradient-to-br from-purple-500 to-blue-500 rounded-2xl overflow-hidden shadow-xl">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <FaLightbulb className="text-white text-6xl opacity-20" />
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-6">
                    <h3 className="text-white text-xl font-semibold">Инновации через коллаборацию</h3>
                    <p className="text-white/80 mt-2">Объединяем разные дисциплины для прорывных открытий</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Основные научные направления */}
      <section id="directions" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Основные <span className="text-purple-600">направления</span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { 
                icon: <FaMicrochip className="text-4xl text-purple-600" />, 
                title: 'Искусственный интеллект', 
                desc: 'Разработка алгоритмов машинного обучения, компьютерного зрения и обработки естественного языка для решения прикладных задач.',
                stats: '15+ проектов, 3 лаборатории'
              },
              { 
                icon: <FaFlask className="text-4xl text-blue-600" />, 
                title: 'Биотехнологии', 
                desc: 'Исследования в области генной инженерии, синтетической биологии и разработки новых биоматериалов.',
                stats: '8 стартапов, 12 патентов'
              },
              { 
                icon: <FaChartLine className="text-4xl text-green-600" />, 
                title: 'Data Science', 
                desc: 'Анализ больших данных, прогнозное моделирование и визуализация сложных информационных потоков.',
                stats: '20+ публикаций, 5 грантов'
              },
              { 
                icon: <FaGraduationCap className="text-4xl text-orange-600" />, 
                title: 'Образовательные технологии', 
                desc: 'Разработка инновационных методов обучения с использованием VR/AR и адаптивных образовательных платформ.',
                stats: '10 курсов, 3 000+ студентов'
              },
              { 
                icon: <FaProjectDiagram className="text-4xl text-red-600" />, 
                title: 'Киберфизические системы', 
                desc: 'Создание интеллектуальных систем управления для промышленности и умных городов.',
                stats: '7 коллабораций, 2 пилотных проекта'
              },
              { 
                icon: <FaLightbulb className="text-4xl text-yellow-600" />, 
                title: 'Чистые технологии', 
                desc: 'Исследования в области возобновляемой энергетики, переработки отходов и устойчивого развития.',
                stats: '4 международных проекта, €1.2M финансирования'
              }
            ].map((item, idx) => (
              <motion.div
                key={idx}
                whileHover={{ y: -5 }}
                whileTap={{ scale: 0.98 }}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-100 hover:shadow-lg transition-all duration-300"
              >
                <div className="p-6">
                  <div className="mb-4">{item.icon}</div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{item.title}</h3>
                  <p className="text-gray-600 mb-4">{item.desc}</p>
                  <div className="text-sm text-gray-500 font-medium">{item.stats}</div>
                </div>
                <div className="px-6 py-4 bg-gray-50 border-t border-gray-100">
                  <Link 
                    href="/science/all?category=projects" 
                    className="text-purple-600 font-medium hover:text-purple-700 transition-colors"
                  >
                    Узнать больше →
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Актуальные проекты */}
      {(activeTab === 'all' || activeTab === 'projects') && (
        <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-6">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
                  Актуальные <span className="text-purple-600">проекты</span>
                </h2>
                <p className="text-lg text-gray-600">
                  Исследовательские инициативы, открытые для участия
                </p>
              </div>
            </div>

            {loading ? (
              <div className="text-center py-16">
                <div className="animate-spin rounded-full h-20 w-20 border-b-4 border-purple-600 mx-auto"></div>
                <p className="mt-6 text-gray-600">Загрузка данных...</p>
              </div>
            ) : error ? (
              <div className="text-center py-16 text-red-600">{error}</div>
            ) : (() => {
              const data = getFilteredData('projects');
              return data.length > 0 ? (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  {data.map((item, idx) => renderCategoryData(item, idx, 'projects'))}
                </div>
              ) : (
                <div className="text-center py-16 text-gray-600">
                  Нет доступных проектов. Создайте новый контент на странице Science1.
                </div>
              );
            })()}

            <div className="mt-12 text-center">
              <Link href="/science/all" className="inline-flex items-center px-6 py-3 border border-gray-300 shadow-sm text-base font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none">
                Показать все проекты
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* Лаборатории */}
      {(activeTab === 'all' || activeTab === 'laboratories') && (
        <section id="laboratories" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
          <div className="max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-16"
            >
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Лаборатории
              </h2>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                Научные группы, открытые для сотрудничества со студентами
              </p>
            </motion.div>

            {loading ? (
              <div className="text-center py-16">
                <div className="animate-spin rounded-full h-20 w-20 border-b-4 border-purple-600 mx-auto"></div>
                <p className="mt-6 text-gray-600">Загрузка данных...</p>
              </div>
            ) : error ? (
              <div className="text-center py-16 text-red-600">{error}</div>
            ) : (() => {
              const data = getFilteredData('laboratories');
              return data.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {data.map((item, idx) => renderCategoryData(item, idx, 'laboratories'))}
                </div>
              ) : (
                <div className="text-center py-16 text-gray-600">
                  Нет доступных лабораторий. Создайте новый контент на странице Science1.
                </div>
              );
            })()}
          </div>
        </section>
      )}

      {/* Мероприятия */}
      {(activeTab === 'all' || activeTab === 'activities') && (
        <section id="events" className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-6">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
                  Мероприятия
                </h2>
                <p className="text-lg text-gray-600">
                  Конференции, семинары и встречи научного сообщества
                </p>
              </div>
              <button className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-lg font-medium transition-colors">
                Весь календарь
              </button>
            </div>

            {loading ? (
              <div className="text-center py-16">
                <div className="animate-spin rounded-full h-20 w-20 border-b-4 border-purple-600 mx-auto"></div>
                <p className="mt-6 text-gray-600">Загрузка данных...</p>
              </div>
            ) : error ? (
              <div className="text-center py-16 text-red-600">{error}</div>
            ) : (() => {
              const data = getFilteredData('activities');
              return data.length > 0 ? (
                <div className="bg-white rounded-xl shadow-md overflow-hidden">
                  <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-gray-200">
                    {data.map((item, idx) => renderCategoryData(item, idx, 'activities'))}
                  </div>
                </div>
              ) : (
                <div className="text-center py-16 text-gray-600">
                  Нет доступных мероприятий. Создайте новый контент на странице Science1.
                </div>
              );
            })()}
          </div>
        </section>
      )}

      {/* Исследования */}
      {(activeTab === 'all' || activeTab === 'research') && (
        <section id="research" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
          <div className="max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-16"
            >
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Исследования
              </h2>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                Научные исследования, открытые для сотрудничества
              </p>
            </motion.div>

            {loading ? (
              <div className="text-center py-16">
                <div className="animate-spin rounded-full h-20 w-20 border-b-4 border-purple-600 mx-auto"></div>
                <p className="mt-6 text-gray-600">Загрузка данных...</p>
              </div>
            ) : error ? (
              <div className="text-center py-16 text-red-600">{error}</div>
            ) : (() => {
              const data = getFilteredData('research');
              return data.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {data.map((item, idx) => renderCategoryData(item, idx, 'research'))}
                </div>
              ) : (
                <div className="text-center py-16 text-gray-600">
                  Нет доступных исследований. Создайте новый контент на странице Science1.
                </div>
              );
            })()}
          </div>
        </section>
      )}

      {/* Конкурсы */}
      {(activeTab === 'all' || activeTab === 'contests') && (
        <section id="contests" className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
          <div className="max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-16"
            >
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Конкурсы
              </h2>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                Научные конкурсы для студентов и исследователей
              </p>
            </motion.div>

            {loading ? (
              <div className="text-center py-16">
                <div className="animate-spin rounded-full h-20 w-20 border-b-4 border-purple-600 mx-auto"></div>
                <p className="mt-6 text-gray-600">Загрузка данных...</p>
              </div>
            ) : error ? (
              <div className="text-center py-16 text-red-600">{error}</div>
            ) : (() => {
              const data = getFilteredData('contests');
              return data.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {data.map((item, idx) => renderCategoryData(item, idx, 'contests'))}
                </div>
              ) : (
                <div className="text-center py-16 text-gray-600">
                  Нет доступных конкурсов. Создайте новый контент на странице Science1.
                </div>
              );
            })()}
          </div>
        </section>
      )}

      {/* Научные объединения */}
      {(activeTab === 'all' || activeTab === 'associations') && (
        <section id="associations" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
          <div className="max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-16"
            >
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Научные объединения
              </h2>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                Сообщества для обмена знаниями и совместной работы
              </p>
            </motion.div>

            {loading ? (
              <div className="text-center py-16">
                <div className="animate-spin rounded-full h-20 w-20 border-b-4 border-purple-600 mx-auto"></div>
                <p className="mt-6 text-gray-600">Загрузка данных...</p>
              </div>
            ) : error ? (
              <div className="text-center py-16 text-red-600">{error}</div>
            ) : (() => {
              const data = getFilteredData('associations');
              return data.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {data.map((item, idx) => renderCategoryData(item, idx, 'associations'))}
                </div>
              ) : (
                <div className="text-center py-16 text-gray-600">
                  Нет доступных научных объединений. Создайте новый контент на странице Science1.
                </div>
              );
            })()}
          </div>
        </section>
      )}

      {/* Гранты и финансирование */}
      {(activeTab === 'all' || activeTab === 'grants') && (
        <section id="grants" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
          <div className="max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-16"
            >
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Гранты и <span className="text-purple-600">финансирование</span>
              </h2>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                Возможности для поддержки ваших исследовательских инициатив
              </p>
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2">
                <div className="bg-gradient-to-r from-purple-500 to-blue-600 rounded-xl shadow-xl overflow-hidden">
                  <div className="p-8 text-white">
                    <div className="flex items-center mb-4">
                      <div className="bg-white/20 p-2 rounded-lg mr-4">
                        <FaMoneyBill className="text-2xl" />
                      </div>
                      <h3 className="text-xl font-bold">Главный грант месяца</h3>
                    </div>
                    <h2 className="text-3xl font-bold mb-4">Молодежные исследовательские инициативы</h2>
                    <p className="text-white/90 mb-6">
                      Программа поддержки студентов и аспирантов, проводящих междисциплинарные исследования. Максимальный размер финансирования - 500 000 долларов на 1 год.
                    </p>
                    <div className="grid grid-cols-2 gap-4 mb-6">
                      <div>
                        <div className="text-sm text-white/70 mb-1">Дедлайн</div>
                        <div className="font-bold">15 ноября 2025</div>
                      </div>
                      <div>
                        <div className="text-sm text-white/70 mb-1">Общий фонд</div>
                        <div className="font-bold">5 000 000 тг.</div>
                      </div>
                    </div>
                    <button className="bg-white text-purple-600 hover:bg-gray-100 font-medium px-6 py-3 rounded-lg transition-colors">
                      Подать заявку
                    </button>
                  </div>
                </div>
              </div>

              <div className="space-y-6">
                {[
                  {
                    title: "Стартап-грант для инновационных проектов",
                    amount: "до 2 500 000 тг.",
                    deadline: "30 октября 2025",
                    type: "Стартапы"
                  },
                  {
                    title: "Стипендии на международные конференции",
                    amount: "500 000 тг.",
                    deadline: "Каждый месяц 1 числа",
                    type: "Поездки"
                  },
                  {
                    title: "Фонд фундаментальных исследований",
                    amount: "до 1 000 000 тг.",
                    deadline: "20 декабря 2025",
                    type: "Фундаментальная наука"
                  }
                ].map((grant, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: idx * 0.1 }}
                    className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow"
                  >
                    <div className="flex justify-between items-start mb-3">
                      <h3 className="font-bold text-gray-900">{grant.title}</h3>
                      <span className="bg-purple-100 text-purple-800 text-xs font-medium px-2.5 py-0.5 rounded-full">
                        {grant.type}
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <div>
                        <div className="text-sm text-gray-500">До</div>
                        <div className="font-medium text-gray-900">{grant.amount}</div>
                      </div>
                      <div className="text-right">
                        <div className="text-sm text-gray-500">Дедлайн</div>
                        <div className="font-medium text-gray-900">{grant.deadline}</div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Призыв к действию */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-purple-600 to-blue-600">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Готовы начать научный путь?</h2>
            <p className="text-xl text-white/90 mb-8">
              Присоединяйтесь к нашему научному сообществу и получите доступ к уникальным возможностям для исследований и развития
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <button className="bg-white text-purple-600 hover:bg-gray-100 font-medium px-8 py-4 rounded-lg text-lg transition-colors shadow-lg">
                Подать заявку на участие
              </button>
              <button className="bg-transparent border-2 border-white text-white hover:bg-white/10 font-medium px-8 py-4 rounded-lg text-lg transition-colors">
                Узнать больше
              </button>
            </div>
          </motion.div>
        </div>
      </section>
      <AIAssistant />
    </div>
  );
}