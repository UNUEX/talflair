// src/app/store/community/page.tsx
"use client";
import React, { useState, useEffect } from 'react';
import { 
  Search, Users, Globe, Building, Rocket, 
  Calendar, Heart, Share2, ChevronRight, 
  UsersRound, Target, Zap, Coins, Briefcase, 
  MessageSquare, ArrowLeft, MapPin, Loader2,
  Shield, Hash, Globe as GlobeIcon, Lock, Users as UsersIcon
} from 'lucide-react';
import { useRouter } from 'next/navigation';
import Sidebar from "@/components/sidebar";
import Link from 'next/link';

// Тип сообщества
type CommunityType = {
  _id?: string;
  slug: string;
  name: string;
  description: string;
  shortDescription?: string;
  membersCount: number;
  location?: string | {
    city?: string;
    country?: string;
    format?: string;
  };
  type: 'public' | 'private' | 'closed';
  category?: string;
  tags: string[];
  ownerId?: string;
  ownerType?: string;
  createdAt?: string;
  isFeatured?: boolean;
  activeProjects?: number;
  id?: number;
  members?: number;
};

// Моковые данные (изначальные)
const mockCommunities: CommunityType[] = [
 {
    id: 1,
    slug: 'tech-hub-almaty',
    name: 'Tech Hub Almaty',
    description: 'Крупнейшее сообщество IT-специалистов в Алматы. Регулярные митапы, хакатоны и нетворкинг сессии.',
    membersCount: 1250,
    activeProjects: 45,
    location: 'Алматы',
    isFeatured: true,
    tags: ['IT', 'Разработка', 'Нетворкинг', 'Митапы'],
    type: 'public'
  },
  {
    id: 2,
    slug: 'remote-workers-kazakhstan',
    name: 'Remote Workers Kazakhstan',
    description: 'Сообщество удалённых работников Казахстана. Обмен опытом, совместные проекты и поддержка.',
    membersCount: 890,
    activeProjects: 32,
    location: 'Удалённо',
    isFeatured: true,
    tags: ['Удалёнка', 'Фриланс', 'Digital Nomad'],
    type: 'public'
  },
  {
    id: 3,
    slug: 'ai-research-collective',
    name: 'AI Research Collective',
    description: 'Группа исследователей и разработчиков в области искусственного интеллекта. Совместные исследования.',
    membersCount: 345,
    activeProjects: 18,
    location: 'Нур-Султан',
    tags: ['AI', 'Machine Learning', 'Research'],
    type: 'closed'
  },
  {
    id: 4,
    slug: 'startup-founders-club',
    name: 'Startup Founders Club',
    description: 'Закрытый клуб основателей стартапов. Менторство, инвесторы и партнёрства.',
    membersCount: 210,
    activeProjects: 56,
    location: 'Алматы',
    tags: ['Стартапы', 'Инвестиции', 'Менторство'],
    type: 'private'
  },
  {
    id: 5,
    slug: 'creative-collective',
    name: 'Creative Collective',
    description: 'Сообщество креативных профессионалов: дизайнеров, артистов, музыкантов и создателей контента.',
    membersCount: 670,
    activeProjects: 28,
    location: 'Гибрид',
    tags: ['Дизайн', 'Креатив', 'Искусство'],
    type: 'public'
  },
  {
    id: 6,
    slug: 'greentech-alliance',
    name: 'GreenTech Alliance',
    description: 'Экологически ориентированные технологические проекты и устойчивые решения для Казахстана.',
    membersCount: 430,
    activeProjects: 15,
    location: 'Удалённо',
    tags: ['Экология', 'Технологии', 'Устойчивость'],
    type: 'public'
  }
];

const CommunitiesPage = () => {
  const router = useRouter();
  const [communities, setCommunities] = useState<CommunityType[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [allCommunities, setAllCommunities] = useState<CommunityType[]>([]);

  // Загружаем сообщества с бэкенда при загрузке страницы
  useEffect(() => {
    fetchCommunities();
  }, []);

  const fetchCommunities = async () => {
    setLoading(true);
    try {
      // Пробуем загрузить с бэкенда
      const response = await fetch('http://localhost:5000/api/communities', {
        credentials: 'include'
      });
      
      if (response.ok) {
        const data = await response.json();
        
        // Преобразуем данные с бэкенда в наш формат
        const backendCommunities = data.communities.map((comm: any) => ({
          _id: comm._id,
          slug: comm.slug,
          name: comm.name,
          description: comm.description,
          shortDescription: comm.shortDescription,
          membersCount: comm.membersCount || comm.members || 0,
          activeProjects: 0, // Можно добавить позже
          location: comm.location?.city || comm.location?.country || 'Не указано',
          type: comm.type || 'public',
          tags: comm.tags || [],
          isFeatured: false, // Можно добавить логику featured позже
          createdAt: comm.createdAt
        }));

        // Объединяем моковые данные с данными с бэкенда
        const combinedCommunities = [
          ...mockCommunities,
          ...backendCommunities.filter((backendComm: CommunityType) => 
            !mockCommunities.some(mockComm => mockComm.slug === backendComm.slug)
          )
        ];

        setAllCommunities(combinedCommunities);
        setCommunities(combinedCommunities);
      } else {
        // Если бэкенд недоступен, используем только моковые данные
        console.warn('Бэкенд недоступен, используем моковые данные');
        setAllCommunities(mockCommunities);
        setCommunities(mockCommunities);
      }
    } catch (error) {
      console.error('Ошибка загрузки сообществ:', error);
      // При ошибке используем моковые данные
      setAllCommunities(mockCommunities);
      setCommunities(mockCommunities);
    } finally {
      setLoading(false);
    }
  };

  // Поиск сообществ
  useEffect(() => {
    if (!searchQuery.trim()) {
      setCommunities(allCommunities);
      return;
    }

    const filtered = allCommunities.filter(community => 
      community.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      community.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      community.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase())) ||
      (community.location && typeof community.location === 'string' && 
       community.location.toLowerCase().includes(searchQuery.toLowerCase()))
    );

    setCommunities(filtered);
  }, [searchQuery, allCommunities]);

  // Функция для получения иконки типа сообщества
  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'public':
        return <GlobeIcon size={14} className="text-green-400" />;
      case 'private':
        return <Lock size={14} className="text-yellow-400" />;
      case 'closed':
        return <UsersIcon size={14} className="text-blue-400" />;
      default:
        return <GlobeIcon size={14} className="text-gray-400" />;
    }
  };

  // Функция для получения текста типа сообщества
  const getTypeText = (type: string) => {
    switch (type) {
      case 'public':
        return 'Публичное';
      case 'private':
        return 'Частное';
      case 'closed':
        return 'Закрытое';
      default:
        return 'Неизвестно';
    }
  };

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
                  Сообщества
                </h1>
                <p className="text-sm text-gray-400">Найди своё сообщество для коллабораций и роста</p>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-yellow-600" size={20} />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Поиск сообществ..."
                  className="w-64 bg-zinc-900 border border-yellow-600/30 rounded-lg py-3 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-yellow-500/50"
                />
              </div>
              <button 
                onClick={() => router.push('/store/community/create')}
                className="px-4 py-2 bg-gradient-to-r from-yellow-600 to-yellow-500 hover:from-yellow-500 hover:to-yellow-400 text-black rounded-lg font-bold transition"
              >
                Создать сообщество
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-6 py-8">
        {/* Статистика */}
        <div className="mb-8 grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-zinc-950 border border-yellow-600/20 rounded-xl p-4">
            <div className="flex items-center justify-between">
              <Users className="text-yellow-400" size={20} />
              <span className="text-2xl font-bold">
                {allCommunities.reduce((sum, comm) => sum + (comm.membersCount || 0), 0).toLocaleString()}
              </span>
            </div>
            <div className="text-sm text-gray-400 mt-2">Всего участников</div>
          </div>
          
          <div className="bg-zinc-950 border border-yellow-600/20 rounded-xl p-4">
            <div className="flex items-center justify-between">
              <Building className="text-yellow-400" size={20} />
              <span className="text-2xl font-bold">{allCommunities.length}</span>
            </div>
            <div className="text-sm text-gray-400 mt-2">Сообществ</div>
          </div>
          
          <div className="bg-zinc-950 border border-yellow-600/20 rounded-xl p-4">
            <div className="flex items-center justify-between">
              <Target className="text-yellow-400" size={20} />
              <span className="text-2xl font-bold">
                {allCommunities.reduce((sum, comm) => sum + (comm.activeProjects || 0), 0)}
              </span>
            </div>
            <div className="text-sm text-gray-400 mt-2">Активных проектов</div>
          </div>
          
          <div className="bg-zinc-950 border border-yellow-600/20 rounded-xl p-4">
            <div className="flex items-center justify-between">
              <Rocket className="text-yellow-400" size={20} />
              <span className="text-2xl font-bold text-green-400">
                {allCommunities.filter(c => c.isFeatured).length}
              </span>
            </div>
            <div className="text-sm text-gray-400 mt-2">Рекомендуемых</div>
          </div>
        </div>

        {/* Заголовок и фильтры */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-xl font-bold text-yellow-400">
              Все сообщества
              <span className="text-gray-400 text-lg ml-2">
                ({communities.length})
              </span>
            </h2>
            {loading && (
              <div className="flex items-center text-sm text-gray-400 mt-1">
                <Loader2 size={14} className="animate-spin mr-2" />
                Загрузка сообществ...
              </div>
            )}
          </div>

          <div className="flex items-center space-x-2">
            <button className="px-3 py-1.5 bg-zinc-900 hover:bg-zinc-800 border border-yellow-600/20 rounded-lg text-sm transition">
              Все
            </button>
            <button className="px-3 py-1.5 bg-zinc-900 hover:bg-zinc-800 border border-yellow-600/20 rounded-lg text-sm transition flex items-center">
              <GlobeIcon size={14} className="mr-1" />
              Публичные
            </button>
            <button className="px-3 py-1.5 bg-zinc-900 hover:bg-zinc-800 border border-yellow-600/20 rounded-lg text-sm transition flex items-center">
              <UsersIcon size={14} className="mr-1" />
              Закрытые
            </button>
          </div>
        </div>

        {/* Список сообществ */}
        {loading ? (
          <div className="flex justify-center items-center h-64">
            <Loader2 size={32} className="animate-spin text-yellow-400" />
          </div>
        ) : communities.length === 0 ? (
          <div className="text-center py-16">
            <div className="w-16 h-16 bg-zinc-900 rounded-full flex items-center justify-center mx-auto mb-4">
              <Users size={24} className="text-gray-400" />
            </div>
            <h3 className="text-xl font-bold text-gray-300 mb-2">Сообщества не найдены</h3>
            <p className="text-gray-400 mb-6">
              {searchQuery ? 'Попробуйте изменить поисковый запрос' : 'Создайте первое сообщество!'}
            </p>
            {!searchQuery && (
              <button 
                onClick={() => router.push('/store/community/create')}
                className="px-6 py-3 bg-gradient-to-r from-yellow-600 to-yellow-500 hover:from-yellow-500 hover:to-yellow-400 text-black rounded-lg font-bold transition"
              >
                Создать сообщество
              </button>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {communities.map((community, index) => (
              <Link 
                href={`/store/community/${community.slug}`}
                key={community._id || community.slug || index}
                className="block"
              >
                <div className="bg-zinc-950 border border-yellow-600/20 rounded-xl p-6 hover:border-yellow-500/40 transition cursor-pointer h-full">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <div className="flex items-center space-x-2 mb-2">
                        <h3 className="text-xl font-bold">{community.name}</h3>
                        {community.isFeatured && (
                          <span className="px-2 py-1 bg-yellow-600/20 text-yellow-400 rounded text-xs font-bold">
                            Рекомендуем
                          </span>
                        )}
                        <div className="flex items-center space-x-1 text-xs text-gray-400">
                          {getTypeIcon(community.type)}
                          <span>{getTypeText(community.type)}</span>
                        </div>
                      </div>
                      <p className="text-gray-400 text-sm mb-4">
                        {community.shortDescription || community.description}
                      </p>
                    </div>
                    <button 
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        // TODO: Добавить в избранное
                      }}
                      className="p-2 hover:bg-zinc-900 rounded-lg transition"
                    >
                      <Heart size={20} className="text-gray-400 hover:text-red-400" />
                    </button>
                  </div>

                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-6">
                      <div className="flex items-center space-x-2">
                        <Users size={16} className="text-yellow-400" />
                        <span className="text-sm">
                          {(community.membersCount || 0).toLocaleString()} участников
                        </span>
                      </div>
                      {community.activeProjects !== undefined && community.activeProjects > 0 && (
                        <div className="flex items-center space-x-2">
                          <Target size={16} className="text-yellow-400" />
                          <span className="text-sm">{community.activeProjects} активных проектов</span>
                        </div>
                      )}
                      {community.location && typeof community.location === 'string' && (
                        <div className="flex items-center space-x-2">
                          <MapPin size={16} className="text-yellow-400" />
                          <span className="text-sm">{community.location}</span>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex flex-wrap gap-2">
                      {community.tags.map((tag, idx) => (
                        <span 
                          key={idx} 
                          className="px-3 py-1 bg-zinc-900 border border-yellow-600/20 rounded-full text-xs"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <button 
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        // TODO: Логика присоединения
                      }}
                      className={`px-4 py-2 rounded-lg font-bold text-sm transition flex items-center space-x-2 ${
                        community.type === 'public'
                          ? 'bg-gradient-to-r from-yellow-600 to-yellow-500 hover:from-yellow-500 hover:to-yellow-400 text-black'
                          : 'bg-zinc-900 border border-yellow-600/20 hover:bg-zinc-800 text-white'
                      }`}
                    >
                      <span>
                        {community.type === 'public' ? 'Присоединиться' : 'Подать заявку'}
                      </span>
                      <ChevronRight size={16} />
                    </button>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}

        {/* Подсказка для новых пользователей */}
        {!loading && allCommunities.length > 0 && allCommunities.length <= 3 && (
          <div className="mt-12 text-center">
            <div className="inline-block bg-zinc-950 border border-yellow-600/20 rounded-xl p-6 max-w-md">
              <h3 className="text-lg font-bold text-yellow-400 mb-2">
                Создайте своё сообщество!
              </h3>
              <p className="text-gray-400 text-sm mb-4">
                Объединяйте людей вокруг общих интересов, делитесь знаниями и создавайте проекты вместе.
              </p>
              <button 
                onClick={() => router.push('/store/community/create')}
                className="px-6 py-2 bg-gradient-to-r from-yellow-600 to-yellow-500 hover:from-yellow-500 hover:to-yellow-400 text-black rounded-lg font-bold transition"
              >
                Создать сообщество
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CommunitiesPage;