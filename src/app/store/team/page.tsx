// src/app/store/team/page.tsx
"use client";
import React, { useState, useEffect } from 'react';
import { 
  Search, Filter, Users, Target, Star, Heart, 
  Share2, ChevronRight, Calendar, Zap, Briefcase, 
  MessageSquare, ArrowLeft, MapPin, Clock, 
  UsersRound, Trophy, CheckCircle, GitBranch, ExternalLink,
  Loader2,
  AlertCircle,
  Plus
} from 'lucide-react';
import { useRouter } from 'next/navigation';
import Sidebar from "@/components/sidebar";

const TeamsPage = () => {
  const router = useRouter();
  const [activeFilter, setActiveFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [teamsFromApi, setTeamsFromApi] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [apiError, setApiError] = useState('');

  // Mock данные (оригинальные 6 команд)
  const mockTeams = [
    {
      id: 1,
      name: 'Quantum Builders',
      description: 'Команда fullstack разработчиков специализируется на создании высоконагруженных веб-приложений и SaaS платформ.',
      status: 'recruiting',
      members: 5,
      lookingFor: 2,
      location: 'Удалённо',
      founded: '2023',
      projects: 8,
      skills: ['React', 'Node.js', 'TypeScript', 'AWS', 'MongoDB'],
      lookingForRoles: ['Frontend Developer', 'DevOps Engineer'],
      category: 'technical',
      tags: ['Квантовые вычисления', 'Финансы', 'AI'],
      isRecruiting: true,
      isFormed: false,
      openToProjects: true,
      membersCount: 5,
      projectsCount: 8
    },
    {
      id: 2,
      name: 'AI Research Lab',
      description: 'Исследовательская группа в области машинного обучения и нейронных сетей. Работаем над научными публикациями.',
      status: 'recruiting',
      members: 4,
      lookingFor: 1,
      location: 'Гибрид (Алматы)',
      founded: '2022',
      projects: 6,
      skills: ['Python', 'PyTorch', 'TensorFlow', 'Research'],
      lookingForRoles: ['ML Researcher'],
      category: 'research',
      tags: ['Исследования', 'ИИ', 'Наука'],
      isRecruiting: true,
      isFormed: false,
      openToProjects: true,
      membersCount: 4,
      projectsCount: 6
    },
    {
      id: 3,
      name: 'EcoTech Solutions',
      description: 'Стартап в области зелёных технологий. Разрабатываем IoT решения для мониторинга экологических показателей.',
      status: 'active',
      members: 3,
      lookingFor: 3,
      location: 'Нур-Султан',
      founded: '2024',
      projects: 2,
      skills: ['IoT', 'Embedded', 'Python', 'Hardware'],
      lookingForRoles: ['Hardware Engineer', 'Product Manager', 'UI/UX Designer'],
      category: 'technical',
      tags: ['IoT', 'Экология', 'Зелёные технологии'],
      isRecruiting: true,
      isFormed: false,
      openToProjects: true,
      membersCount: 3,
      projectsCount: 2
    },
    {
      id: 4,
      name: 'Creative Digital Agency',
      description: 'Агентство полного цикла: дизайн, разработка, маркетинг. Работаем с международными клиентами.',
      status: 'recruiting',
      members: 7,
      lookingFor: 2,
      location: 'Удалённо',
      founded: '2021',
      projects: 45,
      skills: ['UI/UX', 'Web Development', 'Marketing', 'Branding'],
      lookingForRoles: ['Graphic Designer', 'Content Writer'],
      category: 'creative',
      tags: ['Дизайн', 'Маркетинг', 'Креатив'],
      isRecruiting: true,
      isFormed: true,
      openToProjects: true,
      membersCount: 7,
      projectsCount: 45
    },
    {
      id: 5,
      name: 'HealthTech Pioneers',
      description: 'Разработка медицинских приложений и телемедицинских решений для Казахстана и Центральной Азии.',
      status: 'planning',
      members: 2,
      lookingFor: 4,
      location: 'Гибрид',
      founded: '2024',
      projects: 1,
      skills: ['Flutter', 'Healthcare', 'Compliance', 'Security'],
      lookingForRoles: ['Mobile Developer', 'Doctor', 'QA Engineer', 'Business Analyst'],
      category: 'technical',
      tags: ['Медицина', 'Здоровье', 'Технологии'],
      isRecruiting: true,
      isFormed: false,
      openToProjects: true,
      membersCount: 2,
      projectsCount: 1
    },
    {
      id: 6,
      name: 'Blockchain Devs',
      description: 'Эксперты в области блокчейн технологий. Разработка смарт-контрактов, DeFi и NFT проектов.',
      status: 'recruiting',
      members: 4,
      lookingFor: 1,
      location: 'Удалённо',
      founded: '2023',
      projects: 5,
      skills: ['Solidity', 'Web3.js', 'Ethereum', 'Smart Contracts'],
      lookingForRoles: ['Blockchain Developer'],
      category: 'technical',
      tags: ['Блокчейн', 'Web3', 'Криптовалюты'],
      isRecruiting: true,
      isFormed: true,
      openToProjects: true,
      membersCount: 4,
      projectsCount: 5
    }
  ];

  const filters = [
    { id: 'all', label: 'Все команды' },
    { id: 'recruiting', label: 'Набор открыт' },
    { id: 'startup', label: 'Стартап-команды' },
    { id: 'remote', label: 'Удалённые команды' },
    { id: 'tech', label: 'Технические' },
    { id: 'creative', label: 'Креативные' },
    { id: 'research', label: 'Исследовательские' }
  ];

  // Функция для загрузки команд из API
  useEffect(() => {
    const fetchTeams = async () => {
      try {
        setLoading(true);
        setApiError('');
        
        const response = await fetch('http://localhost:5000/api/teams', {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
          },
          credentials: 'include'
        });

        if (!response.ok) {
          throw new Error(`Ошибка HTTP: ${response.status}`);
        }

        const data = await response.json();
        
        if (data.success) {
          // Преобразуем данные из API в формат совместимый с нашим UI
          const formattedTeams = data.data.map((team: any, index: number) => ({
            id: mockTeams.length + index + 1, // Уникальный ID
            name: team.name,
            description: team.description,
            status: team.status || (team.isRecruiting ? 'recruiting' : 'active'),
            members: team.membersCount || 1,
            lookingFor: team.lookingForRoles?.length || 0,
            location: team.location,
            founded: team.founded,
            projects: team.projectsCount || 0,
            skills: team.skills || [],
            lookingForRoles: team.lookingForRoles || [],
            category: team.category,
            tags: team.tags || [],
            isRecruiting: team.isRecruiting,
            isFormed: team.isFormed || false,
            openToProjects: team.openToProjects,
            membersCount: team.membersCount || 1,
            projectsCount: team.projectsCount || 0,
            creatorId: team.creatorId,
            creatorName: team.creatorName,
            createdAt: team.createdAt,
            isFromApi: true // Маркер что команда из БД
          }));

          setTeamsFromApi(formattedTeams);
        } else {
          throw new Error(data.message || 'Не удалось загрузить команды');
        }
      } catch (error: any) {
        console.error('Ошибка загрузки команд:', error);
        setApiError(error.message || 'Ошибка подключения к серверу');
        
        // Показываем только mock данные при ошибке
        setTeamsFromApi([]);
      } finally {
        setLoading(false);
      }
    };

    fetchTeams();
  }, []);

  // Объединяем mock данные и данные из API
  const allTeams = [...mockTeams, ...teamsFromApi];

  // Фильтрация команд
  const filteredTeams = allTeams.filter(team => {
    // Фильтр по категории
    if (activeFilter !== 'all') {
      if (activeFilter === 'recruiting' && !team.isRecruiting) return false;
      if (activeFilter === 'remote' && team.location !== 'Удалённо') return false;
      if (activeFilter === 'tech' && team.category !== 'technical') return false;
      if (activeFilter === 'creative' && team.category !== 'creative') return false;
      if (activeFilter === 'research' && team.category !== 'research') return false;
    }

    // Поиск по названию, описанию, тегам
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      return (
        team.name.toLowerCase().includes(query) ||
        team.description.toLowerCase().includes(query) ||
        team.tags.some((tag: string) => tag.toLowerCase().includes(query)) ||
        team.skills.some((skill: string) => skill.toLowerCase().includes(query)) ||
        team.lookingForRoles.some((role: string) => role.toLowerCase().includes(query))
      );
    }

    return true;
  });

  // Функция для обработки клика по карточке команды
  const handleTeamClick = (teamName: string) => {
    const formattedName = teamName.toLowerCase().replace(/\s+/g, '-');
    router.push(`/store/team/${formattedName}`);
  };

  // Функция для получения цвета категории
  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'technical':
        return 'bg-blue-900/30 text-blue-400 border border-blue-800/50';
      case 'creative':
        return 'bg-purple-900/30 text-purple-400 border border-purple-800/50';
      case 'research':
        return 'bg-emerald-900/30 text-emerald-400 border border-emerald-800/50';
      default:
        return 'bg-zinc-900 text-gray-400 border border-yellow-600/20';
    }
  };

  // Функция для получения русского названия категории
  const getCategoryLabel = (category: string) => {
    switch (category) {
      case 'technical':
        return 'Техническая';
      case 'creative':
        return 'Креативная';
      case 'research':
        return 'Исследовательская';
      default:
        return category;
    }
  };

  // Функция для обработки создания команды
  const handleCreateTeam = () => {
    if (typeof window !== 'undefined') {
      const userName = localStorage.getItem('userName');
      if (userName) {
        router.push('/store/team/create');
      } else {
        router.push(`/auth?returnUrl=/store/team/create`);
      }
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
                className="p-2 hover:bg-zinc-900 rounded-lg transition group"
              >
                <ArrowLeft size={20} className="text-yellow-500 group-hover:text-yellow-400" />
              </button>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-yellow-400 via-yellow-500 to-yellow-600 bg-clip-text text-transparent">
                  Команды
                </h1>
                <p className="text-sm text-gray-400">Найди команду или создай свою</p>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-yellow-600" size={20} />
                <input
                  type="text"
                  placeholder="Поиск команд, ролей, навыков..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-64 bg-zinc-900 border border-yellow-600/30 rounded-lg py-3 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-yellow-500/50"
                />
              </div>
              <button 
                onClick={handleCreateTeam}
                className="px-4 py-2 bg-gradient-to-r from-yellow-600 to-yellow-500 hover:from-yellow-500 hover:to-yellow-400 text-black rounded-lg font-bold transition flex items-center gap-2"
              >
                <Plus size={20} />
                Создать команду
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-6 py-8">
        {/* Hero секция */}
        <div className="bg-gradient-to-r from-zinc-900 to-zinc-950 border border-yellow-600/20 rounded-2xl p-8 mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-3xl font-bold mb-4">
                <span className="bg-gradient-to-r from-yellow-400 to-yellow-600 bg-clip-text text-transparent">
                  Найди свою команду или собери новую
                </span>
              </h2>
              <p className="text-gray-400 mb-6 max-w-2xl">
                Присоединяйся к существующим командам или создавай свои для реализации проектов. 
                От стартапов до исследовательских групп — найди людей, которые разделяют твои цели.
              </p>
              <div className="flex items-center space-x-4">
                <button 
                  onClick={() => window.scrollTo({ top: document.getElementById('teams-grid')?.offsetTop, behavior: 'smooth' })}
                  className="px-6 py-3 bg-gradient-to-r from-yellow-600 to-yellow-500 hover:from-yellow-500 hover:to-yellow-400 text-black rounded-lg font-bold transition flex items-center"
                >
                  <Users className="mr-2" size={20} />
                  Присоединиться к команде
                </button>
                <button className="px-6 py-3 bg-zinc-800 hover:bg-zinc-700 border border-yellow-600/20 rounded-lg transition flex items-center">
                  <Target className="mr-2" size={20} />
                  Найти исполнителей
                </button>
              </div>
            </div>
            
            <div className="hidden lg:block">
              <div className="relative">
                <div className="w-64 h-64 bg-gradient-to-br from-yellow-600/20 to-yellow-500/10 rounded-full blur-2xl"></div>
                <UsersRound className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-yellow-400" size={120} />
              </div>
            </div>
          </div>
        </div>

        {/* Информация о загрузке */}
        {apiError && (
          <div className="mb-6 p-4 bg-red-500/10 border border-red-500/30 rounded-lg">
            <div className="flex items-center text-red-400">
              <AlertCircle className="mr-2" size={20} />
              <span>Ошибка загрузки команд из базы данных: {apiError}</span>
            </div>
            <p className="text-gray-400 text-sm mt-1">
              Показываем только демонстрационные команды. Проверьте подключение к серверу.
            </p>
          </div>
        )}

        {/* Фильтры и сортировка */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <div className="text-sm text-gray-400">
              {loading ? (
                <div className="flex items-center">
                  <Loader2 className="animate-spin mr-2" size={16} />
                  Загрузка команд...
                </div>
              ) : (
                <>
                  Найдено <span className="text-yellow-400 font-bold">{filteredTeams.length}</span> активных команд
                  {teamsFromApi.length > 0 && (
                    <span className="ml-2 text-green-400">
                      (+{teamsFromApi.length} из базы данных)
                    </span>
                  )}
                </>
              )}
            </div>
            <div className="flex items-center space-x-3">
              <button className="px-4 py-2 bg-zinc-900 hover:bg-zinc-800 border border-yellow-600/20 rounded-lg transition flex items-center space-x-2">
                <Filter size={18} />
                <span>Фильтры</span>
              </button>
              <select className="px-4 py-2 bg-zinc-900 border border-yellow-600/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-500">
                <option>Сортировка: По актуальности</option>
                <option>По размеру команды</option>
                <option>По количеству проектов</option>
                <option>По дате создания</option>
              </select>
            </div>
          </div>

          <div className="flex space-x-2 overflow-x-auto pb-2">
            {filters.map((filter) => (
              <button
                key={filter.id}
                onClick={() => setActiveFilter(filter.id)}
                className={`px-4 py-2 rounded-lg transition whitespace-nowrap ${
                  activeFilter === filter.id
                    ? 'bg-gradient-to-r from-yellow-600 to-yellow-500 text-black'
                    : 'bg-zinc-900 hover:bg-zinc-800'
                }`}
              >
                {filter.label}
              </button>
            ))}
          </div>
        </div>

        {/* Сетка команд */}
        <div id="teams-grid" className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
          {loading ? (
            // Показ скелетонов во время загрузки
            Array.from({ length: 6 }).map((_, index) => (
              <div key={`skeleton-${index}`} className="bg-zinc-950 border border-yellow-600/20 rounded-xl p-6 animate-pulse">
                <div className="h-6 bg-zinc-900 rounded mb-4"></div>
                <div className="h-4 bg-zinc-900 rounded mb-2"></div>
                <div className="h-4 bg-zinc-900 rounded mb-4"></div>
                <div className="flex gap-2 mb-4">
                  <div className="h-6 w-16 bg-zinc-900 rounded"></div>
                  <div className="h-6 w-20 bg-zinc-900 rounded"></div>
                </div>
                <div className="grid grid-cols-2 gap-4 mb-4">
                  {Array.from({ length: 4 }).map((_, i) => (
                    <div key={i} className="h-10 bg-zinc-900 rounded"></div>
                  ))}
                </div>
              </div>
            ))
          ) : filteredTeams.length === 0 ? (
            <div className="col-span-full text-center py-12">
              <div className="text-gray-400 mb-4">
                <UsersRound className="mx-auto mb-4" size={64} />
                <h3 className="text-xl font-bold mb-2">Команды не найдены</h3>
                <p>Попробуйте изменить параметры поиска или создать свою команду</p>
              </div>
              <button 
                onClick={handleCreateTeam}
                className="px-6 py-3 bg-gradient-to-r from-yellow-600 to-yellow-500 hover:from-yellow-500 hover:to-yellow-400 text-black rounded-lg font-bold transition"
              >
                Создать первую команду
              </button>
            </div>
          ) : (
            filteredTeams.map((team) => (
              <div 
                key={team.id} 
                className="cursor-pointer transform transition-all duration-300 hover:scale-[1.02] group"
                onClick={() => handleTeamClick(team.name)}
              >
                <div className="bg-zinc-950 border border-yellow-600/20 rounded-xl p-6 hover:border-yellow-500/40 
                             hover:shadow-lg hover:shadow-yellow-500/10 transition-all duration-300 h-full">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <h3 className="text-xl font-bold group-hover:text-yellow-400 transition">{team.name}</h3>
                        {team.isFromApi && (
                          <span className="px-2 py-0.5 bg-green-900/30 text-green-400 text-xs font-medium rounded border border-green-800/50">
                            Живая
                          </span>
                        )}
                      </div>
                      <p className="text-gray-400 text-sm mb-4 line-clamp-3">{team.description}</p>
                    </div>
                    <span className={`px-2 py-1 rounded text-xs font-bold ${
                      team.status === 'recruiting' ? 'bg-green-600/20 text-green-400' :
                      team.status === 'active' ? 'bg-blue-600/20 text-blue-400' :
                      'bg-yellow-600/20 text-yellow-400'
                    }`}>
                      {team.status === 'recruiting' ? 'Набор открыт' : team.status === 'active' ? 'Активна' : 'Планирование'}
                    </span>
                  </div>

                  {/* Категория и теги */}
                  <div className="mb-4">
                    <span className={`px-3 py-1.5 rounded-lg text-sm font-medium ${getCategoryColor(team.category)}`}>
                      {getCategoryLabel(team.category)}
                    </span>
                    <div className="flex flex-wrap gap-2 mt-3">
                      {team.tags.slice(0, 3).map((tag: string, idx: number) => (
                        <span key={idx} className="px-2.5 py-1 bg-zinc-900 text-gray-300 text-xs rounded-lg border border-yellow-600/20">
                          {tag}
                        </span>
                      ))}
                      {team.tags.length > 3 && (
                        <span className="px-2.5 py-1 bg-zinc-900 text-gray-500 text-xs rounded-lg border border-yellow-600/20">
                          +{team.tags.length - 3}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Дополнительные статусы */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {team.isRecruiting && (
                      <span className="px-2 py-1 bg-gradient-to-r from-green-900/50 to-emerald-900/30 
                                     text-green-400 text-xs font-medium rounded border border-green-800/50">
                        Идёт набор
                      </span>
                    )}
                    {team.openToProjects && (
                      <span className="px-2 py-1 bg-gradient-to-r from-yellow-900/50 to-amber-900/30 
                                     text-yellow-400 text-xs font-medium rounded border border-yellow-800/50">
                        Открыта к проектам
                      </span>
                    )}
                    {team.isFromApi && (
                      <span className="px-2 py-1 bg-gradient-to-r from-blue-900/50 to-blue-900/30 
                                     text-blue-400 text-xs font-medium rounded border border-blue-800/50">
                        Создана {team.creatorName}
                      </span>
                    )}
                  </div>

                  <div className="grid grid-cols-2 gap-4 mb-4">
                    <div>
                      <div className="text-sm text-gray-400">Участники</div>
                      <div className="font-bold text-lg flex items-center">
                        <Users size={16} className="mr-2 text-yellow-400" />
                        {team.members}/{team.members + team.lookingFor}
                      </div>
                    </div>
                    <div>
                      <div className="text-sm text-gray-400">Проекты</div>
                      <div className="font-bold text-lg">{team.projects}</div>
                    </div>
                    <div>
                      <div className="text-sm text-gray-400">Основана</div>
                      <div className="font-bold text-lg">{team.founded}</div>
                    </div>
                    <div>
                      <div className="text-sm text-gray-400">Локация</div>
                      <div className="font-bold text-lg">{team.location}</div>
                    </div>
                  </div>

                  {team.lookingForRoles.length > 0 && (
                    <div className="mb-4">
                      <div className="text-sm text-gray-400 mb-2">Ищут:</div>
                      <div className="flex flex-wrap gap-2">
                        {team.lookingForRoles.slice(0, 3).map((role: string, idx: number) => (
                          <span key={idx} className="px-3 py-1 bg-yellow-600/10 border border-yellow-600/20 rounded-full text-sm">
                            {role}
                          </span>
                        ))}
                        {team.lookingForRoles.length > 3 && (
                          <span className="px-3 py-1 bg-zinc-900 text-gray-400 text-sm">
                            +{team.lookingForRoles.length - 3}
                          </span>
                        )}
                      </div>
                    </div>
                  )}

                  <div className="border-t border-yellow-600/20 pt-4">
                    {team.skills.length > 0 && (
                      <div className="flex flex-wrap gap-1 mb-4">
                        {team.skills.slice(0, 5).map((skill: string, idx: number) => (
                          <span key={idx} className="px-2 py-1 bg-zinc-900 border border-yellow-600/20 rounded text-xs">
                            {skill}
                          </span>
                        ))}
                        {team.skills.length > 5 && (
                          <span className="px-2 py-1 bg-zinc-900 text-gray-500 text-xs">
                            +{team.skills.length - 5}
                          </span>
                        )}
                      </div>
                    )}

                    <div className="flex items-center space-x-3">
                      <button 
                        className="flex-1 py-2 bg-gradient-to-r from-yellow-600 to-yellow-500 hover:from-yellow-500 hover:to-yellow-400 text-black rounded-lg font-bold transition"
                        onClick={(e) => {
                          e.stopPropagation();
                          if (team.isFromApi && team.contactEmail) {
                            window.location.href = `mailto:${team.contactEmail}`;
                          } else {
                            // Для mock команд показываем уведомление
                            alert('Для подачи заявки перейдите на страницу команды');
                          }
                        }}
                      >
                        {team.isRecruiting ? 'Подать заявку' : 'Связаться'}
                      </button>
                      <button className="p-2 bg-zinc-900 hover:bg-zinc-800 rounded-lg transition" onClick={(e) => e.stopPropagation()}>
                        <MessageSquare size={18} />
                      </button>
                      <button className="p-2 bg-zinc-900 hover:bg-zinc-800 rounded-lg transition" onClick={(e) => e.stopPropagation()}>
                        <Heart size={18} />
                      </button>
                    </div>
                    
                    {/* Кнопка просмотра деталей */}
                    <div className="mt-4 pt-4 border-t border-yellow-600/20">
                      <div className="flex items-center justify-center gap-2 text-yellow-500 hover:text-yellow-400 transition-colors cursor-pointer"
                           onClick={(e) => {
                             e.stopPropagation();
                             handleTeamClick(team.name);
                           }}>
                        <span className="font-medium">Подробнее о команде</span>
                        <ExternalLink size={16} className="transition-transform group-hover:translate-x-1" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Статистика */}
        <div className="mt-12 bg-zinc-950 border border-yellow-600/20 rounded-2xl p-8">
          <h2 className="text-2xl font-bold text-yellow-400 mb-6 text-center">Команды в цифрах</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-4xl font-bold text-yellow-400 mb-2">{allTeams.length}</div>
              <div className="text-gray-400">Всего команд</div>
              {teamsFromApi.length > 0 && (
                <div className="text-sm text-green-400 mt-1">
                  {teamsFromApi.length} создано пользователями
                </div>
              )}
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-yellow-400 mb-2">
                {allTeams.filter(t => t.isRecruiting).length}
              </div>
              <div className="text-gray-400">Команд ищут участников</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-yellow-400 mb-2">
                {Math.round((allTeams.filter(t => t.isRecruiting).length / allTeams.length) * 100)}%
              </div>
              <div className="text-gray-400">Открыты к сотрудничеству</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-yellow-400 mb-2">
                {Math.round(allTeams.reduce((sum, t) => sum + t.members, 0) / allTeams.length * 10) / 10}
              </div>
              <div className="text-gray-400">Средний размер команды</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TeamsPage;