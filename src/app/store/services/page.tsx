//store/services/page.tsx
"use client";
import React, { useState, useEffect } from 'react';
import { 
  Search, Filter, Briefcase, Clock, DollarSign, 
  Globe, Star, Heart, Share2, ChevronRight, 
  Calendar, Zap, Target, Users, ArrowLeft,
  FileText, CheckCircle, MessageSquare, ThumbsUp,
  MapPin, X, Plus, User, Handshake, Loader2
} from 'lucide-react';
import { useRouter } from 'next/navigation';
import Sidebar from "@/components/sidebar";
import toast from 'react-hot-toast';

// Типы из главной страницы
interface ProjectOpportunity {
  id: string;
  _id?: string;
  title: string;
  description: string;
  type: 'project' | 'startup' | 'event' | 'research' | 'freelance';
  status: 'recruiting' | 'planning' | 'active' | 'completed';
  teamSize: { current: number; needed: number };
  timeline: string;
  compensation: string;
  skills: string[];
  location: 'remote' | 'hybrid' | 'onsite';
  createdAt: string;
  postedBy: {
    name: string;
    avatar: string;
    rating: number;
    completedProjects: number;
    totalProjects: number; 
  };
  ownerId: string;
  ownerType: string;
  applications?: any[];
  teamMembers?: any[];
  applicationsCount: number;
  urgency: 'low' | 'medium' | 'high';
}

const ServicesPage = () => {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState('all');
  const [selectedProject, setSelectedProject] = useState<ProjectOpportunity | null>(null);
  const [showProjectModal, setShowProjectModal] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [projects, setProjects] = useState<ProjectOpportunity[]>([]);
  const [appliedProjects, setAppliedProjects] = useState<Set<string>>(new Set());

  const tabs = [
    { id: 'all', label: 'Все проекты' },
    { id: 'startup', label: 'Стартапы' },
    { id: 'research', label: 'Исследования' },
    { id: 'event', label: 'Мероприятия' },
    { id: 'freelance', label: 'Фриланс' }
  ];

  /*
  // Статичные проекты (изначальные данные)
  const staticProjects: ProjectOpportunity[] = [
    {
      id: '1',
      title: 'Разработка MVP для EdTech платформы',
      description: 'Ищем fullstack разработчика для создания MVP образовательной платформы с элементами геймификации. Проект seed-финансирован, есть UI/UX дизайнер.',
      type: 'startup',
      status: 'recruiting',
      teamSize: { current: 3, needed: 2 },
      timeline: '3-4 месяца',
      compensation: 'Оплата + equity 5-10%',
      skills: ['React', 'Node.js', 'PostgreSQL', 'AWS'],
      location: 'remote',
      createdAt: '2 дня назад',
      postedBy: {
        name: 'Алексей Петров',
        avatar: '',
        rating: 4.8,
        completedProjects: 12
      },
      applications: 8,
      urgency: 'high'
    },
    {
      id: '2',
      title: 'Исследование рынка для HealthTech в Казахстане',
      description: 'Требуется аналитик/маркетолог для проведения глубокого исследования рынка медицинских технологий. Данные будут использованы для привлечения инвестиций.',
      type: 'research',
      status: 'recruiting',
      teamSize: { current: 1, needed: 1 },
      timeline: '4-6 недель',
      compensation: 'Договорная',
      skills: ['Аналитика', 'Маркетинг', 'Медицина', 'Английский'],
      location: 'hybrid',
      createdAt: '1 день назад',
      postedBy: {
        name: 'MedTech Lab',
        avatar: '',
        rating: 4.9,
        completedProjects: 23
      },
      applications: 5,
      urgency: 'medium'
    },
    {
      id: '3',
      title: 'Организация хакатона по AI',
      description: 'Формируем команду для организации хакатона с фокусом на искусственный интеллект. Нужны координаторы, менеджеры и технические специалисты.',
      type: 'event',
      status: 'planning',
      teamSize: { current: 4, needed: 6 },
      timeline: '2 месяца',
      compensation: 'Опыт + рекомендации',
      skills: ['Организация', 'Event-менеджмент', 'AI/ML', 'Коммуникация'],
      location: 'onsite',
      createdAt: '3 дня назад',
      postedBy: {
        name: 'AI Community KZ',
        avatar: '',
        rating: 4.7,
        completedProjects: 15
      },
      applications: 12,
      urgency: 'medium'
    },
    {
      id: '4',
      title: 'Разработка мобильного приложения для волонтёров',
      description: 'Социальный проект: создание платформы для координации волонтёрской деятельности. Ищем разработчиков и дизайнеров на партнёрских условиях.',
      type: 'project',
      status: 'recruiting',
      teamSize: { current: 2, needed: 3 },
      timeline: '5-6 месяцев',
      compensation: 'Партнёрство + грантовое финансирование',
      skills: ['React Native', 'UI/UX', 'Firebase', 'Соц. проекты'],
      location: 'remote',
      createdAt: '1 неделю назад',
      postedBy: {
        name: 'Social Impact Hub',
        avatar: '',
        rating: 4.9,
        completedProjects: 8
      },
      applications: 7,
      urgency: 'low'
    },
    {
      id: '5',
      title: 'Технический сооснователь для FinTech стартапа',
      description: 'Основатель с бизнес-бэкграундом ищет технического сооснователя для разработки платежного решения для малого бизнеса. Есть первые клиенты.',
      type: 'startup',
      status: 'recruiting',
      teamSize: { current: 1, needed: 1 },
      timeline: 'Долгосрочно',
      compensation: 'Equity 25-40%',
      skills: ['Blockchain', 'Backend', 'FinTech', 'Архитектура'],
      location: 'hybrid',
      createdAt: '5 часов назад',
      postedBy: {
        name: 'Дамир Куанышев',
        avatar: '',
        rating: 4.6,
        completedProjects: 3
      },
      applications: 15,
      urgency: 'high'
    },
    {
      id: '6',
      title: 'Фриланс: разработка корпоративного портала',
      description: 'Крупной компании требуется разработчик/команда для создания внутреннего портала. Проект на 3 месяца с возможностью продления.',
      type: 'freelance',
      status: 'recruiting',
      teamSize: { current: 0, needed: 2 },
      timeline: '3 месяца',
      compensation: '800 000 ₸/месяц',
      skills: ['Vue.js', 'Python', 'Docker', 'REST API'],
      location: 'remote',
      createdAt: '2 дня назад',
      postedBy: {
        name: 'TechCorp KZ',
        avatar: '',
        rating: 4.8,
        completedProjects: 45
      },
      applications: 9,
      urgency: 'medium'
    }
  ];
  */

  // При открытии модального окна проверяем статус заявки
useEffect(() => {
  if (selectedProject) {
    // Можно проверить, подал ли пользователь заявку на этот проект
    // и обновить appliedProjects
  }
}, [selectedProject]);


  // Загрузка поданных заявок при монтировании
useEffect(() => {
  loadUserApplications();
}, []);

const loadUserApplications = async () => {
  try {
    const response = await fetch('http://localhost:5000/api/projects/user/applications', {
      credentials: 'include',
    });
    
    if (response.ok) {
      const data = await response.json();
      const appliedIds = data.applications?.map((app: any) => app.projectId) || [];
      setAppliedProjects(new Set(appliedIds));
    }
  } catch (error) {
    console.error('Ошибка загрузки заявок:', error);
    setAppliedProjects(new Set());
  }
};

const handleApply = async (projectId: string) => {
  try {
    const response = await fetch(`http://localhost:5000/api/projects/${projectId}/apply`, {
      method: 'POST',
      credentials: 'include',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ message: 'Хочу участвовать в проекте!' }),
    });
    
    if (response.ok) {
      setAppliedProjects(prev => new Set([...prev, projectId]));
      toast.success('Заявка отправлена!');
    } else {
      const error = await response.json();
      toast.error(error.message || 'Ошибка отправки заявки');
    }
  } catch (error) {
    console.error('Ошибка отправки заявки:', error);
    toast.error('Ошибка отправки заявки');
  }
};

  // Загрузка проектов из API
  useEffect(() => {
    loadProjects();
  }, []);

const loadProjects = async () => {
  setIsLoading(true);
  try {
    const response = await fetch('http://localhost:5000/api/projects');
    if (response.ok) {
      const apiProjects = await response.json();
      
      const validProjects = apiProjects
        .filter((project: any) => 
          project && 
          project._id && 
          project.ownerId && 
          project.ownerType &&
          project.postedBy // Убедимся, что postedBy существует
        )
        .map((project: any): ProjectOpportunity => ({
          id: project._id,
          _id: project._id,
          title: project.title,
          description: project.description,
          type: project.type,
          status: project.status === 'active' ? 'recruiting' : 
                  project.status === 'completed' ? 'completed' : 
                  project.status === 'cancelled' ? 'planning' : 'recruiting',
          teamSize: project.teamSize || { current: 1, needed: 1 },
          timeline: project.timeline,
          compensation: project.compensation,
          skills: Array.isArray(project.skills) ? project.skills : [],
          location: project.location,
          createdAt: formatCreatedAt(project.createdAt),
          postedBy: {
            name: project.postedBy?.name || project.ownerName || 'Неизвестный',
            avatar: project.postedBy?.avatar || '',
            rating: project.postedBy?.rating || 0,
            // Убедитесь, что используем totalProjects из postedBy
            totalProjects: project.postedBy?.totalProjects || 1,
            completedProjects: project.postedBy?.completedProjects || 0
          },
          ownerId: project.ownerId,
          ownerType: project.ownerType,
          applications: Array.isArray(project.applications) ? project.applications : [],
          teamMembers: Array.isArray(project.teamMembers) ? project.teamMembers : [],
          applicationsCount: project.applicationsCount || 
                           (Array.isArray(project.applications) ? project.applications.length : 0),
          urgency: project.urgency || 'medium'
        }));

      setProjects(validProjects);
    } else {
      setProjects([]);
    }
  } catch (error) {
    console.error('Ошибка загрузки проектов:', error);
    setProjects([]);
  } finally {
    setIsLoading(false);
  }
};
  // Форматирование даты создания
  const formatCreatedAt = (dateString: string) => {
    try {
      const date = new Date(dateString);
      const now = new Date();
      const diffMs = now.getTime() - date.getTime();
      const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
      
      if (diffDays === 0) return 'Сегодня';
      if (diffDays === 1) return 'Вчера';
      if (diffDays < 7) return `${diffDays} дня назад`;
      if (diffDays < 30) return `${Math.floor(diffDays / 7)} неделю назад`;
      return `${Math.floor(diffDays / 30)} месяц назад`;
    } catch {
      return 'Недавно';
    }
  };

  const handleCreateProject = async () => {
    try {
      const res = await fetch('http://localhost:5000/api/auth/check', {
        credentials: 'include'
      });
      
      if (res.ok) {
        router.push('/store/services/create');
      } else {
        router.push(`/auth?returnUrl=${encodeURIComponent('/store/services/create')}`);
      }
    } catch (err) {
      console.error('Ошибка проверки авторизации:', err);
      router.push(`/auth?returnUrl=${encodeURIComponent('/store/services/create')}`);
    }
  };

  const ProjectModal = ({ project }: { project: ProjectOpportunity }) => (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-zinc-900 border border-yellow-600/30 rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6 border-b border-yellow-600/20">
          <div className="flex items-center justify-between">
            <h3 className="text-2xl font-bold text-yellow-400">{project.title}</h3>
            <button onClick={() => setShowProjectModal(false)} className="p-2 hover:bg-zinc-800 rounded-lg transition">
              <X size={24} />
            </button>
          </div>
          <div className="flex items-center space-x-4 mt-2">
            <span className="px-3 py-1 bg-zinc-800 rounded-full text-sm">{project.type}</span>
            <span className="px-3 py-1 bg-yellow-600/20 text-yellow-400 rounded-full text-sm">{project.status}</span>
            <span className="px-3 py-1 bg-blue-600/20 text-blue-400 rounded-full text-sm flex items-center">
              <Users size={14} className="mr-1" />
              {project.teamSize.current}/{project.teamSize.needed}
            </span>
          </div>
        </div>

        <div className="p-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
              <h4 className="font-bold text-lg mb-3">О проекте</h4>
              <p className="text-gray-300 mb-6">{project.description}</p>
              
              <div className="mb-6">
                <h5 className="font-bold mb-2">Ищем специалистов:</h5>
                <div className="flex flex-wrap gap-2">
                  {project.skills.map((skill, idx) => (
                    <span key={idx} className="px-3 py-1 bg-zinc-800 border border-yellow-600/20 rounded-full text-sm">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div className="bg-zinc-800 rounded-lg p-4 mb-6">
                <h5 className="font-bold mb-3">Компенсация и условия</h5>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <div className="text-sm text-gray-400">Формат работы</div>
                    <div className="font-bold">{project.location === 'remote' ? 'Удалённо' : project.location === 'hybrid' ? 'Гибрид' : 'В офисе'}</div>
                  </div>
                  <div>
                    <div className="text-sm text-gray-400">Сроки</div>
                    <div className="font-bold">{project.timeline}</div>
                  </div>
                  <div>
                    <div className="text-sm text-gray-400">Компенсация</div>
                    <div className="font-bold text-yellow-400">{project.compensation}</div>
                  </div>
                  <div>
                    <div className="text-sm text-gray-400">Уже подано</div>
                    <div className="font-bold">{project.applicationsCount} заявок</div>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <div className="bg-zinc-800 rounded-xl p-4 mb-4">
<div className="flex items-center space-x-3 mb-4">
  <div className="w-12 h-12 bg-gradient-to-br from-yellow-600 to-yellow-500 rounded-full flex items-center justify-center font-bold">
    {project.postedBy.name.charAt(0)}
  </div>
  <div>
    <div className="font-bold">{project.postedBy.name}</div>
    <div className="text-sm text-gray-400 flex items-center">
      <Star size={12} className="text-yellow-400 fill-yellow-400 mr-1" />
      {project.postedBy.rating.toFixed(1)} • {project.postedBy.totalProjects} проектов
      {project.postedBy.totalProjects > 0 && (
        <span className="ml-2 text-green-400 text-xs">
          ({project.postedBy.completedProjects || 0} завершено)
        </span>
      )}
    </div>
  </div>
</div>

<button 
  onClick={() => handleApply(project.id)}
  disabled={appliedProjects.has(project.id)}
  className={`w-full py-3 rounded-lg font-bold transition mb-3 ${
    appliedProjects.has(project.id)
      ? 'bg-gray-600 text-gray-400 cursor-not-allowed'
      : 'bg-gradient-to-r from-yellow-600 to-yellow-500 hover:from-yellow-500 hover:to-yellow-400 text-black'
  }`}
>
  {appliedProjects.has(project.id) ? '✓ Заявка отправлена' : 'Подать заявку'}
</button>
                <button className="w-full py-3 bg-zinc-900 hover:bg-zinc-700 border border-yellow-600/30 rounded-lg transition">
                  <MessageSquare size={18} className="inline mr-2" />
                  Написать создателю
                </button>
              </div>

              <div className="bg-zinc-800 rounded-xl p-4">
                <h5 className="font-bold mb-3">Быстрые действия</h5>
                <button className="w-full py-2 px-4 bg-zinc-900 hover:bg-zinc-700 rounded-lg text-sm mb-2 transition flex items-center justify-between">
                  <span>Добавить в избранное</span>
                  <Heart size={16} />
                </button>
                <button className="w-full py-2 px-4 bg-zinc-900 hover:bg-zinc-700 rounded-lg text-sm mb-2 transition flex items-center justify-between">
                  <span>Поделиться с командой</span>
                  <Share2 size={16} />
                </button>
                <button className="w-full py-2 px-4 bg-zinc-900 hover:bg-zinc-700 rounded-lg text-sm transition flex items-center justify-between">
                  <span>Предложить кандидата</span>
                  <User size={16} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const filteredProjects = activeTab === 'all' 
    ? projects 
    : projects.filter(project => project.type === activeTab);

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
                  Все проекты и возможности
                </h1>
                <p className="text-sm text-gray-400">
                  {isLoading ? 'Загрузка...' : `Показано ${projects.length} проектов`}
                </p>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-yellow-600" size={20} />
                <input
                  type="text"
                  placeholder="Поиск проектов..."
                  className="w-64 bg-zinc-900 border border-yellow-600/30 rounded-lg py-3 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-yellow-500/50"
                />
              </div>
              <button 
                onClick={handleCreateProject}
                className="px-4 py-2 bg-gradient-to-r from-yellow-600 to-yellow-500 hover:from-yellow-500 hover:to-yellow-400 text-black rounded-lg font-bold transition flex items-center gap-2"
              >
                <Plus size={20} />
                Создать проект
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-6 py-8">
        {/* Hero */}
        <div className="bg-gradient-to-r from-zinc-900 to-zinc-950 border border-yellow-600/20 rounded-2xl p-8 mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-3xl font-bold mb-4">
                <span className="bg-gradient-to-r from-yellow-400 to-yellow-600 bg-clip-text text-transparent">
                  Все проекты для сотрудничества
                </span>
              </h2>
              <p className="text-gray-400 mb-6 max-w-2xl">
                Найдите интересный проект для участия или разместите свой собственный. 
                От разовых задач до долгосрочных партнёрств.
              </p>
              <div className="flex items-center space-x-4">
                <button 
                  onClick={handleCreateProject}
                  className="px-6 py-3 bg-gradient-to-r from-yellow-600 to-yellow-500 hover:from-yellow-500 hover:to-yellow-400 text-black rounded-lg font-bold transition"
                >
                  <Briefcase className="inline mr-2" size={20} />
                  Создать проект
                </button>
                <button className="px-6 py-3 bg-zinc-800 hover:bg-zinc-700 border border-yellow-600/20 rounded-lg transition">
                  <FileText className="inline mr-2" size={20} />
                  Стать исполнителем
                </button>
              </div>
            </div>
            
            <div className="hidden lg:block">
              <div className="relative">
                <div className="w-64 h-64 bg-gradient-to-br from-yellow-600/20 to-yellow-500/10 rounded-full blur-2xl"></div>
                <Target className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-yellow-400" size={120} />
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="mb-8">
          <div className="flex space-x-2 overflow-x-auto pb-2">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-6 py-3 rounded-lg transition whitespace-nowrap ${
                  activeTab === tab.id
                    ? 'bg-gradient-to-r from-yellow-600 to-yellow-500 text-black font-bold'
                    : 'bg-zinc-900 hover:bg-zinc-800'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Grid */}
        {isLoading ? (
          <div className="flex justify-center items-center py-20">
            <Loader2 className="w-12 h-12 text-yellow-400 animate-spin" />
          </div>
        ) : filteredProjects.length === 0 ? (
          <div className="text-center py-20">
            <div className="text-gray-400 mb-4">
              {projects.length === 0 ? 'Проектов пока нет. Будьте первым!' : 'Проекты по выбранной категории не найдены'}
            </div>
            <button 
              onClick={handleCreateProject}
              className="px-6 py-3 bg-gradient-to-r from-yellow-600 to-yellow-500 hover:from-yellow-500 hover:to-yellow-400 text-black rounded-lg font-bold transition"
            >
              Создать проект
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {filteredProjects.map((project) => (
              <div 
                key={project.id} 
                className="bg-zinc-950 border border-yellow-600/20 rounded-xl p-6 hover:border-yellow-500/40 transition cursor-pointer group"
                onClick={() => {
                  setSelectedProject(project);
                  setShowProjectModal(true);
                }}
              >
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-bold mb-2 group-hover:text-yellow-400 transition">{project.title}</h3>
                    <p className="text-gray-400 text-sm line-clamp-2">{project.description}</p>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className={`px-2 py-1 rounded text-xs font-bold ${
                      project.urgency === 'high' ? 'bg-red-600/20 text-red-400' :
                      project.urgency === 'medium' ? 'bg-yellow-600/20 text-yellow-400' :
                      'bg-blue-600/20 text-blue-400'
                    }`}>
                      {project.urgency === 'high' ? 'Срочно' : project.urgency === 'medium' ? 'Средняя' : 'Низкая'}
                    </span>
                  </div>
                </div>

                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center space-x-2">
                      <Users size={16} className="text-gray-400" />
                      <span className="text-sm text-gray-300">
                        {project.teamSize.current}/{project.teamSize.needed}
                      </span>
                    </div>
                    
                    <div className="flex items-center space-x-2">
                      <MapPin size={16} className="text-gray-400" />
                      <span className="text-sm text-gray-300">
                        {project.location === 'remote' ? 'Удалённо' : project.location === 'hybrid' ? 'Гибрид' : 'Офис'}
                      </span>
                    </div>
                    
                    <div className="flex items-center space-x-2">
                      <Clock size={16} className="text-gray-400" />
                      <span className="text-sm text-gray-300">{project.createdAt}</span>
                    </div>
                  </div>
                </div>

                <div className="mb-4">
                  <div className="text-lg font-bold text-yellow-400 mb-2">{project.compensation}</div>
                  <div className="text-sm text-gray-400">{project.applicationsCount} заявок</div>
                </div>

                <div className="pt-4 border-t border-yellow-600/20">
                  <div className="flex flex-wrap gap-2">
                    {project.skills.slice(0, 4).map((skill, idx) => (
                      <span key={idx} className="px-3 py-1 bg-zinc-900 border border-yellow-600/20 rounded-full text-sm">
                        {skill}
                      </span>
                    ))}
                    {project.skills.length > 4 && (
                      <span className="px-3 py-1 bg-zinc-900 border border-yellow-600/20 rounded-full text-sm">
                        +{project.skills.length - 4}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* CTA */}
        <div className="mt-12 bg-gradient-to-r from-zinc-950 via-zinc-900 to-zinc-950 border border-yellow-600/20 rounded-2xl p-12 text-center">
          <div className="max-w-2xl mx-auto">
            <Handshake className="w-16 h-16 mx-auto mb-6 text-yellow-400" />
            <h3 className="text-3xl font-bold mb-4">
              <span className="bg-gradient-to-r from-yellow-400 to-yellow-600 bg-clip-text text-transparent">
                Начни сотрудничество сегодня
              </span>
            </h3>
            <p className="text-gray-400 mb-8">
              Нашли подходящий проект? Подайте заявку или создайте свой собственный проект 
              для поиска команды и реализации идей.
            </p>
            <div className="flex items-center justify-center space-x-4">
              <button 
                onClick={handleCreateProject}
                className="px-8 py-4 bg-gradient-to-r from-yellow-600 to-yellow-500 hover:from-yellow-500 hover:to-yellow-400 text-black rounded-lg font-bold text-lg transition"
              >
                Создать проект
              </button>
              <button className="px-6 py-4 bg-zinc-900 hover:bg-zinc-800 border border-yellow-600/20 hover:border-yellow-500/40 rounded-lg font-medium transition">
                Как подать заявку
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Modal */}
      {showProjectModal && selectedProject && <ProjectModal project={selectedProject} />}
    </div>
  );
};

export default ServicesPage;