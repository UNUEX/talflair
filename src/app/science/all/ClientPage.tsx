//MinimalCatalogPage
'use client';

import React, { useState, useEffect } from 'react';
import { 
  Search, 
  Calendar, 
  Users, 
  TrendingUp, 
  BookOpen, 
  Link as LinkIcon,
  BarChart3,
  Target,
  Flame,
  ChevronRight,
  MapPin,
  ExternalLink,
  Zap,
  Building,
  Microscope,
  Sparkles,
  Rocket,
  Code,
  Beaker,
  Network,
  FileText,
  Trophy,
  Award,
  GraduationCap,
  Briefcase
} from 'lucide-react';
import AIAssistant from "@/components/ai-assistant";
import Sidebar from "@/components/sidebar";

// Типы данных
interface Hackathon {
  id: string;
  title: string;
  description: string;
  date: string;
  location: string;
  participants: number;
  tags: string[];
  status: 'upcoming' | 'ongoing' | 'completed';
}

interface Project {
  id: string;
  name: string;
  description: string;
  category: 'startup' | 'open-source' | 'research';
  teamSize: number;
  progress: number;
  tags: string[];
  github?: string;
}

interface Research {
  id: string;
  title: string;
  field: string;
  institution: string;
  researchers: string[];
  publishedDate: string;
  link: string;
}

interface NetworkingEvent {
  id: string;
  title: string;
  type: 'meetup' | 'coworking' | 'community' | 'workshop';
  date: string;
  location: string;
  attendees: number;
  topic: string;
}

interface UserActivity {
  date: string;
  tasksCompleted: number;
  eventsAttended: number;
  projectsContributed: number;
}

// Типы данных из science.tsx
interface ScienceProject {
  id: string;
  title: string;
  description: string;
  organization: string;
  goals?: string;
  stage?: string;
  vacancies?: string;
  partners?: string;
  contacts: string;
  createdAt: string;
}

interface Laboratory {
  id: string;
  title: string;
  directions: string;
  university: string;
  description: string;
  access?: string;
}

interface ScienceActivity {
  id: string;
  title: string;
  theme: string;
  location: string;
  program: string;
  date: string;
  registrationLink?: string;
}

interface ScienceResearch {
  id: string;
  title: string;
  relevance: string;
  leader: string;
  description: string;
  collaboration?: string;
}

interface Contest {
  id: string;
  title: string;
  direction: string;
  organizer: string;
  description: string;
  deadlines?: string;
  applicationLink?: string;
}

interface Association {
  id: string;
  title: string;
  theme: string;
  organization: string;
  activities: string;
  membership?: string;
}

export default function MinimalCatalogPage() {
  const [activeTab, setActiveTab] = useState<'hackathons' | 'projects' | 'research' | 'network' | 'science-projects' | 'laboratories' | 'science-activities' | 'science-research' | 'contests' | 'associations'>('hackathons');
  const [searchQuery, setSearchQuery] = useState('');
  const [activityData, setActivityData] = useState<UserActivity[]>([]);
  
  // Состояния для данных из science.tsx
  const [scienceProjects, setScienceProjects] = useState<ScienceProject[]>([]);
  const [laboratories, setLaboratories] = useState<Laboratory[]>([]);
  const [scienceActivities, setScienceActivities] = useState<ScienceActivity[]>([]);
  const [scienceResearch, setScienceResearch] = useState<ScienceResearch[]>([]);
  const [contests, setContests] = useState<Contest[]>([]);
  const [associations, setAssociations] = useState<Association[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Пример данных (оставьте как есть)
  const hackathons: Hackathon[] = [
    {
      id: '1',
      title: 'AI Innovation Challenge',
      description: 'Создание AI-решений для устойчивого развития',
      date: '15-17 Марта',
      location: 'Москва / Онлайн',
      participants: 250,
      tags: ['AI', 'Устойчивое развитие', 'Машинное обучение'],
      status: 'upcoming'
    },
    {
      id: '2',
      title: 'BlockChain Hack',
      description: 'Разработка blockchain-решений для бизнеса',
      date: '10-12 Апреля',
      location: 'Санкт-Петербург',
      participants: 180,
      tags: ['Blockchain', 'Web3'],
      status: 'upcoming'
    },
    {
      id: '3',
      title: 'HealthTech Marathon',
      description: 'Медицинские технологии и телемедицина',
      date: '1-3 Марта',
      location: 'Новосибирск',
      participants: 320,
      tags: ['HealthTech', 'Медицина'],
      status: 'completed'
    }
  ];

  const projects: Project[] = [
    {
      id: '1',
      name: 'EcoTracker',
      description: 'Платформа для отслеживания углеродного следа',
      category: 'startup',
      teamSize: 5,
      progress: 85,
      tags: ['Экология', 'AI'],
      github: 'https://github.com/ecotracker'
    },
    {
      id: '2',
      name: 'NeuroVision',
      description: 'Библиотека компьютерного зрения для диагностики',
      category: 'open-source',
      teamSize: 8,
      progress: 65,
      tags: ['CV', 'Open Source'],
      github: 'https://github.com/neurovision'
    },
    {
      id: '3',
      name: 'Quantum Sim',
      description: 'Симулятор квантовых вычислений',
      category: 'research',
      teamSize: 3,
      progress: 45,
      tags: ['Квантовые вычисления'],
      github: 'https://github.com/quantum-sim'
    }
  ];

  const researchList: Research[] = [
    {
      id: '1',
      title: 'Нейросетевые методы анализа космических снимков',
      field: 'AI & Космос',
      institution: 'МГУ',
      researchers: ['Иванов А.С.', 'Петрова М.В.'],
      publishedDate: '2024-01-15',
      link: 'https://research.msu.ru/ai-space'
    },
    {
      id: '2',
      title: 'Квантовые алгоритмы для оптимизации',
      field: 'Квантовые вычисления',
      institution: 'ИТМО',
      researchers: ['Сидоров П.К.', 'Козлова Е.Д.'],
      publishedDate: '2024-02-20',
      link: 'https://research.itmo.ru/quantum'
    }
  ];

  const networkingEvents: NetworkingEvent[] = [
    {
      id: '1',
      title: 'AI Meetup Moscow',
      type: 'meetup',
      date: '20 Марта',
      location: 'Коворкинг "Точка Кипения"',
      attendees: 120,
      topic: 'Generative AI в бизнесе'
    },
    {
      id: '2',
      title: 'Tech Coworking Day',
      type: 'coworking',
      date: 'Каждую пятницу',
      location: 'Digital Hub',
      attendees: 50,
      topic: 'Совместная работа над проектами'
    },
    {
      id: '3',
      title: 'Startup Founders Circle',
      type: 'community',
      date: '25 Марта',
      location: 'Онлайн',
      attendees: 75,
      topic: 'Нетворкинг основателей'
    }
  ];

  // Загрузка данных из science.tsx
  useEffect(() => {
    const fetchScienceData = async () => {
      setLoading(true);
      setError(null);
      try {
        const categories = ['projects', 'laboratories', 'events', 'research', 'contests', 'associations'];
        
        for (const category of categories) {
          try {
            const response = await fetch(`http://localhost:5000/api/science/${category}`);
            if (response.ok) {
              const data = await response.json();
              
              switch (category) {
                case 'projects':
                  setScienceProjects(data);
                  break;
                case 'laboratories':
                  setLaboratories(data);
                  break;
                case 'activities': // Изменено
                  setScienceActivities(data);
                  break;
                case 'research':
                  setScienceResearch(data);
                  break;
                case 'contests':
                  setContests(data);
                  break;
                case 'associations':
                  setAssociations(data);
                  break;
              }
            }
          } catch (error) {
            console.error(`Error fetching ${category}:`, error);
          }
        }
      } catch (error: any) {
        console.error('Error fetching science data:', error);
        setError(`Ошибка при загрузке данных: ${error.message}`);
      } finally {
        setLoading(false);
      }
    };

    fetchScienceData();
  }, []);

  // Генерация детерминированных данных активности
  useEffect(() => {
    const generateActivityData = () => {
      const data: UserActivity[] = [];
      const today = new Date();
      
      const deterministicHeights = [65, 80, 45, 70, 55, 90, 40, 75, 60, 85, 50, 95, 35, 68, 42, 78, 52, 88, 38, 72, 58, 82, 48, 92, 33, 62, 47, 77, 53, 87];
      
      for (let i = 30; i >= 0; i--) {
        const date = new Date(today);
        date.setDate(date.getDate() - i);
        
        data.push({
          date: date.toLocaleDateString('ru-RU', { month: 'short', day: 'numeric' }),
          tasksCompleted: deterministicHeights[i % deterministicHeights.length] % 10,
          eventsAttended: i % 3,
          projectsContributed: i % 2
        });
      }
      
      setActivityData(data);
    };
    
    generateActivityData();
  }, []);

  // Фильтрация данных
  const filteredHackathons = hackathons.filter(h => 
    h.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    h.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredProjects = projects.filter(p =>
    p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredResearch = researchList.filter(r =>
    r.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    r.field.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredEvents = networkingEvents.filter(e =>
    e.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    e.topic.toLowerCase().includes(searchQuery.toLowerCase())
  );

// Фильтрация научных данных
const filteredScienceProjects = scienceProjects.filter(p =>
  p?.title?.toLowerCase().includes(searchQuery.toLowerCase()) ||
  p?.description?.toLowerCase().includes(searchQuery.toLowerCase())
);

const filteredLaboratories = laboratories.filter(l =>
  l?.title?.toLowerCase().includes(searchQuery.toLowerCase()) ||
  l?.description?.toLowerCase().includes(searchQuery.toLowerCase())
);

const filteredScienceActivities = scienceActivities.filter(a => 
  a?.title?.toLowerCase().includes(searchQuery.toLowerCase()) ||
  a?.program?.toLowerCase().includes(searchQuery.toLowerCase())
);

const filteredScienceResearch = scienceResearch.filter(r =>
  r?.title?.toLowerCase().includes(searchQuery.toLowerCase()) ||
  r?.description?.toLowerCase().includes(searchQuery.toLowerCase())
);

const filteredContests = contests.filter(c =>
  c?.title?.toLowerCase().includes(searchQuery.toLowerCase()) ||
  c?.description?.toLowerCase().includes(searchQuery.toLowerCase())
);

const filteredAssociations = associations.filter(a =>
  a?.title?.toLowerCase().includes(searchQuery.toLowerCase()) ||
  a?.activities?.toLowerCase().includes(searchQuery.toLowerCase())
);

// Компоненты для отображения данных в минималистичном стиле
const renderScienceProject = (project: ScienceProject, index: number) => (
  <div key={project.id || `project-${index}`} className="border border-gray-200 rounded-lg p-6 hover:border-gray-300 transition-colors">
    <div className="flex items-center gap-3 mb-3">
      <div className="w-2 h-2 rounded-full bg-green-500" />
      <h3 className="text-lg font-medium text-gray-900">{project.title || 'Без названия'}</h3>
    </div>
    <p className="text-gray-600 text-sm mb-4">{project.description || 'Описание отсутствует'}</p>
    
    <div className="flex flex-wrap gap-3 text-xs text-gray-500 mb-4">
      <span className="flex items-center gap-1">
        <Building className="w-3 h-3" />
        {project.organization || 'Не указана'}
      </span>
      {project.stage && (
        <span className="px-2 py-1 bg-gray-100 text-gray-600 rounded">
          {project.stage}
        </span>
      )}
    </div>
    
    <div className="flex flex-wrap gap-2">
      <span className="px-3 py-1 bg-blue-50 text-blue-600 rounded-full text-xs">
        Научный проект
      </span>
      {project.vacancies && (
        <span className="px-3 py-1 bg-green-50 text-green-600 rounded-full text-xs">
          {project.vacancies}
        </span>
      )}
    </div>
  </div>
);

  const renderLaboratory = (lab: Laboratory, index: number) => (
    <div key={lab.id || `lab-${index}`} className="border border-gray-200 rounded-lg p-6 hover:border-gray-300 transition-colors">
      <div className="flex items-start gap-4 mb-4">
        <div className="p-3 bg-blue-50 text-blue-600 rounded-lg">
          <Beaker className="w-5 h-5" />
        </div>
        
        <div className="flex-1">
          <h3 className="text-lg font-medium text-gray-900 mb-2">{lab.title}</h3>
          <p className="text-gray-600 text-sm mb-4">{lab.description}</p>
          
          <div className="space-y-2 text-sm text-gray-500">
            <div className="flex items-center gap-2">
              <Building className="w-4 h-4" />
              {lab.university}
            </div>
            <div className="flex items-center gap-2">
              <Target className="w-4 h-4" />
              {lab.directions}
            </div>
          </div>
        </div>
      </div>
      
      <div className="flex justify-between items-center pt-4 border-t border-gray-100">
        <div className="text-sm text-gray-500">
          {lab.access || 'Открыта для сотрудничества'}
        </div>
        <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 transition-colors text-sm">
          Подробнее
        </button>
      </div>
    </div>
  );

  const renderScienceActivity = (event: ScienceActivity, index: number) => (
    <div key={event.id || `event-${index}`} className="border border-gray-200 rounded-lg p-6 hover:border-gray-300 transition-colors">
      <div className="flex items-start gap-4 mb-4">
        <div className="p-3 bg-purple-50 text-purple-600 rounded-lg">
          <Calendar className="w-5 h-5" />
        </div>
        
        <div className="flex-1">
          <h3 className="text-lg font-medium text-gray-900 mb-2">{event.title}</h3>
          <p className="text-gray-600 text-sm mb-4">{event.program}</p>
          
          <div className="space-y-2 text-sm text-gray-500">
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4" />
              {event.date}
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4" />
              {event.location}
            </div>
          </div>
        </div>
      </div>
      
      <div className="flex justify-between items-center pt-4 border-t border-gray-100">
        <span className="text-sm text-gray-500">{event.theme}</span>
        <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 transition-colors text-sm">
          Зарегистрироваться
        </button>
      </div>
    </div>
  );

  const renderScienceResearch = (research: ScienceResearch, index: number) => (
    <div key={research.id || `research-${index}`} className="border border-gray-200 rounded-lg p-6 hover:border-gray-300 transition-colors">
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-4">
        <div className="flex-1">
          <h3 className="text-lg font-medium text-gray-900 mb-2">{research.title}</h3>
          <p className="text-gray-600 text-sm mb-4">{research.description}</p>
          
          <div className="flex flex-wrap gap-3 text-xs text-gray-500 mb-4">
            <span className="flex items-center gap-1">
              <Users className="w-3 h-3" />
              Руководитель: {research.leader}
            </span>
            <span className="px-2 py-1 bg-blue-50 text-blue-600 rounded text-xs">
              {research.relevance}
            </span>
          </div>
        </div>
      </div>
      
      <div className="flex justify-between items-center">
        <div className="text-sm text-gray-500">
          {research.collaboration || 'Открыто для сотрудничества'}
        </div>
        <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 transition-colors text-sm">
          Подробнее
        </button>
      </div>
    </div>
  );

  const renderContest = (contest: Contest, index: number) => (
    <div key={contest.id || `contest-${index}`} className="border border-gray-200 rounded-lg p-6 hover:border-gray-300 transition-colors">
      <div className="flex items-start gap-4 mb-4">
        <div className="p-3 bg-yellow-50 text-yellow-600 rounded-lg">
          <Award className="w-5 h-5" />
        </div>
        
        <div className="flex-1">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-lg font-medium text-gray-900">{contest.title}</h3>
            <span className="text-xs px-2 py-1 bg-gray-100 text-gray-600 rounded">
              {contest.direction}
            </span>
          </div>
          <p className="text-gray-600 text-sm mb-4">{contest.description}</p>
          
          <div className="flex items-center gap-3 text-sm text-gray-500 mb-4">
            <span className="flex items-center gap-1">
              <Building className="w-4 h-4" />
              {contest.organizer}
            </span>
            {contest.deadlines && (
              <span className="px-2 py-1 bg-red-50 text-red-600 rounded text-xs">
                {contest.deadlines}
              </span>
            )}
          </div>
        </div>
      </div>
      
      <div className="flex justify-between items-center pt-4 border-t border-gray-100">
        <div className="text-sm text-gray-500">
          Научный конкурс
        </div>
        <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 transition-colors text-sm">
          Подать заявку
        </button>
      </div>
    </div>
  );

  const renderAssociation = (association: Association, index: number) => (
    <div key={association.id || `association-${index}`} className="border border-gray-200 rounded-lg p-6 hover:border-gray-300 transition-colors">
      <div className="flex items-start gap-4 mb-4">
        <div className="p-3 bg-green-50 text-green-600 rounded-lg">
          <Users className="w-5 h-5" />
        </div>
        
        <div className="flex-1">
          <h3 className="text-lg font-medium text-gray-900 mb-2">{association.title}</h3>
          <p className="text-gray-600 text-sm mb-4">{association.activities}</p>
          
          <div className="space-y-2 text-sm text-gray-500">
            <div className="flex items-center gap-2">
              <Building className="w-4 h-4" />
              {association.organization}
            </div>
            <div className="flex items-center gap-2">
              <FileText className="w-4 h-4" />
              {association.theme}
            </div>
          </div>
        </div>
      </div>
      
      <div className="flex justify-between items-center pt-4 border-t border-gray-100">
        <div className="text-sm text-gray-500">
          {association.membership || 'Открытое членство'}
        </div>
        <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 transition-colors text-sm">
          Присоединиться
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-white">
       <Sidebar />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Заголовок */}
        <header className="py-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
            <div>
              <h1 className="text-2xl font-light text-gray-900 flex items-center gap-3">
                <Zap className="w-6 h-6 text-gray-400" />
                Каталог инноваций
              </h1>
              <p className="text-gray-500 mt-2 text-sm">
                Хакатоны, проекты, исследования, сообщества и научные инициативы
              </p>
            </div>
            
            <div className="flex items-center gap-2">
              <div className="text-xs px-3 py-1 bg-gray-100 text-gray-600 rounded-full">
                <span className="flex items-center gap-1">
                  <Flame className="w-3 h-3" />
                  14 дней активность
                </span>
              </div>
            </div>
          </div>

          {/* Поиск */}
          <div className="relative mb-8">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Поиск по всем категориям..."
              className="w-full pl-10 pr-4 py-3 border-b border-gray-200 focus:border-gray-900 focus:outline-none bg-transparent"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </header>

        <div className="flex flex-col lg:flex-row gap-8 pb-16">
          {/* Основной контент */}
          <div className="lg:w-2/3">
            {/* Навигация */}
            <div className="flex overflow-x-auto border-b border-gray-200 mb-8">
              <button
                className={`px-4 py-3 border-b-2 text-sm font-medium transition-all flex items-center gap-2 whitespace-nowrap ${activeTab === 'hackathons' ? 'border-gray-900 text-gray-900' : 'border-transparent text-gray-500 hover:text-gray-700'}`}
                onClick={() => setActiveTab('hackathons')}
              >
                <Rocket className="w-4 h-4" />
                Хакатоны
              </button>
              <button
                className={`px-4 py-3 border-b-2 text-sm font-medium transition-all flex items-center gap-2 whitespace-nowrap ${activeTab === 'projects' ? 'border-gray-900 text-gray-900' : 'border-transparent text-gray-500 hover:text-gray-700'}`}
                onClick={() => setActiveTab('projects')}
              >
                <Code className="w-4 h-4" />
                Проекты
              </button>
              <button
                className={`px-4 py-3 border-b-2 text-sm font-medium transition-all flex items-center gap-2 whitespace-nowrap ${activeTab === 'research' ? 'border-gray-900 text-gray-900' : 'border-transparent text-gray-500 hover:text-gray-700'}`}
                onClick={() => setActiveTab('research')}
              >
                <Beaker className="w-4 h-4" />
                Исследования
              </button>
              <button
                className={`px-4 py-3 border-b-2 text-sm font-medium transition-all flex items-center gap-2 whitespace-nowrap ${activeTab === 'network' ? 'border-gray-900 text-gray-900' : 'border-transparent text-gray-500 hover:text-gray-700'}`}
                onClick={() => setActiveTab('network')}
              >
                <Network className="w-4 h-4" />
                Сеть
              </button>
              <button
                className={`px-4 py-3 border-b-2 text-sm font-medium transition-all flex items-center gap-2 whitespace-nowrap ${activeTab === 'science-projects' ? 'border-gray-900 text-gray-900' : 'border-transparent text-gray-500 hover:text-gray-700'}`}
                onClick={() => setActiveTab('science-projects')}
              >
                <FileText className="w-4 h-4" />
                Научные проекты
              </button>
              <button
                className={`px-4 py-3 border-b-2 text-sm font-medium transition-all flex items-center gap-2 whitespace-nowrap ${activeTab === 'laboratories' ? 'border-gray-900 text-gray-900' : 'border-transparent text-gray-500 hover:text-gray-700'}`}
                onClick={() => setActiveTab('laboratories')}
              >
                <Beaker className="w-4 h-4" />
                Лаборатории
              </button>
              <button
                className={`px-4 py-3 border-b-2 text-sm font-medium transition-all flex items-center gap-2 whitespace-nowrap ${activeTab === 'science-activities' ? 'border-gray-900 text-gray-900' : 'border-transparent text-gray-500 hover:text-gray-700'}`}
                onClick={() => setActiveTab('science-activities')}
              >
                <Calendar className="w-4 h-4" />
                Научные события
              </button>
              <button
                className={`px-4 py-3 border-b-2 text-sm font-medium transition-all flex items-center gap-2 whitespace-nowrap ${activeTab === 'science-research' ? 'border-gray-900 text-gray-900' : 'border-transparent text-gray-500 hover:text-gray-700'}`}
                onClick={() => setActiveTab('science-research')}
              >
                <Microscope className="w-4 h-4" />
                Исследования
              </button>
              <button
                className={`px-4 py-3 border-b-2 text-sm font-medium transition-all flex items-center gap-2 whitespace-nowrap ${activeTab === 'contests' ? 'border-gray-900 text-gray-900' : 'border-transparent text-gray-500 hover:text-gray-700'}`}
                onClick={() => setActiveTab('contests')}
              >
                <Award className="w-4 h-4" />
                Конкурсы
              </button>
              <button
                className={`px-4 py-3 border-b-2 text-sm font-medium transition-all flex items-center gap-2 whitespace-nowrap ${activeTab === 'associations' ? 'border-gray-900 text-gray-900' : 'border-transparent text-gray-500 hover:text-gray-700'}`}
                onClick={() => setActiveTab('associations')}
              >
                <Users className="w-4 h-4" />
                Объединения
              </button>
            </div>

            {/* Контент */}
            <div className="space-y-6">
              {/* Хакатоны */}
              {activeTab === 'hackathons' && (
                <div className="grid gap-6">
                  {filteredHackathons.map((hackathon) => (
                    <div key={hackathon.id} className="border border-gray-200 rounded-lg p-6 hover:border-gray-300 transition-colors">
                      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-4">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-3">
                            <div className={`w-2 h-2 rounded-full ${
                              hackathon.status === 'upcoming' ? 'bg-green-500' :
                              hackathon.status === 'ongoing' ? 'bg-blue-500' :
                              'bg-gray-400'
                            }`} />
                            <h3 className="text-lg font-medium text-gray-900">{hackathon.title}</h3>
                          </div>
                          <p className="text-gray-600 text-sm mb-4">{hackathon.description}</p>
                          
                          <div className="flex flex-wrap gap-3 text-xs text-gray-500 mb-4">
                            <span className="flex items-center gap-1">
                              <Calendar className="w-3 h-3" />
                              {hackathon.date}
                            </span>
                            <span className="flex items-center gap-1">
                              <MapPin className="w-3 h-3" />
                              {hackathon.location}
                            </span>
                            <span className="flex items-center gap-1">
                              <Users className="w-3 h-3" />
                              {hackathon.participants}
                            </span>
                          </div>
                        </div>
                        
                        <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 transition-colors text-sm whitespace-nowrap">
                          Подробнее
                        </button>
                      </div>
                      
                      <div className="flex flex-wrap gap-2">
                        {hackathon.tags.map((tag, index) => (
                          <span key={index} className="px-3 py-1 bg-gray-100 text-gray-600 rounded-full text-xs">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Проекты */}
              {activeTab === 'projects' && (
                <div className="grid md:grid-cols-2 gap-6">
                  {filteredProjects.map((project) => (
                    <div key={project.id} className="border border-gray-200 rounded-lg p-6 hover:border-gray-300 transition-colors">
                      <div className="mb-4">
                        <div className="flex items-center justify-between mb-3">
                          <h3 className="text-lg font-medium text-gray-900">{project.name}</h3>
                          <span className="text-xs px-2 py-1 bg-gray-100 text-gray-600 rounded">
                            {project.teamSize} чел.
                          </span>
                        </div>
                        <p className="text-gray-600 text-sm mb-4">{project.description}</p>
                        
                        <div className="mb-4">
                          <div className="h-1 bg-gray-100 rounded-full overflow-hidden">
                            <div 
                              className="h-full bg-gray-900 rounded-full"
                              style={{ width: `${project.progress}%` }}
                            />
                          </div>
                          <div className="text-xs text-gray-500 mt-1">{project.progress}% завершено</div>
                        </div>
                      </div>
                      
                      <div className="flex flex-wrap gap-2 mb-4">
                        {project.tags.map((tag, index) => (
                          <span key={index} className="px-2 py-1 bg-gray-100 text-gray-600 rounded text-xs">
                            {tag}
                          </span>
                        ))}
                      </div>
                      
                      <div className="flex justify-between items-center">
                        <span className="text-xs text-gray-500">
                          {project.category === 'startup' ? 'Стартап' :
                           project.category === 'open-source' ? 'Open Source' : 'Исследование'}
                        </span>
                        {project.github && (
                          <a href={project.github} className="text-gray-400 hover:text-gray-600">
                            <ExternalLink className="w-4 h-4" />
                          </a>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Исследования */}
              {activeTab === 'research' && (
                <div className="space-y-6">
                  {filteredResearch.map((research) => (
                    <div key={research.id} className="border border-gray-200 rounded-lg p-6 hover:border-gray-300 transition-colors">
                      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-4">
                        <div className="flex-1">
                          <h3 className="text-lg font-medium text-gray-900 mb-2">{research.title}</h3>
                          <div className="flex items-center gap-3 text-sm text-gray-600 mb-3">
                            <span className="flex items-center gap-1">
                              <Building className="w-4 h-4" />
                              {research.institution}
                            </span>
                            <span className="px-2 py-1 bg-blue-50 text-blue-600 rounded text-xs">
                              {research.field}
                            </span>
                          </div>
                          <p className="text-gray-600 text-sm">
                            {research.researchers.join(', ')}
                          </p>
                        </div>
                        
                        <a 
                          href={research.link}
                          className="px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 transition-colors text-sm whitespace-nowrap flex items-center gap-2"
                        >
                          Исследование
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      </div>
                      
                      <div className="text-xs text-gray-500">
                        Опубликовано: {new Date(research.publishedDate).toLocaleDateString('ru-RU')}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Сеть */}
              {activeTab === 'network' && (
                <div className="grid md:grid-cols-2 gap-6">
                  {filteredEvents.map((event) => (
                    <div key={event.id} className="border border-gray-200 rounded-lg p-6 hover:border-gray-300 transition-colors">
                      <div className="flex items-start gap-4 mb-4">
                        <div className={`p-2 rounded-lg ${
                          event.type === 'meetup' ? 'bg-orange-50' :
                          event.type === 'coworking' ? 'bg-blue-50' :
                          event.type === 'community' ? 'bg-purple-50' :
                          'bg-green-50'
                        }`}>
                          {event.type === 'meetup' ? <Users className="w-5 h-5" /> :
                           event.type === 'coworking' ? <Building className="w-5 h-5" /> :
                           <Network className="w-5 h-5" />}
                        </div>
                        
                        <div className="flex-1">
                          <h3 className="text-lg font-medium text-gray-900 mb-2">{event.title}</h3>
                          <p className="text-gray-600 text-sm mb-4">{event.topic}</p>
                          
                          <div className="space-y-2 text-sm text-gray-500">
                            <div className="flex items-center gap-2">
                              <Calendar className="w-4 h-4" />
                              {event.date}
                            </div>
                            <div className="flex items-center gap-2">
                              <MapPin className="w-4 h-4" />
                              {event.location}
                            </div>
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex justify-between items-center pt-4 border-t border-gray-100">
                        <div className="flex items-center gap-2 text-sm text-gray-500">
                          <Users className="w-4 h-4" />
                          {event.attendees} участников
                        </div>
                        <button className="px-4 py-2 bg-gray-900 text-white rounded-md hover:bg-gray-800 transition-colors text-sm">
                          Присоединиться
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Научные проекты */}
{activeTab === 'science-projects' && (
  <div className="space-y-6">
    {loading ? (
      <div className="text-center py-12">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900 mx-auto"></div>
        <p className="mt-4 text-gray-500 text-sm">Загрузка научных проектов...</p>
      </div>
    ) : error ? (
      <div className="text-center py-12 text-red-500 text-sm">{error}</div>
    ) : filteredScienceProjects.length > 0 ? (
      filteredScienceProjects.map((project, index) => renderScienceProject(project, index))
    ) : (
      <div className="text-center py-12 text-gray-500 text-sm">
        {searchQuery ? 'Ничего не найдено по вашему запросу' : 'Нет доступных научных проектов'}
      </div>
    )}
  </div>
)}

{/* Лаборатории */}
{activeTab === 'laboratories' && (
  <div className="grid md:grid-cols-2 gap-6">
    {loading ? (
      <div className="text-center py-12 col-span-2">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900 mx-auto"></div>
        <p className="mt-4 text-gray-500 text-sm">Загрузка лабораторий...</p>
      </div>
    ) : error ? (
      <div className="text-center py-12 col-span-2 text-red-500 text-sm">{error}</div>
    ) : filteredLaboratories.length > 0 ? (
      filteredLaboratories.map((lab, index) => renderLaboratory(lab, index))
    ) : (
      <div className="text-center py-12 col-span-2 text-gray-500 text-sm">
        {searchQuery ? 'Ничего не найдено по вашему запросу' : 'Нет доступных лабораторий'}
      </div>
    )}
  </div>
)}

{/* Научные события */}
{activeTab === 'science-activities' && ( // Изменено
  <div className="grid gap-6">
    {loading ? (
      <div className="text-center py-12">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900 mx-auto"></div>
        <p className="mt-4 text-gray-500 text-sm">Загрузка активностей...</p> {/* Изменено */}
      </div>
    ) : error ? (
      <div className="text-center py-12 text-red-500 text-sm">{error}</div>
    ) : filteredScienceActivities.length > 0 ? ( // Изменено
      filteredScienceActivities.map((activity, index) => renderScienceActivity(activity, index)) // Изменено
    ) : (
      <div className="text-center py-12 text-gray-500 text-sm">
        {searchQuery ? 'Ничего не найдено по вашему запросу' : 'Нет доступных активностей'} {/* Изменено */}
      </div>
    )}
  </div>
)}

{/* Научные исследования */}
{activeTab === 'science-research' && (
  <div className="space-y-6">
    {loading ? (
      <div className="text-center py-12">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900 mx-auto"></div>
        <p className="mt-4 text-gray-500 text-sm">Загрузка исследований...</p>
      </div>
    ) : error ? (
      <div className="text-center py-12 text-red-500 text-sm">{error}</div>
    ) : filteredScienceResearch.length > 0 ? (
      filteredScienceResearch.map((research, index) => renderScienceResearch(research, index))
    ) : (
      <div className="text-center py-12 text-gray-500 text-sm">
        {searchQuery ? 'Ничего не найдено по вашему запросу' : 'Нет доступных исследований'}
      </div>
    )}
  </div>
)}

{/* Конкурсы */}
{activeTab === 'contests' && (
  <div className="grid md:grid-cols-2 gap-6">
    {loading ? (
      <div className="text-center py-12 col-span-2">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900 mx-auto"></div>
        <p className="mt-4 text-gray-500 text-sm">Загрузка конкурсов...</p>
      </div>
    ) : error ? (
      <div className="text-center py-12 col-span-2 text-red-500 text-sm">{error}</div>
    ) : filteredContests.length > 0 ? (
      filteredContests.map((contest, index) => renderContest(contest, index))
    ) : (
      <div className="text-center py-12 col-span-2 text-gray-500 text-sm">
        {searchQuery ? 'Ничего не найдено по вашему запросу' : 'Нет доступных конкурсов'}
      </div>
    )}
  </div>
)}

{/* Научные объединения */}
{activeTab === 'associations' && (
  <div className="grid md:grid-cols-2 gap-6">
    {loading ? (
      <div className="text-center py-12 col-span-2">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900 mx-auto"></div>
        <p className="mt-4 text-gray-500 text-sm">Загрузка объединений...</p>
      </div>
    ) : error ? (
      <div className="text-center py-12 col-span-2 text-red-500 text-sm">{error}</div>
    ) : filteredAssociations.length > 0 ? (
      filteredAssociations.map((association, index) => renderAssociation(association, index))
    ) : (
      <div className="text-center py-12 col-span-2 text-gray-500 text-sm">
        {searchQuery ? 'Ничего не найдено по вашему запросу' : 'Нет доступных объединений'}
      </div>
    )}
  </div>
)}
 </div>
 </div>
          {/* Боковая панель - Аналитика */}
          <div className="lg:w-1/3">
            <div className="sticky top-8 space-y-8">
              {/* Статистика активности */}
              <div className="border border-gray-200 rounded-lg p-6">
                <h3 className="text-sm font-medium text-gray-900 mb-6 flex items-center gap-2">
                  <TrendingUp className="w-4 h-4" />
                  Активность
                </h3>
                
                <div className="space-y-6">
                  <div>
                    <div className="flex justify-between text-sm text-gray-600 mb-2">
                      <span>Текущая активность</span>
                      <span className="font-medium">84%</span>
                    </div>
                    <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                      <div className="h-full bg-gray-900 rounded-full w-5/6" />
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-3 gap-4">
                    <div className="text-center">
                      <div className="text-lg font-medium text-gray-900">{scienceProjects.length + projects.length}</div>
                      <div className="text-xs text-gray-500">Проектов</div>
                    </div>
                    <div className="text-center">
                      <div className="text-lg font-medium text-gray-900">{scienceActivities.length + networkingEvents.length}</div>
                      <div className="text-xs text-gray-500">Событий</div>
                    </div>
                    <div className="text-center">
                      <div className="text-lg font-medium text-gray-900">{laboratories.length}</div>
                      <div className="text-xs text-gray-500">Лабораторий</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* График прогресса */}
              <div className="border border-gray-200 rounded-lg p-6">
                <h3 className="text-sm font-medium text-gray-900 mb-6 flex items-center gap-2">
                  <BarChart3 className="w-4 h-4" />
                  Прогресс за месяц
                </h3>
                
                <div className="h-32 flex items-end gap-1">
                  {activityData.length > 0 ? activityData.slice(-30).map((day, i) => (
                    <div key={i} className="flex-1">
                      <div 
                        className="w-full bg-gray-200 rounded-t-sm transition-all hover:bg-gray-900"
                        style={{ 
                          height: `${(day.tasksCompleted * 7 + 20)}%`,
                          opacity: 0.7 - (i / 30) * 0.4
                        }}
                      />
                    </div>
                  )) : (
                    <div className="w-full text-center text-gray-400 text-sm py-8">
                      Загрузка данных...
                    </div>
                  )}
                </div>
                
                <div className="mt-4 pt-4 border-t border-gray-100">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Темп роста</span>
                    <span className="text-gray-900 font-medium">+12%</span>
                  </div>
                </div>
              </div>

              {/* Быстрые действия */}
              <div className="border border-gray-200 rounded-lg p-6">
                <h3 className="text-sm font-medium text-gray-900 mb-6 flex items-center gap-2">
                  <Sparkles className="w-4 h-4" />
                  Быстрые действия
                </h3>
                
                <div className="space-y-3">
                  <button className="w-full px-4 py-3 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 transition-colors text-sm flex items-center gap-3">
                    <Calendar className="w-4 h-4" />
                    Добавить событие
                  </button>
                  
                  <button className="w-full px-4 py-3 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 transition-colors text-sm flex items-center gap-3">
                    <Code className="w-4 h-4" />
                    Создать проект
                  </button>
                  
                  <button className="w-full px-4 py-3 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 transition-colors text-sm flex items-center gap-3">
                    <Users className="w-4 h-4" />
                    Найти команду
                  </button>
                </div>
              </div>

              {/* Категории */}
              <div className="border border-gray-200 rounded-lg p-6">
                <h3 className="text-sm font-medium text-gray-900 mb-6">
                  Категории
                </h3>
                
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">Хакатоны</span>
                    <span className="text-gray-900">{hackathons.length}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">Научные проекты</span>
                    <span className="text-gray-900">{scienceProjects.length}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">Лаборатории</span>
                    <span className="text-gray-900">{laboratories.length}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">Исследования</span>
                    <span className="text-gray-900">{scienceResearch.length + researchList.length}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">Конкурсы</span>
                    <span className="text-gray-900">{contests.length}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">Объединения</span>
                    <span className="text-gray-900">{associations.length}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Футер-статистика */}
        <div className="border-t border-gray-200 py-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div>
              <div className="text-lg font-medium text-gray-900">{hackathons.length + scienceProjects.length + projects.length}</div>
              <div className="text-sm text-gray-500">Проектов всего</div>
            </div>
            <div>
              <div className="text-lg font-medium text-gray-900">{laboratories.length}</div>
              <div className="text-sm text-gray-500">Лабораторий</div>
            </div>
            <div>
              <div className="text-lg font-medium text-gray-900">{researchList.length + scienceResearch.length}</div>
              <div className="text-sm text-gray-500">Исследований</div>
            </div>
            <div>
              <div className="text-lg font-medium text-gray-900">{networkingEvents.length + scienceActivities.length}</div>
              <div className="text-sm text-gray-500">Событий</div>
            </div>
          </div>
        </div>
      </div>
       <AIAssistant />
    </div>
  );
}