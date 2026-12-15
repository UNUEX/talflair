// src/app/store/events/page.tsx
"use client";
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { 
  Search, Filter, Calendar, MapPin, Users, 
  Heart, Share2, ArrowLeft, Trophy, 
  Globe, Database, CheckCircle, XCircle,
  Loader2, Zap, ChevronRight, Tag,
  Activity
} from 'lucide-react';
import { useRouter } from 'next/navigation';
import Sidebar from "@/components/sidebar";

interface Event {
  _id: string;
  title: string;
  description: string;
  category: string;
  startDate: string;
  endDate: string;
  format: 'online' | 'offline' | 'hybrid';
  location?: string;
  currentParticipants?: number;
  maxParticipants?: number;
  isFree: boolean;
  price?: number;
  currency?: string;
  tags?: string[];
  registrationStatus?: string;
  coverImage?: string;
  organizerId?: {
    name?: string;
    companyName?: string;
  };
  isMock?: boolean;
  source?: 'db' | 'mock';
}

interface Category {
  id: string;
  label: string;
  icon: React.ReactNode;
}

const EventsPage = () => {
  const router = useRouter();
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [dbEvents, setDbEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [combinedEvents, setCombinedEvents] = useState<Event[]>([]);
  const [apiError, setApiError] = useState('');

  // Mock данные (демонстрационные мероприятия)
  const mockEvents: Event[] = [
    {
      _id: 'mock1',
      title: 'AI Hackathon 2024',
      description: '48-часовой хакатон по искусственному интеллекту и машинному обучению для разработчиков и data scientists',
      category: 'hackathon',
      startDate: '2024-12-15T10:00:00',
      endDate: '2024-12-17T18:00:00',
      format: 'hybrid',
      location: 'Astana Hub, Нур-Султан',
      currentParticipants: 87,
      maxParticipants: 150,
      isFree: true,
      price: 0,
      currency: '₸',
      tags: ['AI', 'Machine Learning', 'Python', 'Hackathon', 'Data Science'],
      registrationStatus: 'open',
      coverImage: '/events/hackathon.jpg',
      organizerId: {
        companyName: 'AI Community Kazakhstan'
      },
      isMock: true,
      source: 'mock'
    },
    {
      _id: 'mock2',
      title: 'Blockchain Meetup',
      description: 'Ежемесячная встреча разработчиков блокчейн решений. Обсуждение трендов и кейсов',
      category: 'meetup',
      startDate: '2024-12-05T19:00:00',
      endDate: '2024-12-05T21:00:00',
      format: 'offline',
      location: 'Almaty Tech Park',
      currentParticipants: 45,
      maxParticipants: 80,
      isFree: true,
      tags: ['Blockchain', 'Web3', 'Crypto', 'Networking', 'Smart Contracts'],
      registrationStatus: 'open',
      coverImage: '/events/meetup.jpg',
      organizerId: {
        companyName: 'Crypto Kazakhstan'
      },
      isMock: true,
      source: 'mock'
    },
    {
      _id: 'mock3',
      title: 'Frontend Conference 2024',
      description: 'Крупнейшая конференция по фронтенд разработке в Центральной Азии',
      category: 'conference',
      startDate: '2024-12-20T09:00:00',
      endDate: '2024-12-21T18:00:00',
      format: 'online',
      location: 'Online',
      currentParticipants: 234,
      maxParticipants: 500,
      isFree: false,
      price: 15000,
      currency: '₸',
      tags: ['Frontend', 'React', 'TypeScript', 'JavaScript', 'Web Development'],
      registrationStatus: 'open',
      coverImage: '/events/conference.jpg',
      organizerId: {
        companyName: 'Frontend Masters'
      },
      isMock: true,
      source: 'mock'
    },
    {
      _id: 'mock4',
      title: 'React Native Workshop',
      description: 'Практический воркшоп по созданию мобильных приложений на React Native',
      category: 'workshop',
      startDate: '2024-12-08T11:00:00',
      endDate: '2024-12-08T17:00:00',
      format: 'offline',
      location: 'Startup Studio, Алматы',
      currentParticipants: 25,
      maxParticipants: 30,
      isFree: false,
      price: 5000,
      currency: '₸',
      tags: ['React Native', 'Mobile', 'JavaScript', 'iOS', 'Android'],
      registrationStatus: 'open',
      coverImage: '/events/workshop.jpg',
      organizerId: {
        name: 'Иван Петров'
      },
      isMock: true,
      source: 'mock'
    },
    {
      _id: 'mock5',
      title: 'Data Science Contest',
      description: 'Соревнование по анализу данных с призовым фондом 3 000 000 ₸',
      category: 'contest',
      startDate: '2024-12-01T00:00:00',
      endDate: '2024-12-31T23:59:00',
      format: 'online',
      location: 'Kaggle Platform',
      currentParticipants: 156,
      maxParticipants: 300,
      isFree: true,
      price: 0,
      tags: ['Data Science', 'Python', 'ML', 'Competition', 'Analytics'],
      registrationStatus: 'open',
      coverImage: '/events/contest.jpg',
      organizerId: {
        companyName: 'Data Science Kazakhstan'
      },
      isMock: true,
      source: 'mock'
    },
    {
      _id: 'mock6',
      title: 'Startup Pitch Night',
      description: 'Вечер питч-сессий для стартапов. Представьте свой проект инвесторам',
      category: 'meetup',
      startDate: '2024-12-12T18:00:00',
      endDate: '2024-12-12T21:00:00',
      format: 'offline',
      location: 'Venture Club, Астана',
      currentParticipants: 65,
      maxParticipants: 100,
      isFree: false,
      price: 10000,
      currency: '₸',
      tags: ['Startups', 'Investments', 'Pitching', 'Networking', 'Entrepreneurship'],
      registrationStatus: 'open',
      coverImage: '/events/pitch.jpg',
      organizerId: {
        companyName: 'Startup Kazakhstan'
      },
      isMock: true,
      source: 'mock'
    },
    {
      _id: 'mock7',
      title: 'DevOps Conference 2024',
      description: 'Конференция по DevOps практикам и инструментам автоматизации',
      category: 'conference',
      startDate: '2024-12-25T10:00:00',
      endDate: '2024-12-26T18:00:00',
      format: 'hybrid',
      location: 'IT Park, Алматы',
      currentParticipants: 189,
      maxParticipants: 250,
      isFree: false,
      price: 20000,
      currency: '₸',
      tags: ['DevOps', 'Cloud', 'Automation', 'CI/CD', 'Kubernetes'],
      registrationStatus: 'open',
      coverImage: '/events/devops.jpg',
      organizerId: {
        companyName: 'Cloud Experts'
      },
      isMock: true,
      source: 'mock'
    },
    {
      _id: 'mock8',
      title: 'Python для начинающих',
      description: 'Бесплатный интенсив по Python для начинающих программистов',
      category: 'workshop',
      startDate: '2024-12-10T18:00:00',
      endDate: '2024-12-10T21:00:00',
      format: 'online',
      location: 'Zoom',
      currentParticipants: 120,
      maxParticipants: 200,
      isFree: true,
      tags: ['Python', 'Programming', 'Beginner', 'Coding', 'Tutorial'],
      registrationStatus: 'open',
      coverImage: '/events/python.jpg',
      organizerId: {
        name: 'Алексей Сидоров'
      },
      isMock: true,
      source: 'mock'
    }
  ];

  const categories: Category[] = [
    { id: 'all', label: 'Все', icon: <Globe size={18} /> },
    { id: 'hackathon', label: 'Хакатоны', icon: <Trophy size={18} /> },
    { id: 'meetup', label: 'Митапы', icon: <Users size={18} /> },
    { id: 'conference', label: 'Конференции', icon: <Calendar size={18} /> },
    { id: 'workshop', label: 'Воркшопы', icon: <Zap size={18} /> },
    { id: 'contest', label: 'Контесты', icon: <Tag size={18} /> }
  ];

// Загрузка мероприятий из БД
useEffect(() => {
  const fetchEvents = async () => {
    try {
      setLoading(true);
      setApiError('');
      
      // Используем новый эндпоинт, который включает мероприятия пользователя
      const response = await fetch(`http://localhost:5000/api/events/all-for-user`, {
        credentials: 'include',
        headers: {
          'Content-Type': 'application/json',
        }
      });
      
      console.log('Response status:', response.status);
      
      if (response.ok) {
        const data = await response.json();
        console.log('Данные из getAllEventsForUser:', data);
        
        const eventsFromDb = (data.events || []).map((event: Event) => ({
          ...event,
          isMock: false,
          source: 'db'
        }));
        
        console.log('Events from DB:', eventsFromDb);
        setDbEvents(eventsFromDb);
        
        // Показываем статистику
        if (data.userEvents > 0) {
          console.log(`Пользователь является организатором ${data.userEvents} мероприятий`);
        }
      } else {
        const errorText = await response.text();
        console.log('API вернул ошибку:', errorText);
        setDbEvents([]);
        setApiError(`Не удалось загрузить данные: ${response.status} ${response.statusText}`);
      }
    } catch (error) {
      console.error('Ошибка загрузки мероприятий:', error);
      setDbEvents([]);
      setApiError('Ошибка соединения с сервером. Показаны демо мероприятия.');
    } finally {
      setLoading(false);
    }
  };

  fetchEvents();
}, []);

// Объединение данных из БД и mock данных
useEffect(() => {
  // ВСЕГДА показываем mock данные
  let allEvents = [...mockEvents];
  
  // Добавляем реальные данные из БД (если они есть)
  if (dbEvents.length > 0) {
    allEvents = [...dbEvents, ...mockEvents];
  }
  
  // Фильтрация по категории
  let filtered = allEvents;
  if (activeCategory !== 'all') {
    filtered = allEvents.filter(event => event.category === activeCategory);
  }
  
  // Поиск
  if (searchQuery.trim()) {
    const searchLower = searchQuery.toLowerCase();
    filtered = filtered.filter(event => 
      event.title.toLowerCase().includes(searchLower) ||
      event.description.toLowerCase().includes(searchLower) ||
      event.tags?.some(tag => tag.toLowerCase().includes(searchLower)) ||
      event.organizerId?.name?.toLowerCase().includes(searchLower) ||
      event.organizerId?.companyName?.toLowerCase().includes(searchLower)
    );
  }
  
  setCombinedEvents(filtered);
}, [dbEvents, activeCategory, searchQuery]);

  const handleCreateEvent = () => {
    router.push('/store/events/create');
  };

  const getEventStatus = (event: Event) => {
    const now = new Date();
    const startDate = new Date(event.startDate);
    const endDate = new Date(event.endDate);
    
    if (event.registrationStatus === 'closed') return 'closed';
    if (now < startDate) return 'upcoming';
    if (now >= startDate && now <= endDate) return 'active';
    if (now > endDate) return 'past';
    return 'registration';
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('ru-RU', {
      day: 'numeric',
      month: 'short'
    });
  };

  const getFormatIcon = (format: string) => {
    switch (format) {
      case 'online': return <Globe size={14} />;
      case 'offline': return <MapPin size={14} />;
      case 'hybrid': return <MapPin size={14} />;
      default: return <Globe size={14} />;
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-black text-white">
        <Sidebar />
        <div className="flex items-center justify-center min-h-screen">
          <Loader2 className="animate-spin text-yellow-400" size={32} />
          <span className="ml-3 text-gray-400">Загрузка мероприятий...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white">
      <Sidebar />
      
      <header className="bg-zinc-950 border-b border-yellow-600/20 sticky top-0 z-40">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <button 
                onClick={() => router.push('/store')}
                className="p-2 hover:bg-zinc-900 rounded-lg transition"
              >
                <ArrowLeft size={20} />
              </button>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-yellow-400 via-yellow-500 to-yellow-600 bg-clip-text text-transparent">
                  Мероприятия
                </h1>
                <p className="text-sm text-gray-400">
                  {combinedEvents.length} мероприятий
                  {dbEvents.length > 0 && ` (${dbEvents.length} из базы)`}
                </p>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-yellow-600" size={20} />
                <input
                  type="text"
                  placeholder="Поиск мероприятий..."
                  className="w-64 bg-zinc-900 border border-yellow-600/30 rounded-lg py-3 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-yellow-500/50"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              <button 
                onClick={handleCreateEvent}
                className="px-4 py-2 bg-gradient-to-r from-yellow-600 to-yellow-500 hover:from-yellow-500 hover:to-yellow-400 text-black rounded-lg font-bold transition"
              >
                Создать мероприятие
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-6 py-8">
        {/* Статус загрузки */}
        {apiError && (
          <div className="mb-6 p-4 bg-yellow-600/20 border border-yellow-600/30 rounded-lg text-yellow-300">
            <div className="flex items-center">
              <Database className="mr-2" size={20} />
              {apiError}
            </div>
          </div>
        )}

        {/* Hero */}
        <div className="bg-gradient-to-r from-zinc-900 to-zinc-950 border border-yellow-600/20 rounded-2xl p-8 mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-3xl font-bold mb-4">
                <span className="bg-gradient-to-r from-yellow-400 to-yellow-600 bg-clip-text text-transparent">
                  Участвуй в событиях и расширяй сеть контактов
                </span>
              </h2>
              <p className="text-gray-400 mb-6 max-w-2xl">
                {dbEvents.length > 0 
                  ? `У вас ${dbEvents.length} мероприятий в базе данных. Плюс ${mockEvents.length} демо мероприятий для примера.`
                  : `Доступно ${mockEvents.length} демонстрационных мероприятий. Создайте своё первое мероприятие!`}
              </p>
              <div className="flex items-center space-x-4">
                <button className="px-6 py-3 bg-gradient-to-r from-yellow-600 to-yellow-500 hover:from-yellow-500 hover:to-yellow-400 text-black rounded-lg font-bold transition">
                  <Calendar className="inline mr-2" size={20} />
                  Посмотреть календарь
                </button>
                <button 
                  onClick={() => setActiveCategory('hackathon')}
                  className="px-6 py-3 bg-zinc-800 hover:bg-zinc-700 border border-yellow-600/20 rounded-lg transition"
                >
                  <Trophy className="inline mr-2" size={20} />
                  Активные хакатоны
                </button>
              </div>
            </div>
            
            <div className="hidden lg:block">
              <div className="relative">
                <div className="w-64 h-64 bg-gradient-to-br from-yellow-600/20 to-yellow-500/10 rounded-full blur-2xl"></div>
                <Calendar className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-yellow-400" size={120} />
              </div>
            </div>
          </div>
        </div>

        {/* Categories */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-yellow-400">Категории мероприятий</h2>
            <button className="px-4 py-2 bg-zinc-900 hover:bg-zinc-800 border border-yellow-600/20 rounded-lg transition flex items-center space-x-2">
              <Filter size={18} />
              <span>Фильтры</span>
            </button>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`p-4 rounded-xl transition flex flex-col items-center justify-center ${activeCategory === category.id
                    ? 'bg-gradient-to-r from-yellow-600 to-yellow-500 text-black'
                    : 'bg-zinc-900 hover:bg-zinc-800 border border-yellow-600/20'
                  }`}
              >
                <div className="mb-2">{category.icon}</div>
                <div className="text-sm font-medium text-center">{category.label}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Statistics */}
        <div className="mb-8 grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-zinc-950 border border-yellow-600/20 rounded-xl p-6">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-2xl font-bold text-yellow-400">{combinedEvents.length}</div>
                <div className="text-sm text-gray-400">Всего мероприятий</div>
              </div>
              <Activity className="text-yellow-400" size={24} />
            </div>
          </div>
          <div className="bg-zinc-950 border border-green-600/20 rounded-xl p-6">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-2xl font-bold text-green-400">{dbEvents.length}</div>
                <div className="text-sm text-gray-400">Из базы данных</div>
              </div>
              <Database className="text-green-400" size={24} />
            </div>
          </div>
          <div className="bg-zinc-950 border border-blue-600/20 rounded-xl p-6">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-2xl font-bold text-blue-400">{mockEvents.length}</div>
                <div className="text-sm text-gray-400">Демо мероприятий</div>
              </div>
              <Globe className="text-blue-400" size={24} />
            </div>
          </div>
        </div>

        {/* Events Grid */}
        {combinedEvents.length === 0 ? (
          <div className="text-center py-16 border border-yellow-600/20 rounded-2xl">
            <Calendar className="w-16 h-16 mx-auto mb-4 text-yellow-400 opacity-50" />
            <h3 className="text-xl font-bold text-gray-400 mb-2">
              {searchQuery ? 'Мероприятия не найдены' : 'Мероприятий пока нет'}
            </h3>
            <p className="text-gray-500 mb-6">
              {searchQuery 
                ? 'Попробуйте изменить поисковый запрос' 
                : 'Будьте первым, кто создаст мероприятие!'}
            </p>
            <button 
              onClick={handleCreateEvent}
              className="px-6 py-3 bg-gradient-to-r from-yellow-600 to-yellow-500 hover:from-yellow-500 hover:to-yellow-400 text-black rounded-lg font-bold transition"
            >
              Создать мероприятие
            </button>
          </div>
        ) : (
          <>
            <div className="mb-6 flex items-center justify-between">
              <h3 className="text-lg font-bold text-gray-300">
                Показано {combinedEvents.length} мероприятий
              </h3>
              <div className="flex items-center space-x-4">
                <div className="flex items-center text-sm text-gray-400">
                  <div className="w-3 h-3 rounded-full bg-green-500 mr-2"></div>
                  <span className="mr-4">База данных</span>
                  <div className="w-3 h-3 rounded-full bg-yellow-500 mr-2"></div>
                  <span>Демо</span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
              {combinedEvents.map((event) => {
                const status = getEventStatus(event);
                const isFromDb = event.source === 'db';
                
                return (
                  <div 
                    key={event._id} 
                    className={`bg-zinc-950 border rounded-xl p-6 hover:border-yellow-500/40 transition group relative ${isFromDb 
                      ? 'border-green-600/30' 
                      : 'border-yellow-600/30'}`}
                  >
                    {/* Badge */}
                    <div className="absolute top-3 right-3">
                      <span className={`px-2 py-1 rounded text-xs font-bold ${isFromDb 
                        ? 'bg-green-600/20 text-green-400' 
                        : 'bg-yellow-600/20 text-yellow-400'}`}>
                        {isFromDb ? (
                          <>
                            <Database size={10} className="inline mr-1" />
                            БД
                          </>
                        ) : 'Демо'}
                      </span>
                    </div>
                    
                    <div className="flex items-start justify-between mb-4">
                      <div className="pr-8">
                        <h3 className="text-xl font-bold mb-2 group-hover:text-yellow-400 transition line-clamp-1">
                          {event.title}
                        </h3>
                        <p className="text-gray-400 text-sm mb-4 line-clamp-2">
                          {event.description}
                        </p>
                      </div>
                      <span className={`px-2 py-1 rounded text-xs font-bold whitespace-nowrap flex-shrink-0 ${status === 'registration' || status === 'upcoming' ? 'bg-green-600/20 text-green-400' :
                          status === 'active' ? 'bg-blue-600/20 text-blue-400' :
                          'bg-gray-600/20 text-gray-400'
                        }`}>
                        {status === 'registration' ? 'Регистрация' :
                          status === 'active' ? 'Идёт' :
                            status === 'upcoming' ? 'Скоро' : 'Завершено'}
                      </span>
                    </div>

                    <div className="space-y-3 mb-4">
                      <div className="flex items-center space-x-2 text-sm">
                        <Calendar size={14} className="text-yellow-400" />
                        <span>
                          {formatDate(event.startDate)} - {formatDate(event.endDate)}
                        </span>
                      </div>
                      <div className="flex items-center space-x-2 text-sm">
                        {getFormatIcon(event.format)}
                        <span className="truncate">
                          {event.format === 'online' ? 'Онлайн' : event.location || 'Место не указано'}
                        </span>
                      </div>
                      <div className="flex items-center space-x-2 text-sm">
                        <Users size={14} className="text-yellow-400" />
                        <span>
                          {(event.currentParticipants || 0)}/{event.maxParticipants || '∞'} участников
                        </span>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <div className="flex items-center space-x-2">
                          <span className={`px-2 py-1 rounded text-xs ${event.format === 'online' ? 'bg-blue-600/20 text-blue-400' : 'bg-green-600/20 text-green-400'
                            }`}>
                            {event.format === 'online' ? 'Онлайн' :
                              event.format === 'hybrid' ? 'Гибрид' : 'Офлайн'}
                          </span>
                          <span className="font-bold text-yellow-400">
                            {event.isFree ? 'Бесплатно' : `${event.price} ${event.currency}`}
                          </span>
                        </div>
                        {event.organizerId && (
                          <span className="text-gray-400 text-xs truncate max-w-[120px]">
                            {event.organizerId.name || event.organizerId.companyName}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="border-t border-yellow-600/20 pt-4">
                      {event.tags && event.tags.length > 0 && (
                        <div className="flex flex-wrap gap-1 mb-4">
                          {event.tags.slice(0, 3).map((tag, idx) => (
                            <span key={idx} className="px-2 py-1 bg-zinc-900 border border-yellow-600/20 rounded text-xs">
                              {tag}
                            </span>
                          ))}
                          {event.tags.length > 3 && (
                            <span className="px-2 py-1 bg-zinc-900 border border-yellow-600/20 rounded text-xs">
                              +{event.tags.length - 3}
                            </span>
                          )}
                        </div>
                      )}

                      <div className="flex items-center space-x-3">
                        <Link
                          href={`/store/events/${event._id}`}
                          className="flex-1 py-2 bg-gradient-to-r from-yellow-600 to-yellow-500 hover:from-yellow-500 hover:to-yellow-400 text-black rounded-lg font-bold transition text-center"
                        >
                          {status === 'registration' || status === 'upcoming' ? 'Подробнее' :
                            status === 'active' ? 'Участвовать' : 'Посмотреть'}
                        </Link>
                        <button className="p-2 bg-zinc-900 hover:bg-zinc-800 rounded-lg transition">
                          <Heart size={18} />
                        </button>
                        <button className="p-2 bg-zinc-900 hover:bg-zinc-800 rounded-lg transition">
                          <Share2 size={18} />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Info Panel */}
            <div className="mt-12 bg-gradient-to-r from-zinc-950 via-zinc-900 to-zinc-950 border border-yellow-600/20 rounded-2xl p-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-2xl font-bold text-yellow-400 mb-4">
                    <Database className="inline mr-3" size={24} />
                    Реальные данные из БД
                  </h3>
                  <p className="text-gray-400 mb-4">
                    {dbEvents.length > 0 
                      ? `У вас есть ${dbEvents.length} мероприятия в базе данных. Вы можете редактировать их, удалять или создавать новые.`
                      : 'У вас пока нет мероприятий в базе данных. Создайте первое мероприятие, и оно появится здесь.'}
                  </p>
                  {dbEvents.length > 0 && (
                    <div className="space-y-3">
                      {dbEvents.slice(0, 3).map(event => (
                        <div key={event._id} className="flex items-center p-3 bg-zinc-900/50 rounded-lg">
                          <CheckCircle className="text-green-400 mr-3" size={16} />
                          <span className="truncate">{event.title}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
                
                <div>
                  <h3 className="text-2xl font-bold text-yellow-400 mb-4">
                    <Globe className="inline mr-3" size={24} />
                    Демонстрационные мероприятия
                  </h3>
                  <p className="text-gray-400 mb-4">
                    Это примеры мероприятий для демонстрации функционала. Они всегда видны и помогают понять, как будет выглядеть ваше мероприятие.
                  </p>
                  <div className="flex items-center space-x-4">
                    <div className="flex-1 p-4 bg-yellow-600/10 border border-yellow-600/20 rounded-lg">
                      <div className="text-lg font-bold text-yellow-400 mb-1">{mockEvents.length}</div>
                      <div className="text-sm text-gray-400">Демо мероприятий</div>
                    </div>
                    <button 
                      onClick={handleCreateEvent}
                      className="px-6 py-4 bg-gradient-to-r from-yellow-600 to-yellow-500 hover:from-yellow-500 hover:to-yellow-400 text-black rounded-lg font-bold transition"
                    >
                      Создать своё
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </>
        )}

        {/* CTA */}
        <div className="mt-12 bg-gradient-to-r from-zinc-950 via-zinc-900 to-zinc-950 border border-yellow-600/20 rounded-2xl p-12 text-center">
          <div className="max-w-2xl mx-auto">
            <Trophy className="w-16 h-16 mx-auto mb-6 text-yellow-400" />
            <h3 className="text-3xl font-bold mb-4">
              <span className="bg-gradient-to-r from-yellow-400 to-yellow-600 bg-clip-text text-transparent">
                Организуй своё мероприятие
              </span>
            </h3>
            <p className="text-gray-400 mb-8">
              {dbEvents.length > 0 
                ? 'Добавьте ещё одно мероприятие в вашу коллекцию!'
                : 'Создайте своё первое мероприятие и начните привлекать участников.'}
            </p>
            <button 
              onClick={handleCreateEvent}
              className="px-8 py-4 bg-gradient-to-r from-yellow-600 to-yellow-500 hover:from-yellow-500 hover:to-yellow-400 text-black rounded-lg font-bold text-lg transition"
            >
              Создать мероприятие
            </button>
          </div>
        </div>
      </div>

      <style jsx>{`
        .line-clamp-1 {
          display: -webkit-box;
          -webkit-line-clamp: 1;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
        .line-clamp-2 {
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
      `}</style>
    </div>
  );
};

export default EventsPage;