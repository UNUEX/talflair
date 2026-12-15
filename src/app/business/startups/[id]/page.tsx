//business/startups/[id]/page.tsx
"use client";

import React, { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { 
  FaMapMarkerAlt, FaMoneyBillWave, FaUsers, FaRocket, 
  FaChartLine, FaTrophy, FaHeart, FaShare, FaHandshake,
  FaExternalLinkAlt, FaCalendar, FaIndustry, FaStar,
  FaArrowLeft, FaVideo, FaLink, FaUser
} from 'react-icons/fa';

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
  cac?: number;
  ltv?: number;
}

interface Startup {
  _id: string;
  name: string;
  description: string;
  stage: "idea" | "prototype" | "launch" | "scale";
  industry: string[];
  funding: number;
  team: TeamMember[];
  pitchVideo?: string;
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
  author: {
    name: string;
    type: string;
  };
}

export default function StartupDetailPage() {
  const params = useParams();
  const router = useRouter();
  const [startup, setStartup] = useState<Startup | null>(null);
  const [loading, setLoading] = useState(true);
  const [liked, setLiked] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');

  const id = params.id as string;

  useEffect(() => {
    fetchStartup();
  }, [id]);

const fetchStartup = async () => {
  try {
    setLoading(true);
    // Изменяем URL - добавляем полный путь к серверу
    const response = await fetch(`http://localhost:5000/api/startups/${id}`);
    // ИЛИ используйте переменную окружения
    // const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/startups/${id}`);
    
    if (!response.ok) {
      throw new Error('Failed to fetch startup');
    }
    
    const data = await response.json();
    
    const formattedStartup: Startup = {
      ...data,
      stage: data.stage as "idea" | "prototype" | "launch" | "scale",
      status: data.status as "active" | "fundraising" | "acquired" | "closed",
      metrics: data.metrics || { growth: 0, teamSize: 1 },
      team: data.team || [],
      investors: data.investors || [],
      accelerators: data.accelerators || [],
      traction: data.traction || [],
      matchingInvestors: data.matchingInvestors || [],
      rating: data.rating || 0,
      views: data.views || 0,
      likes: data.likes || 0,
      shares: data.shares || 0,
      createdAt: data.createdAt
    };
    
    setStartup(formattedStartup);
  } catch (error) {
    console.error('Error fetching startup:', error);
    setStartup(getDemoStartup(id));
  } finally {
    setLoading(false);
  }
};

// Демо-данные для тестирования
const getDemoStartup = (id: string): Startup => {
  const demoData: Record<string, Startup> = {
    '1': {
      _id: '1',
      name: 'NeuroTech AI',
      description: 'ИИ-платформа для анализа медицинских изображений с точностью 98%. Наша технология помогает врачам быстрее и точнее диагностировать заболевания, сокращая время анализа с часов до минут. Платформа уже используется в 100+ клиниках по всему миру и показывает ежемесячный рост 25%.',
      stage: 'scale' as const,
      industry: ['AI', 'HealthTech', 'Medical Imaging'],
      funding: 2500000,
      team: [
        { name: 'Алексей Петров', role: 'CEO', linkedin: 'https://linkedin.com/in/alexey-petrov' },
        { name: 'Мария Иванова', role: 'CTO', linkedin: 'https://linkedin.com/in/maria-ivanova' },
        { name: 'Иван Сидоров', role: 'Lead ML Engineer', linkedin: 'https://linkedin.com/in/ivan-sidorov' },
        { name: 'Екатерина Волкова', role: 'Head of Product' }
      ],
      pitchVideo: 'https://youtube.com/watch?v=neurotech-pitch',
      metrics: { 
        growth: 45, 
        teamSize: 15, 
        mrr: 500000, 
        users: 1500, 
        revenue: 6000000,
        cac: 150,
        ltv: 1200
      },
      investors: ['Y Combinator', 'Sequoia Capital', 'Andreessen Horowitz'],
      accelerators: ['Y Combinator W24'],
      status: 'fundraising' as const,
      logo: '',
      website: 'https://neurotech.ai',
      founded: '2022',
      location: 'Силиконовая Долина, США',
      rating: 4.8,
      traction: [
        '100+ клиник используют платформу',
        'Ежемесячный рост пользователей 25%',
        'Точность диагностики 98%',
        'Интеграция с 50+ медицинскими системами'
      ],
      fundingRound: 'Series A',
      matchingInvestors: ['Sequoia Capital', 'Andreessen Horowitz', 'Khosla Ventures'],
      views: 1245,
      likes: 89,
      shares: 42,
      author: { name: 'Алексей Петров', type: 'user' },
    },
    '2': {
      _id: '2',
      name: 'EcoCharge',
      description: 'Умные зарядные станции для электромобилей с AI-оптимизацией энергопотребления. Наша система анализирует энергосеть в реальном времени и оптимизирует зарядку для снижения нагрузки на сеть и стоимости электроэнергии для пользователей.',
      stage: 'launch' as const,
      industry: ['CleanTech', 'Mobility', 'Energy', 'IoT'],
      funding: 800000,
      team: [
        { name: 'Дмитрий Смирнов', role: 'Founder & CEO', linkedin: 'https://linkedin.com/in/dmitry-smirnov' },
        { name: 'Анна Козлова', role: 'COO' },
        { name: 'Максим Орлов', role: 'Head of Engineering' }
      ],
      pitchVideo: 'https://youtube.com/watch?v=ecocharge-demo',
      metrics: { 
        growth: 120, 
        teamSize: 8, 
        mrr: 85000, 
        users: 350, 
        revenue: 1020000
      },
      investors: ['Techstars', 'Climate Tech VC', 'Energy Impact Partners'],
      accelerators: ['Techstars Sustainability 2023'],
      status: 'active' as const,
      logo: '',
      website: 'https://ecocharge.com',
      founded: '2023',
      location: 'Берлин, Германия',
      rating: 4.5,
      traction: [
        '50 установок в Берлине',
        'Партнерство с Tesla для интеграции',
        'Снижение нагрузки на сеть на 40%',
        'Патент на AI-алгоритм оптимизации'
      ],
      fundingRound: 'Seed',
      matchingInvestors: ['Climate Tech VC', 'Energy Impact Partners', 'Breakthrough Energy'],
      views: 892,
      likes: 67,
      shares: 23,
      author: { name: 'Дмитрий Смирнов', type: 'user' },
    },
    '3': {
      _id: '3',
      name: 'FinSecure',
      description: 'Blockchain-решение для безопасных и прозрачных финансовых транзакций. Наша платформа обеспечивает мгновенные международные переводы с минимальными комиссиями и полной прозрачностью всех операций.',
      stage: 'prototype' as const,
      industry: ['FinTech', 'Blockchain', 'Cybersecurity', 'Banking'],
      funding: 350000,
      team: [
        { name: 'Ольга Козлова', role: 'CEO', linkedin: 'https://linkedin.com/in/olga-kozlova' },
        { name: 'Иван Новиков', role: 'CTO', linkedin: 'https://linkedin.com/in/ivan-novikov' },
        { name: 'Александр Петров', role: 'Blockchain Developer' }
      ],
      metrics: { 
        growth: 80, 
        teamSize: 6, 
        users: 120 
      },
      investors: ['500 Startups', 'Coinbase Ventures'],
      accelerators: ['500 Global FinTech'],
      status: 'fundraising' as const,
      logo: '',
      website: 'https://finsecure.io',
      founded: '2023',
      location: 'Сингапур',
      rating: 4.6,
      traction: [
        'Прототип готов и протестирован',
        'Тестирование с 3 банками в Азии',
        'Скорость транзакций 2 секунды',
        'Комиссия 0.1% против 3% у конкурентов'
      ],
      fundingRound: 'Pre-Seed',
      matchingInvestors: ['Coinbase Ventures', 'Binance Labs', 'a16z Crypto'],
      views: 567,
      likes: 45,
      shares: 18,
      author: { name: 'Ольга Козлова', type: 'user' },
    }
  };

  return demoData[id] || demoData['1'];
};
  const handleLike = async () => {
    if (!startup || liked) return;
    
    try {
      const response = await fetch(`/api/startups/${id}/like`, {
        method: 'PUT'
      });
      
      if (response.ok) {
        const data = await response.json();
        setStartup(prev => prev ? { ...prev, likes: data.likes } : null);
        setLiked(true);
      }
    } catch (error) {
      console.error('Error liking startup:', error);
    }
  };

  const handleShare = async () => {
    try {
      await fetch(`/api/startups/${id}/share`, {
        method: 'PUT'
      });
      
      if (navigator.share) {
        await navigator.share({
          title: startup?.name,
          text: startup?.description.substring(0, 100) + '...',
          url: window.location.href,
        });
      } else {
        navigator.clipboard.writeText(window.location.href);
        alert('Ссылка скопирована в буфер обмена!');
      }
      
      if (startup) {
        setStartup({ ...startup, shares: startup.shares + 1 });
      }
    } catch (error) {
      console.error('Error sharing:', error);
    }
  };

  const handleContact = () => {
    alert('Функция связи с основателем скоро будет доступна!');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-gray-900 to-black py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-800/50 rounded w-1/4 mb-8"></div>
            <div className="grid lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 space-y-4">
                <div className="h-64 bg-gray-800/50 rounded-xl"></div>
                <div className="h-32 bg-gray-800/50 rounded-xl"></div>
                <div className="h-48 bg-gray-800/50 rounded-xl"></div>
              </div>
              <div className="space-y-4">
                <div className="h-48 bg-gray-800/50 rounded-xl"></div>
                <div className="h-32 bg-gray-800/50 rounded-xl"></div>
                <div className="h-40 bg-gray-800/50 rounded-xl"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!startup) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-gray-900 to-black py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl font-bold text-white mb-4">Стартап не найден</h1>
          <button
            onClick={() => router.push('/business/startups')}
            className="px-6 py-3 bg-gradient-to-r from-fuchsia-500 to-cyan-500 text-white rounded-full font-semibold"
          >
            Вернуться к каталогу
          </button>
        </div>
      </div>
    );
  }

  const stageIcons = {
    idea: <FaRocket className="text-yellow-400" />,
    prototype: <FaRocket className="text-blue-400" />,
    launch: <FaChartLine className="text-green-400" />,
    scale: <FaTrophy className="text-purple-400" />
  };

  const statusColors = {
    active: "bg-green-500/20 text-green-400",
    fundraising: "bg-blue-500/20 text-blue-400",
    acquired: "bg-purple-500/20 text-purple-400",
    closed: "bg-red-500/20 text-red-400"
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 to-black py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Кнопка назад */}
        <button
          onClick={() => router.push('/business/startups')}
          className="flex items-center text-gray-400 hover:text-white mb-6"
        >
          <FaArrowLeft className="mr-2" />
          Назад к каталогу
        </button>

        {/* Заголовок и действия */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4 mb-8">
          <div>
            <div className="flex items-center gap-3 mb-2">
              {startup.logo ? (
                <img src={startup.logo} alt={startup.name} className="w-12 h-12 rounded-xl object-cover" />
              ) : (
                <div className="w-12 h-12 bg-gradient-to-r from-fuchsia-500 to-cyan-500 rounded-xl flex items-center justify-center text-white font-bold">
                  {startup.name.charAt(0)}
                </div>
              )}
              <h1 className="text-4xl font-bold text-white">{startup.name}</h1>
            </div>
            <div className="flex flex-wrap items-center text-gray-400 gap-2">
              <span className="flex items-center">
                <FaMapMarkerAlt className="mr-2" />
                {startup.location}
              </span>
              <span className="flex items-center">
                {stageIcons[startup.stage]}
                <span className="ml-2 capitalize">{startup.stage}</span>
              </span>
              <span className={`px-3 py-1 rounded-full text-xs ${statusColors[startup.status]}`}>
                {startup.status === 'fundraising' ? 'Ищет инвестиции' : startup.status}
              </span>
            </div>
          </div>

          <div className="flex items-center space-x-3">
            <button
              onClick={handleLike}
              className={`flex items-center px-4 py-2 rounded-full ${
                liked 
                  ? 'bg-red-500/20 text-red-400' 
                  : 'bg-gray-800/50 border border-gray-700/50 text-gray-400 hover:text-white'
              }`}
            >
              <FaHeart className="mr-2" />
              {startup.likes}
            </button>
            <button
              onClick={handleShare}
              className="flex items-center px-4 py-2 bg-gray-800/50 border border-gray-700/50 rounded-full text-gray-400 hover:text-white"
            >
              <FaShare className="mr-2" />
              {startup.shares}
            </button>
            <button 
              onClick={handleContact}
              className="flex items-center px-6 py-2 bg-gradient-to-r from-fuchsia-500 to-cyan-500 text-white rounded-full font-semibold hover:opacity-90"
            >
              <FaHandshake className="mr-2" />
              Связаться
            </button>
          </div>
        </div>

        {/* Табы */}
        <div className="flex space-x-2 mb-8 overflow-x-auto">
          {['overview', 'team', 'metrics', 'investors'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-3 rounded-xl whitespace-nowrap ${
                activeTab === tab
                  ? 'bg-gradient-to-r from-fuchsia-500 to-cyan-500 text-white'
                  : 'bg-gray-800/50 text-gray-400 hover:text-white'
              }`}
            >
              {tab === 'overview' && 'Обзор'}
              {tab === 'team' && 'Команда'}
              {tab === 'metrics' && 'Метрики'}
              {tab === 'investors' && 'Инвесторы'}
            </button>
          ))}
        </div>

        {/* Основной контент */}
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Левая колонка - основная информация */}
          <div className="lg:col-span-2 space-y-6">
            {activeTab === 'overview' && (
              <>
                {/* Описание */}
                <div className="bg-gray-900/50 backdrop-blur-xl rounded-2xl p-6 border border-gray-700/50">
                  <h2 className="text-2xl font-bold text-white mb-4">О проекте</h2>
                  <p className="text-gray-300 leading-relaxed whitespace-pre-line">
                    {startup.description}
                  </p>
                </div>

                {/* Traction */}
                {startup.traction.length > 0 && (
                  <div className="bg-gray-900/50 backdrop-blur-xl rounded-2xl p-6 border border-gray-700/50">
                    <h2 className="text-2xl font-bold text-white mb-4">Достижения</h2>
                    <ul className="space-y-3">
                      {startup.traction.map((item, index) => (
                        <li key={index} className="flex items-center text-gray-300">
                          <div className="w-2 h-2 bg-green-400 rounded-full mr-3"></div>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Pitch Video */}
                {startup.pitchVideo && (
                  <div className="bg-gray-900/50 backdrop-blur-xl rounded-2xl p-6 border border-gray-700/50">
                    <h2 className="text-2xl font-bold text-white mb-4">Pitch Video</h2>
                    <div className="aspect-video bg-gray-800/30 rounded-xl flex items-center justify-center">
                      <a
                        href={startup.pitchVideo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center text-fuchsia-400 hover:text-fuchsia-300"
                      >
                        <FaVideo className="mr-3 text-2xl" />
                        Смотреть презентацию
                      </a>
                    </div>
                  </div>
                )}
              </>
            )}

            {activeTab === 'team' && startup.team.length > 0 && (
              <div className="bg-gray-900/50 backdrop-blur-xl rounded-2xl p-6 border border-gray-700/50">
                <h2 className="text-2xl font-bold text-white mb-6">Команда</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {startup.team.map((member, index) => (
                    <div key={index} className="bg-gray-800/30 rounded-xl p-6">
                      <div className="flex items-center mb-4">
                        <div className="w-16 h-16 bg-gradient-to-r from-cyan-500 to-fuchsia-500 rounded-full flex items-center justify-center text-white text-xl font-bold mr-4">
                          {member.name.charAt(0)}
                        </div>
                        <div>
                          <h3 className="font-bold text-white text-lg">{member.name}</h3>
                          <p className="text-gray-400">{member.role}</p>
                        </div>
                      </div>
                      {member.linkedin && (
                        <a
                          href={member.linkedin}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center text-cyan-400 hover:text-cyan-300"
                        >
                          <FaExternalLinkAlt className="mr-2" />
                          LinkedIn
                        </a>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'metrics' && (
              <div className="bg-gray-900/50 backdrop-blur-xl rounded-2xl p-6 border border-gray-700/50">
                <h2 className="text-2xl font-bold text-white mb-6">Метрики и показатели</h2>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  <div className="bg-gray-800/30 rounded-xl p-4">
                    <div className="text-sm text-gray-400 mb-1">Рост (месячный)</div>
                    <div className="text-2xl font-bold text-green-400">{startup.metrics.growth}%</div>
                  </div>
                  <div className="bg-gray-800/30 rounded-xl p-4">
                    <div className="text-sm text-gray-400 mb-1">Команда</div>
                    <div className="text-2xl font-bold text-white">{startup.metrics.teamSize} чел.</div>
                  </div>
                  {startup.metrics.mrr && (
                    <div className="bg-gray-800/30 rounded-xl p-4">
                      <div className="text-sm text-gray-400 mb-1">MRR</div>
                      <div className="text-2xl font-bold text-cyan-400">${startup.metrics.mrr.toLocaleString()}</div>
                    </div>
                  )}
                  {startup.metrics.users && (
                    <div className="bg-gray-800/30 rounded-xl p-4">
                      <div className="text-sm text-gray-400 mb-1">Пользователи</div>
                      <div className="text-2xl font-bold text-white">{startup.metrics.users.toLocaleString()}</div>
                    </div>
                  )}
                  {startup.metrics.revenue && (
                    <div className="bg-gray-800/30 rounded-xl p-4">
                      <div className="text-sm text-gray-400 mb-1">Выручка (годовая)</div>
                      <div className="text-2xl font-bold text-yellow-400">${startup.metrics.revenue.toLocaleString()}</div>
                    </div>
                  )}
                  {startup.metrics.cac && (
                    <div className="bg-gray-800/30 rounded-xl p-4">
                      <div className="text-sm text-gray-400 mb-1">CAC</div>
                      <div className="text-2xl font-bold text-white">${startup.metrics.cac}</div>
                    </div>
                  )}
                  {startup.metrics.ltv && (
                    <div className="bg-gray-800/30 rounded-xl p-4">
                      <div className="text-sm text-gray-400 mb-1">LTV</div>
                      <div className="text-2xl font-bold text-green-400">${startup.metrics.ltv}</div>
                    </div>
                  )}
                </div>
              </div>
            )}

            {activeTab === 'investors' && (
              <div className="bg-gray-900/50 backdrop-blur-xl rounded-2xl p-6 border border-gray-700/50">
                <h2 className="text-2xl font-bold text-white mb-6">Инвестиционная история</h2>
                
                <div className="space-y-6">
                  {/* Текущие инвесторы */}
                  {startup.investors.length > 0 && (
                    <div>
                      <h3 className="text-xl font-semibold text-white mb-4">Текущие инвесторы</h3>
                      <div className="flex flex-wrap gap-3">
                        {startup.investors.map((investor, index) => (
                          <span key={index} className="px-4 py-2 bg-green-500/20 text-green-400 rounded-full">
                            {investor}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Акселераторы */}
                  {startup.accelerators.length > 0 && (
                    <div>
                      <h3 className="text-xl font-semibold text-white mb-4">Акселераторы и программы</h3>
                      <div className="flex flex-wrap gap-3">
                        {startup.accelerators.map((accelerator, index) => (
                          <span key={index} className="px-4 py-2 bg-blue-500/20 text-blue-400 rounded-full">
                            {accelerator}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Рекомендуемые инвесторы */}
                  {startup.matchingInvestors.length > 0 && (
                    <div>
                      <h3 className="text-xl font-semibold text-white mb-4">Рекомендуемые инвесторы</h3>
                      <div className="flex flex-wrap gap-3">
                        {startup.matchingInvestors.map((investor, index) => (
                          <span key={index} className="px-4 py-2 bg-purple-500/20 text-purple-400 rounded-full">
                            {investor}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Информация о финансировании */}
                  <div className="bg-gray-800/30 rounded-xl p-6">
                    <h3 className="text-xl font-semibold text-white mb-4">Детали финансирования</h3>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <div className="text-sm text-gray-400 mb-1">Привлеченные инвестиции</div>
                        <div className="text-2xl font-bold text-green-400">
                          ${(startup.funding / 1000).toFixed(0)}K
                        </div>
                      </div>
                      <div>
                        <div className="text-sm text-gray-400 mb-1">Текущий раунд</div>
                        <div className="text-xl font-semibold text-white">{startup.fundingRound}</div>
                      </div>
                      <div>
                        <div className="text-sm text-gray-400 mb-1">Год основания</div>
                        <div className="text-lg text-white flex items-center">
                          <FaCalendar className="mr-2" />
                          {startup.founded}
                        </div>
                      </div>
                      <div>
                        <div className="text-sm text-gray-400 mb-1">Статус финансирования</div>
                        <div className={`text-lg font-semibold ${statusColors[startup.status]}`}>
                          {startup.status === 'fundraising' ? 'Ищет инвестиции' : 'Финансирование закрыто'}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Правая колонка - боковая панель */}
          <div className="space-y-6">
            {/* Отрасли */}
            <div className="bg-gray-900/50 backdrop-blur-xl rounded-2xl p-6 border border-gray-700/50">
              <h3 className="text-xl font-bold text-white mb-4 flex items-center">
                <FaIndustry className="mr-2" />
                Отрасли
              </h3>
              <div className="flex flex-wrap gap-2">
                {startup.industry.map((ind, index) => (
                  <span key={index} className="px-3 py-1 bg-fuchsia-500/20 text-fuchsia-400 rounded-full text-sm">
                    {ind}
                  </span>
                ))}
              </div>
            </div>

            {/* Быстрые действия */}
            <div className="bg-gray-900/50 backdrop-blur-xl rounded-2xl p-6 border border-gray-700/50">
              <h3 className="text-xl font-bold text-white mb-4">Быстрые действия</h3>
              <div className="space-y-3">
                {startup.website && (
                  <a
                    href={startup.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between px-4 py-3 bg-gray-800/30 rounded-xl text-white hover:bg-gray-700/30"
                  >
                    <span className="flex items-center">
                      <FaLink className="mr-3" />
                      Вебсайт
                    </span>
                    <FaExternalLinkAlt className="text-gray-400" />
                  </a>
                )}
                
                <button
                  onClick={handleContact}
                  className="w-full flex items-center justify-between px-4 py-3 bg-gradient-to-r from-fuchsia-500/20 to-cyan-500/20 border border-fuchsia-500/30 rounded-xl text-white hover:bg-gradient-to-r hover:from-fuchsia-500/30 hover:to-cyan-500/30"
                >
                  <span className="flex items-center">
                    <FaHandshake className="mr-3" />
                    Связаться с основателем
                  </span>
                </button>

                <button
                  onClick={() => alert('Функция добавления в избранное скоро будет доступна!')}
                  className="w-full flex items-center justify-between px-4 py-3 bg-gray-800/30 rounded-xl text-white hover:bg-gray-700/30"
                >
                  <span className="flex items-center">
                    <FaStar className="mr-3" />
                    Добавить в избранное
                  </span>
                </button>
              </div>
            </div>

            {/* Статистика */}
            <div className="bg-gray-900/50 backdrop-blur-xl rounded-2xl p-6 border border-gray-700/50">
              <h3 className="text-xl font-bold text-white mb-4">Статистика</h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-gray-400">Просмотры</span>
                  <span className="text-white font-semibold">{startup.views}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-400">Лайки</span>
                  <span className="text-white font-semibold">{startup.likes}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-400">Поделились</span>
                  <span className="text-white font-semibold">{startup.shares}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-400">Рейтинг</span>
                  <span className="flex items-center text-yellow-400 font-semibold">
                    <FaStar className="mr-1" />
                    {startup.rating.toFixed(1)}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}