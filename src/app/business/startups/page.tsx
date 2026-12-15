// business/startups/page.tsx
"use client";

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import StartupCard from '@/components/StartupCard';
import SkeletonCard from '@/components/SkeletonCard';
import { FaFilter, FaSearch, FaPlus, FaChartLine } from 'react-icons/fa';
import AIAssistant from "@/components/ai-assistant";
import Sidebar from "@/components/sidebar";

interface TeamMember {
  name: string;
  role: string;
  linkedin?: string;
}

interface StartupMetrics {
  growth: number;
  teamSize: number;
  mrr?: number;
  users?: number;
  revenue?: number;
}

interface Startup {
  _id: string;
  name: string;
  description: string;
  stage: "idea" | "prototype" | "launch" | "scale";
  industry: string[];
  funding: number;
  team: TeamMember[];
  metrics: StartupMetrics;
  investors: string[];
  accelerators: string[];
  status: "active" | "fundraising" | "acquired" | "closed";
  logo?: string;
  website?: string;
  founded: string;
  location: string;
  rating: number;
  traction: string[];
  fundingRound: string;
  matchingInvestors: string[];
  views: number;
  likes: number;
  shares: number;
  createdAt: string;
}

export default function StartupsPage() {
  const router = useRouter();
  const [startups, setStartups] = useState<Startup[]>([]);
  const [filteredStartups, setFilteredStartups] = useState<Startup[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedIndustry, setSelectedIndustry] = useState('all');
  const [selectedStage, setSelectedStage] = useState('all');
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  
  // Фильтры
  const industries = ['AI', 'FinTech', 'HealthTech', 'CleanTech', 'SaaS', 'Blockchain', 'E-commerce', 'EdTech', 'FoodTech'];
  const stages = [
    { value: 'idea', label: 'Идея' },
    { value: 'prototype', label: 'Прототип' },
    { value: 'launch', label: 'Запуск' },
    { value: 'scale', label: 'Масштабирование' }
  ];
  const statuses = [
    { value: 'active', label: 'Активный' },
    { value: 'fundraising', label: 'Ищет инвестиции' },
    { value: 'acquired', label: 'Приобретен' },
    { value: 'closed', label: 'Закрыт' }
  ];

  // Загрузка стартапов
const fetchStartups = async () => {
  try {
    setLoading(true);
    const queryParams = new URLSearchParams({
      page: page.toString(),
      limit: '12',
      ...(selectedIndustry !== 'all' && { industry: selectedIndustry }),
      ...(selectedStage !== 'all' && { stage: selectedStage }),
      ...(selectedStatus !== 'all' && { status: selectedStatus }),
      ...(searchTerm && { search: searchTerm })
    });

    const response = await fetch(`http://localhost:5000/api/startups?${queryParams}`);
    
    console.log('Запрос к API:', `http://localhost:5000/api/startups?${queryParams}`);
    console.log('Статус ответа:', response.status);
    
    if (!response.ok) {
      throw new Error(`Ошибка API: ${response.status} ${response.statusText}`);
    }
    
    const data = await response.json();
    console.log('Данные от API:', data);
    
    // ВАЖНО: Проверяем, есть ли данные
    if (!data.startups || data.startups.length === 0) {
      console.log('API вернул пустой массив стартапов');
      // Используем демо-данные ТОЛЬКО если API ничего не вернул
      const demoStartups = getDemoStartups();
      setStartups(demoStartups);
      setFilteredStartups(demoStartups);
    } else {
      // Преобразуем данные из API
      const formattedStartups: Startup[] = data.startups.map((startup: any) => ({
        ...startup,
        stage: startup.stage as "idea" | "prototype" | "launch" | "scale",
        status: startup.status as "active" | "fundraising" | "acquired" | "closed",
        metrics: startup.metrics || { growth: 0, teamSize: 1 },
        team: startup.team || [],
        investors: startup.investors || [],
        accelerators: startup.accelerators || [],
        traction: startup.traction || [],
        matchingInvestors: startup.matchingInvestors || [],
        rating: startup.rating || 0,
        views: startup.views || 0,
        likes: startup.likes || 0,
        shares: startup.shares || 0,
        createdAt: startup.createdAt || new Date().toISOString()
      }));
      
      setStartups(formattedStartups);
      setFilteredStartups(formattedStartups);
    }
    
    setTotalPages(data.totalPages || 1);
  } catch (error) {
    console.error('Ошибка загрузки стартапов:', error);
    // Используем демо-данные при ошибке
    const demoStartups = getDemoStartups();
    setStartups(demoStartups);
    setFilteredStartups(demoStartups);
    setTotalPages(1);
  } finally {
    setLoading(false);
  }
};

  // Демо-данные для тестирования
  const getDemoStartups = (): Startup[] => [
    {
      _id: '1',
      name: 'NeuroTech AI',
      description: 'ИИ-платформа для анализа медицинских изображений с точностью 98%',
      stage: 'scale',
      industry: ['AI', 'HealthTech', 'Medical'],
      funding: 2500000,
      team: [
        { name: 'Алексей Петров', role: 'CEO' },
        { name: 'Мария Иванова', role: 'CTO' }
      ],
      metrics: { growth: 45, teamSize: 15, revenue: 500000 },
      investors: ['YC', 'Sequoia'],
      accelerators: ['Y Combinator'],
      status: 'fundraising',
      logo: '',
      website: 'https://neurotech.ai',
      founded: '2022',
      location: 'Силиконовая Долина',
      rating: 4.8,
      traction: ['100+ клиников', 'Ежемесячный рост 25%'],
      fundingRound: 'Series A',
      matchingInvestors: ['Sequoia Capital', 'Andreessen Horowitz'],
      views: 1245,
      likes: 89,
      shares: 42,
      createdAt: '2024-01-15'
    },
    {
      _id: '2',
      name: 'EcoCharge',
      description: 'Умные зарядные станции для электромобилей с AI-оптимизацией',
      stage: 'launch',
      industry: ['CleanTech', 'Mobility', 'Energy'],
      funding: 800000,
      team: [
        { name: 'Дмитрий Смирнов', role: 'Founder' }
      ],
      metrics: { growth: 120, teamSize: 8 },
      investors: ['Techstars', 'Local VC'],
      accelerators: ['Techstars'],
      status: 'active',
      logo: '',
      website: 'https://ecocharge.com',
      founded: '2023',
      location: 'Берлин',
      rating: 4.5,
      traction: ['50 установок', 'Партнерство с Tesla'],
      fundingRound: 'Seed',
      matchingInvestors: ['Climate Tech VC', 'Energy Impact Partners'],
      views: 892,
      likes: 67,
      shares: 23,
      createdAt: '2024-01-12'
    },
    {
      _id: '3',
      name: 'FinSecure',
      description: 'Blockchain-решение для безопасных финансовых транзакций',
      stage: 'prototype',
      industry: ['FinTech', 'Blockchain', 'Security'],
      funding: 350000,
      team: [
        { name: 'Ольга Козлова', role: 'CEO' },
        { name: 'Иван Новиков', role: 'CTO' }
      ],
      metrics: { growth: 80, teamSize: 6 },
      investors: ['500 Startups'],
      accelerators: ['500 Global'],
      status: 'fundraising',
      logo: '',
      website: 'https://finsecure.io',
      founded: '2023',
      location: 'Сингапур',
      rating: 4.6,
      traction: ['Прототип готов', 'Тестирование с 3 банками'],
      fundingRound: 'Pre-Seed',
      matchingInvestors: ['Coinbase Ventures', 'Binance Labs'],
      views: 567,
      likes: 45,
      shares: 18,
      createdAt: '2024-01-10'
    }
  ];

  useEffect(() => {
    fetchStartups();
  }, [page, selectedIndustry, selectedStage, selectedStatus]);

  // Поиск с debounce - ЭТО ГЛАВНОЕ ИСПРАВЛЕНИЕ
useEffect(() => {
  const timer = setTimeout(() => {
    if (searchTerm.trim()) {
      const searchLower = searchTerm.toLowerCase();
      const filtered = startups.filter(startup => {
        return (
          startup.name.toLowerCase().includes(searchLower) ||
          startup.description.toLowerCase().includes(searchLower) ||
          (startup.industry && startup.industry.some(ind => 
            ind.toLowerCase().includes(searchLower)
          )) ||
          startup.location.toLowerCase().includes(searchLower) ||
          (startup.traction && startup.traction.some(t => 
            t.toLowerCase().includes(searchLower)
          ))
        );
      });
      setFilteredStartups(filtered);
    } else {
      // Если поиск пустой, показываем ВСЕ стартапы (не пустой массив!)
      setFilteredStartups(startups.length > 0 ? startups : getDemoStartups());
    }
  }, 300);

  return () => clearTimeout(timer);
}, [searchTerm, startups]); // Добавляем startups в зависимости

  // Сброс всех фильтров
  const resetFilters = () => {
    setSearchTerm('');
    setSelectedIndustry('all');
    setSelectedStage('all');
    setSelectedStatus('all');
    setPage(1);
  };

  const handleStartupClick = (id: string) => {
    router.push(`/business/startups/${id}`);
  };

  const handleCreateStartup = () => {
    router.push('/business/startups/create');
  };

  const totalFunding = startups.reduce((sum, startup) => sum + startup.funding, 0);
  const fundraisingCount = startups.filter(s => s.status === 'fundraising').length;
  const avgRating = startups.length > 0 
    ? startups.reduce((sum, startup) => sum + startup.rating, 0) / startups.length 
    : 0;

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 to-black py-8 px-4 sm:px-6 lg:px-8">
      <Sidebar />
      <div className="max-w-7xl mx-auto">
        {/* Заголовок и кнопка создания */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
          <div>
            <h1 className="text-4xl font-bold text-white mb-2">🚀 Каталог стартапов</h1>
            <p className="text-gray-400">Найдите инновационные проекты для инвестиций или сотрудничества</p>
          </div>
          <button
            onClick={handleCreateStartup}
            className="flex items-center px-6 py-3 bg-gradient-to-r from-fuchsia-500 to-cyan-500 text-white rounded-full font-semibold hover:opacity-90 transition-opacity"
          >
            <FaPlus className="mr-2" />
            Добавить стартап
          </button>
        </div>

        {/* Поиск и фильтры */}
        <div className="bg-gray-900/50 backdrop-blur-xl rounded-2xl p-6 border border-gray-700/50 mb-8">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
            {/* Поиск */}
            <div className="lg:col-span-2">
              <div className="relative">
                <FaSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  placeholder="Поиск по названию, описанию, отрасли..."
                  className="w-full pl-12 pr-4 py-3 bg-gray-800/50 border border-gray-700/50 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-fuchsia-500"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>

            {/* Фильтры */}
            <div className="flex flex-wrap gap-2 lg:col-span-2">
              <select
                className="flex-1 min-w-[150px] px-4 py-3 bg-gray-800/50 border border-gray-700/50 rounded-xl text-white focus:outline-none focus:border-cyan-500"
                value={selectedIndustry}
                onChange={(e) => setSelectedIndustry(e.target.value)}
              >
                <option value="all">Все отрасли</option>
                {industries.map(industry => (
                  <option key={industry} value={industry.toLowerCase()}>{industry}</option>
                ))}
              </select>

              <select
                className="flex-1 min-w-[150px] px-4 py-3 bg-gray-800/50 border border-gray-700/50 rounded-xl text-white focus:outline-none focus:border-cyan-500"
                value={selectedStage}
                onChange={(e) => setSelectedStage(e.target.value)}
              >
                <option value="all">Все стадии</option>
                {stages.map(stage => (
                  <option key={stage.value} value={stage.value}>{stage.label}</option>
                ))}
              </select>

              <select
                className="flex-1 min-w-[150px] px-4 py-3 bg-gray-800/50 border border-gray-700/50 rounded-xl text-white focus:outline-none focus:border-cyan-500"
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
              >
                <option value="all">Все статусы</option>
                {statuses.map(status => (
                  <option key={status.value} value={status.value}>{status.label}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Статистика */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-gray-900/30 backdrop-blur-xl rounded-xl p-4 border border-gray-700/50 text-center">
            <div className="text-2xl font-bold text-white mb-1">{startups.length}</div>
            <div className="text-gray-400 text-sm">Всего стартапов</div>
          </div>
          <div className="bg-gray-900/30 backdrop-blur-xl rounded-xl p-4 border border-gray-700/50 text-center">
            <div className="text-2xl font-bold text-cyan-400 mb-1">
              {fundraisingCount}
            </div>
            <div className="text-gray-400 text-sm">Ищут инвестиции</div>
          </div>
          <div className="bg-gray-900/30 backdrop-blur-xl rounded-xl p-4 border border-gray-700/50 text-center">
            <div className="text-2xl font-bold text-green-400 mb-1">
              ${(totalFunding / 1000000).toFixed(1)}M
            </div>
            <div className="text-gray-400 text-sm">Общий объем инвестиций</div>
          </div>
          <div className="bg-gray-900/30 backdrop-blur-xl rounded-xl p-4 border border-gray-700/50 text-center">
            <div className="text-2xl font-bold text-yellow-400 mb-1">
              {avgRating.toFixed(1)}
            </div>
            <div className="text-gray-400 text-sm">Средний рейтинг</div>
          </div>
        </div>

        {/* Сетка стартапов */}
        {loading ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <SkeletonCard key={i} />
            ))}
          </div>
        ) : filteredStartups.length > 0 ? (
          <>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredStartups.map((startup) => (
                <StartupCard 
                  key={startup._id} 
                  startup={startup}
                  onClick={handleStartupClick}
                />
              ))}
            </div>

            {/* Пагинация */}
            {totalPages > 1 && (
              <div className="flex justify-center mt-8">
                <div className="flex space-x-2">
                  <button
                    onClick={() => setPage(prev => Math.max(prev - 1, 1))}
                    disabled={page === 1}
                    className="px-4 py-2 bg-gray-800/50 border border-gray-700/50 rounded-lg text-white disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-700/50"
                  >
                    Назад
                  </button>
                  {[...Array(Math.min(totalPages, 5))].map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setPage(i + 1)}
                      className={`px-4 py-2 rounded-lg ${
                        page === i + 1
                          ? 'bg-gradient-to-r from-fuchsia-500 to-cyan-500 text-white'
                          : 'bg-gray-800/50 border border-gray-700/50 text-white hover:bg-gray-700/50'
                      }`}
                    >
                      {i + 1}
                    </button>
                  ))}
                  <button
                    onClick={() => setPage(prev => Math.min(prev + 1, totalPages))}
                    disabled={page === totalPages}
                    className="px-4 py-2 bg-gray-800/50 border border-gray-700/50 rounded-lg text-white disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-700/50"
                  >
                    Вперед
                  </button>
                </div>
              </div>
            )}
          </>
        ) : (
          <div className="text-center py-12">
            <div className="text-4xl mb-4">🚀</div>
            <h3 className="text-xl font-bold text-white mb-2">Стартапы не найдены</h3>
            <p className="text-gray-400 mb-6">Попробуйте изменить параметры поиска</p>
            <button
              onClick={resetFilters}
              className="px-6 py-2 bg-gray-800/50 border border-gray-700/50 rounded-lg text-white hover:bg-gray-700/50"
            >
              Сбросить фильтры
            </button>
          </div>
        )}
      </div>
      <AIAssistant />
    </div>
  );
}