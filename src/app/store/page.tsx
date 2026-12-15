"use client";
import React, { useState, useEffect, useRef } from 'react';
import { 
  Search, Bell, Heart, Star, TrendingUp, Briefcase, Users, 
  Target, Filter, Clock, MapPin, Calendar, DollarSign, Award, 
  Zap, Shield, Eye, Play, Users2, Handshake, Rocket, FileText, 
  Building, Coins, BarChart, CheckCircle, ArrowRight, Globe, 
  ShieldCheck, Clock4, User, Plus, MessageSquare, Lightbulb, 
  Wrench, GitBranch, Sparkles, ThumbsUp, Share2, X, ChevronDown, 
  Menu, Building2, GraduationCap, Microscope, Scale, UsersRound, 
  Trophy, Lock, CalendarCheck, Crown, Wallet, Settings
} from 'lucide-react';
import { useRouter } from 'next/navigation'; 
import AIAssistant from "@/components/ai-assistant";
import Sidebar from "@/components/sidebar";
import { HeroSection, WelcomeHeroSection } from './components/hero-section';
import {
  TeamMemberNeeds,
  ProjectOpportunity,
  CollaborationHub,
  Team,
  Event,
  UserProfile,
  projectOpportunities,
  collaborationHubs,
  teams,
  events
} from './types';
import { useLayoutEffect } from 'react';
import {
  FeatureBlocks,
} from './components/feature-blocks';
import { Feat } from './components/fea';

const CollaborationCenter = () => {
  const router = useRouter();
  const [activeFilter, setActiveFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProject, setSelectedProject] = useState<ProjectOpportunity | null>(null);
  const [showProjectModal, setShowProjectModal] = useState(false);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [userRole, setUserRole] = useState<'seeker' | 'provider'>('seeker');
  const [scrolled, setScrolled] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const mainContentRef = useRef<HTMLDivElement>(null);

useLayoutEffect(() => {
  const handleScroll = () => {
    setScrolled(window.scrollY > 50);
  };
  
  window.addEventListener('scroll', handleScroll);
  return () => window.removeEventListener('scroll', handleScroll);
}, []);

  useEffect(() => {
    setIsVisible(true);
    
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-fadeInUp');
          }
        });
      },
      { threshold: 0.1 }
    );

    const elements = document.querySelectorAll('.animate-on-scroll');
    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const filters = [
    { id: 'all', label: 'Все возможности', icon: Target },
    { id: 'urgent', label: 'Срочные задачи', icon: Zap },
    { id: 'startup', label: 'Стартапы', icon: Rocket },
    { id: 'remote', label: 'Удалённо', icon: Globe },
    { id: 'paid', label: 'Оплачиваемые', icon: Coins },
    { id: 'collab', label: 'Коллаборации', icon: Users },
    { id: 'events', label: 'Мероприятия', icon: Calendar }
  ];

  const quickActions = [
    { icon: Users, label: 'Найти команду', action: () => router.push('/store/team') },
    { icon: Briefcase, label: 'Предложить услуги', action: () => router.push('/store/services') },
    { icon: Handshake, label: 'События', action: () => router.push('/store/events')  }
  ];

  const ProjectModal = ({ project }: { project: ProjectOpportunity }) => (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fadeIn">
      <div className="bg-zinc-900 border border-yellow-600/30 rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto animate-scaleUp">
        <div className="p-6 border-b border-yellow-600/20">
          <div className="flex items-center justify-between">
            <h3 className="text-2xl font-bold text-yellow-400">{project.title}</h3>
            <button 
              onClick={() => setShowProjectModal(false)} 
              className="p-2 hover:bg-zinc-800 rounded-lg transition hover:rotate-90 duration-300"
            >
              <X size={24} />
            </button>
          </div>
          <div className="flex items-center space-x-4 mt-2">
            <span className="px-3 py-1 bg-zinc-800 rounded-full text-sm hover:scale-105 transition-transform">{project.type}</span>
            <span className="px-3 py-1 bg-yellow-600/20 text-yellow-400 rounded-full text-sm hover:scale-105 transition-transform">{project.status}</span>
            <span className="px-3 py-1 bg-blue-600/20 text-blue-400 rounded-full text-sm flex items-center hover:scale-105 transition-transform">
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
                    <span 
                      key={idx} 
                      className="px-3 py-1 bg-zinc-800 border border-yellow-600/20 rounded-full text-sm hover:border-yellow-400 hover:scale-105 transition-all duration-200"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div className="bg-zinc-800 rounded-lg p-4 mb-6 hover:border hover:border-yellow-600/30 transition-all duration-300">
                <h5 className="font-bold mb-3">Компенсация и условия</h5>
                <div className="grid grid-cols-2 gap-4">
                  <div className="hover:scale-105 transition-transform">
                    <div className="text-sm text-gray-400">Формат работы</div>
                    <div className="font-bold">{project.location === 'remote' ? 'Удалённо' : project.location === 'hybrid' ? 'Гибрид' : 'В офисе'}</div>
                  </div>
                  <div className="hover:scale-105 transition-transform">
                    <div className="text-sm text-gray-400">Сроки</div>
                    <div className="font-bold">{project.timeline}</div>
                  </div>
                  <div className="hover:scale-105 transition-transform">
                    <div className="text-sm text-gray-400">Компенсация</div>
                    <div className="font-bold text-yellow-400">{project.compensation}</div>
                  </div>
                  <div className="hover:scale-105 transition-transform">
                    <div className="text-sm text-gray-400">Уже подано</div>
                    <div className="font-bold">{project.applications} заявок</div>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <div className="bg-zinc-800 rounded-xl p-4 mb-4 hover:border hover:border-yellow-600/30 transition-all duration-300">
                <div className="flex items-center space-x-3 mb-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-yellow-600 to-yellow-500 rounded-full flex items-center justify-center font-bold hover:scale-110 transition-transform">
                    {project.postedBy.name.charAt(0)}
                  </div>
                  <div>
                    <div className="font-bold">{project.postedBy.name}</div>
                    <div className="text-sm text-gray-400 flex items-center">
                      <Star size={12} className="text-yellow-400 fill-yellow-400 mr-1" />
                      {project.postedBy.rating} • {project.postedBy.completedProjects} проектов
                    </div>
                  </div>
                </div>
                <button className="w-full py-3 bg-gradient-to-r from-yellow-600 to-yellow-500 hover:from-yellow-500 hover:to-yellow-400 text-black rounded-lg font-bold transition-all duration-300 hover:shadow-lg hover:shadow-yellow-500/25 mb-3 transform hover:-translate-y-1">
                  Подать заявку
                </button>
                <button className="w-full py-3 bg-zinc-900 hover:bg-zinc-700 border border-yellow-600/30 rounded-lg transition-all duration-300 hover:border-yellow-500 transform hover:-translate-y-0.5">
                  <MessageSquare size={18} className="inline mr-2" />
                  Написать создателю
                </button>
              </div>

              <div className="bg-zinc-800 rounded-xl p-4 hover:border hover:border-yellow-600/30 transition-all duration-300">
                <h5 className="font-bold mb-3">Быстрые действия</h5>
                <button className="w-full py-2 px-4 bg-zinc-900 hover:bg-zinc-700 rounded-lg text-sm mb-2 transition-all duration-300 flex items-center justify-between hover:translate-x-2">
                  <span>Добавить в избранное</span>
                  <Heart size={16} />
                </button>
                <button className="w-full py-2 px-4 bg-zinc-900 hover:bg-zinc-700 rounded-lg text-sm mb-2 transition-all duration-300 flex items-center justify-between hover:translate-x-2">
                  <span>Поделиться с командой</span>
                  <Share2 size={16} />
                </button>
                <button className="w-full py-2 px-4 bg-zinc-900 hover:bg-zinc-700 rounded-lg text-sm transition-all duration-300 flex items-center justify-between hover:translate-x-2">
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

  const CreateProjectModal = () => (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fadeIn">
      <div className="bg-zinc-900 border border-yellow-600/30 rounded-2xl max-w-2xl w-full animate-scaleUp">
        <div className="p-6 border-b border-yellow-600/20">
          <div className="flex items-center justify-between">
            <h3 className="text-2xl font-bold text-yellow-400">Создать новый проект</h3>
            <button 
              onClick={() => setShowCreateModal(false)} 
              className="p-2 hover:bg-zinc-800 rounded-lg transition hover:rotate-90 duration-300"
            >
              <X size={24} />
            </button>
          </div>
        </div>

        <div className="p-6">
          <div className="space-y-4">
            <div className="animate-slideUp" style={{ animationDelay: '0.1s' }}>
              <label className="block text-sm font-medium mb-2">Название проекта *</label>
              <input 
                type="text" 
                className="w-full bg-zinc-800 border border-yellow-600/30 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-yellow-500 transition-all duration-300 focus:border-yellow-500"
                placeholder="Введите название проекта"
              />
            </div>

            <div className="animate-slideUp" style={{ animationDelay: '0.2s' }}>
              <label className="block text-sm font-medium mb-2">Описание *</label>
              <textarea 
                className="w-full bg-zinc-800 border border-yellow-600/30 rounded-lg px-4 py-3 h-32 focus:outline-none focus:ring-2 focus:ring-yellow-500 transition-all duration-300 focus:border-yellow-500"
                placeholder="Опишите ваш проект..."
              />
            </div>

            <div className="grid grid-cols-2 gap-4 animate-slideUp" style={{ animationDelay: '0.3s' }}>
              <div>
                <label className="block text-sm font-medium mb-2">Тип проекта</label>
                <select className="w-full bg-zinc-800 border border-yellow-600/30 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-yellow-500 transition-all duration-300 focus:border-yellow-500">
                  <option>Стартап</option>
                  <option>Исследование</option>
                  <option>Мероприятие</option>
                  <option>Фриланс</option>
                  <option>Коллаборация</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Формат работы</label>
                <select className="w-full bg-zinc-800 border border-yellow-600/30 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-yellow-500 transition-all duration-300 focus:border-yellow-500">
                  <option>Удалённо</option>
                  <option>Гибрид</option>
                  <option>В офисе</option>
                </select>
              </div>
            </div>

            <div className="animate-slideUp" style={{ animationDelay: '0.4s' }}>
              <label className="block text-sm font-medium mb-2">Необходимые навыки</label>
              <input 
                type="text" 
                placeholder="Введите навыки через запятую" 
                className="w-full bg-zinc-800 border border-yellow-600/30 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-yellow-500 transition-all duration-300 focus:border-yellow-500"
              />
            </div>

            <div className="grid grid-cols-2 gap-4 animate-slideUp" style={{ animationDelay: '0.5s' }}>
              <div>
                <label className="block text-sm font-medium mb-2">Количество участников</label>
                <input 
                  type="number" 
                  min="1" 
                  className="w-full bg-zinc-800 border border-yellow-600/30 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-yellow-500 transition-all duration-300 focus:border-yellow-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Сроки</label>
                <input 
                  type="text" 
                  placeholder="например, 3 месяца" 
                  className="w-full bg-zinc-800 border border-yellow-600/30 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-yellow-500 transition-all duration-300 focus:border-yellow-500"
                />
              </div>
            </div>

            <div className="animate-slideUp" style={{ animationDelay: '0.6s' }}>
              <label className="block text-sm font-medium mb-2">Компенсация</label>
              <input 
                type="text" 
                placeholder="Оплата, equity, партнёрство и т.д." 
                className="w-full bg-zinc-800 border border-yellow-600/30 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-yellow-500 transition-all duration-300 focus:border-yellow-500"
              />
            </div>

            <button className="w-full py-4 bg-gradient-to-r from-yellow-600 to-yellow-500 hover:from-yellow-500 hover:to-yellow-400 text-black rounded-lg font-bold text-lg transition-all duration-300 hover:shadow-lg hover:shadow-yellow-500/25 transform hover:-translate-y-1 mt-6 animate-slideUp" style={{ animationDelay: '0.7s' }}>
              Опубликовать проект
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden">
      <Sidebar />
      <style jsx global>{`
      @keyframes spin-once {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}

.animate-spin-once {
  animation: spin-once 0.5s ease-out;
}
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }
        
        @keyframes scaleUp {
          from {
            opacity: 0;
            transform: scale(0.95);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
        
        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes float {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-10px);
          }
        }
        
        @keyframes pulse-glow {
          0%, 100% {
            box-shadow: 0 0 20px rgba(234, 179, 8, 0.2);
          }
          50% {
            box-shadow: 0 0 40px rgba(234, 179, 8, 0.4);
          }
        }
        
        .animate-fadeInUp {
          animation: fadeInUp 0.6s ease-out forwards;
        }
        
        .animate-fadeIn {
          animation: fadeIn 0.3s ease-out forwards;
        }
        
        .animate-scaleUp {
          animation: scaleUp 0.3s ease-out forwards;
        }
        
        .animate-slideUp {
          animation: slideUp 0.4s ease-out forwards;
          opacity: 0;
          animation-fill-mode: forwards;
        }
        
        .animate-float {
          animation: float 3s ease-in-out infinite;
        }
        
        .animate-pulse-glow {
          animation: pulse-glow 2s ease-in-out infinite;
        }
        
        .line-clamp-2 {
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
        
        .transition-all {
          transition: all 0.3s ease;
        }
      `}</style>
      
      {/* Header */}
      <header className={`bg-zinc-950 border-b border-yellow-600/20 sticky top-0 z-40 transition-all duration-300 ${scrolled ? 'shadow-xl shadow-black/50 backdrop-blur-sm bg-zinc-950/90' : ''}`}>
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-6">
              <div className="animate-fadeInUp">
                <h1 className="text-2xl font-bold bg-gradient-to-r from-yellow-400 via-yellow-500 to-yellow-600 bg-clip-text text-transparent hover:scale-105 transition-transform">
                  Центр Коллабораций
                </h1>
                <p className="text-sm text-gray-400">Найди команду. Реализуй проект.</p>
              </div>
              
              <div className="flex space-x-2 animate-fadeInUp" style={{ animationDelay: '0.1s' }}>
                <button 
                  onClick={() => setUserRole('seeker')}
                  className={`px-4 py-2 rounded-lg transition-all duration-300 ${userRole === 'seeker' ? 'bg-gradient-to-r from-yellow-600 to-yellow-500 text-black font-bold shadow-lg shadow-yellow-500/25' : 'bg-zinc-900 hover:bg-zinc-800 hover:border hover:border-yellow-600/30'}`}
                >
                  Ищу команду
                </button>
                <button 
                  onClick={() => setUserRole('provider')}
                  className={`px-4 py-2 rounded-lg transition-all duration-300 ${userRole === 'provider' ? 'bg-gradient-to-r from-yellow-600 to-yellow-500 text-black font-bold shadow-lg shadow-yellow-500/25' : 'bg-zinc-900 hover:bg-zinc-800 hover:border hover:border-yellow-600/30'}`}
                >
                  Предлагаю услуги
                </button>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <div className="relative animate-fadeInUp" style={{ animationDelay: '0.2s' }}>
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-yellow-600 animate-pulse" size={20} />
                <input
                  type="text"
                  placeholder="Поиск проектов, навыков, людей..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-64 bg-zinc-900 border border-yellow-600/30 rounded-lg py-3 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-yellow-500/50 transition-all duration-300 focus:w-72"
                />
              </div>
              
              <button className="p-2 hover:bg-zinc-900 rounded-lg transition-all duration-300 hover:scale-110 relative animate-fadeInUp" style={{ animationDelay: '0.3s' }}>
                <Bell size={20} className="text-gray-400" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-yellow-500 rounded-full animate-pulse"></span>
              </button>
              
              <div className="w-10 h-10 bg-gradient-to-br from-yellow-600 to-yellow-500 rounded-full flex items-center justify-center font-bold cursor-pointer hover:scale-110 transition-transform animate-fadeInUp hover:animate-pulse-glow" style={{ animationDelay: '0.4s' }}>
                A
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-6 py-8" ref={mainContentRef}>
        {/* Welcome Hero Section */}
        <WelcomeHeroSection setShowCreateModal={setShowCreateModal} />
        
        {/* Hero Section */}
        <div className={`animate-on-scroll opacity-0 ${isVisible ? 'animate-fadeInUp' : ''}`}>
          <HeroSection userRole={userRole} setShowCreateModal={setShowCreateModal} />
        </div>

        {/* Stats & Filters */}
        <div className="mb-8 animate-on-scroll opacity-0" style={{ animationDelay: '0.1s' }}>
          <div className="flex items-center justify-between mb-6">
            <div className="text-sm text-gray-400">
              Показано <span className="text-yellow-400 font-bold animate-pulse">{projectOpportunities.length}</span> активных проектов
            </div>
            <div className="flex items-center space-x-3">
              <button className="px-4 py-2 bg-zinc-900 hover:bg-zinc-800 border border-yellow-600/20 rounded-lg transition-all duration-300 flex items-center space-x-2 hover:border-yellow-500/50 transform hover:-translate-y-0.5">
                <Filter size={18} />
                <span>Расширенные фильтры</span>
              </button>
              <select className="px-4 py-2 bg-zinc-900 border border-yellow-600/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-500 transition-all duration-300 hover:border-yellow-500/50">
                <option>Сортировка: По актуальности</option>
                <option>По дате публикации</option>
                <option>По количеству заявок</option>
                <option>По уровню срочности</option>
              </select>
            </div>
          </div>

          <div className="flex space-x-2 overflow-x-auto pb-2 scrollbar-hide">
            {filters.map((filter, idx) => {
              const Icon = filter.icon;
              return (
                <button
                  key={filter.id}
                  onClick={() => setActiveFilter(filter.id)}
                  className={`px-4 py-2 rounded-lg transition-all duration-300 whitespace-nowrap flex items-center space-x-2 animate-on-scroll opacity-0 ${
                    activeFilter === filter.id
                      ? 'bg-gradient-to-r from-yellow-600 to-yellow-500 text-black shadow-lg shadow-yellow-500/25 transform -translate-y-0.5'
                      : 'bg-zinc-900 hover:bg-zinc-800 hover:border hover:border-yellow-600/30'
                  } hover:scale-105`}
                  style={{ animationDelay: `${0.1 + idx * 0.05}s` }}
                >
                  <Icon size={18} className={activeFilter === filter.id ? 'animate-spin-once' : ''} />
                  <span>{filter.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Projects List */}
          <div className="lg:col-span-2 space-y-6">
            {/* Все проекты */}
            <div className="bg-zinc-950 border border-yellow-600/20 rounded-xl p-6 animate-on-scroll opacity-0 hover:border-yellow-600/40 transition-all duration-500 hover:shadow-xl hover:shadow-black/30">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-bold text-yellow-400 flex items-center gap-2">
                  <Sparkles className="animate-pulse" size={20} />
                  Все проекты
                </h2>
                <button 
                  onClick={() => router.push('/store/services')}
                  className="flex items-center space-x-2 px-4 py-2 bg-zinc-900 hover:bg-zinc-800 border border-yellow-600/20 rounded-lg transition-all duration-300 group hover:border-yellow-500 transform hover:-translate-y-0.5"
                >
                  <span>Посмотреть все</span>
                  <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
              <div className="space-y-4">
                {projectOpportunities.map((project, idx) => (
                  <div
                    key={project.id}
                    className="bg-zinc-900 border border-yellow-600/20 rounded-lg p-4 hover:border-yellow-500/40 transition-all duration-300 cursor-pointer group animate-on-scroll opacity-0 hover:shadow-lg hover:shadow-yellow-500/10 hover:translate-x-1"
                    style={{ animationDelay: `${0.1 + idx * 0.05}s` }}
                    onClick={() => {
                      setSelectedProject(project);
                      setShowProjectModal(true);
                    }}
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-1">
                        <h3 className="font-bold mb-1 group-hover:text-yellow-400 transition-all duration-300 flex items-center gap-2">
                          {project.title}
                          {project.urgency === 'high' && <Zap size={16} className="text-red-400 animate-pulse" />}
                        </h3>
                        <p className="text-gray-400 text-sm line-clamp-2 group-hover:text-gray-300 transition-colors">{project.description}</p>
                      </div>
                      <span className={`px-2 py-1 rounded text-xs font-bold transition-all duration-300 ${
                        project.urgency === 'high' ? 'bg-red-600/20 text-red-400 animate-pulse' :
                        project.urgency === 'medium' ? 'bg-yellow-600/20 text-yellow-400' :
                        'bg-blue-600/20 text-blue-400'
                      } group-hover:scale-110`}>
                        {project.urgency === 'high' ? 'Срочно' : project.urgency === 'medium' ? 'Средняя' : 'Низкая'}
                      </span>
                    </div>

                    <div className="flex items-center justify-between text-sm">
                      <div className="flex items-center space-x-3">
                        <div className="flex items-center space-x-1">
                          <Users size={12} className="text-gray-400 group-hover:text-yellow-400 transition-colors" />
                          <span className="text-gray-300 group-hover:text-white">
                            {project.teamSize.current}/{project.teamSize.needed}
                          </span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <MapPin size={12} className="text-gray-400 group-hover:text-yellow-400 transition-colors" />
                          <span className="text-gray-300 group-hover:text-white">
                            {project.location === 'remote' ? 'Удалённо' : project.location === 'hybrid' ? 'Гибрид' : 'Офис'}
                          </span>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="font-bold text-yellow-400 text-sm group-hover:scale-105 transition-transform">
                          {project.compensation}
                        </div>
                        <div className="text-xs text-gray-400 mt-1">
                          {project.applications} заявок
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Команды */}
            <div className="bg-zinc-950 border border-yellow-600/20 rounded-xl p-6 animate-on-scroll opacity-0 hover:border-yellow-600/40 transition-all duration-500 hover:shadow-xl hover:shadow-black/30">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-bold text-yellow-400 flex items-center gap-2">
                  <Users2 className="animate-float" size={20} />
                  Команды
                </h2>
                <button 
                  onClick={() => router.push('/store/team')}
                  className="flex items-center space-x-2 px-4 py-2 bg-zinc-900 hover:bg-zinc-800 border border-yellow-600/20 rounded-lg transition-all duration-300 group hover:border-yellow-500 transform hover:-translate-y-0.5"
                >
                  <span>Посмотреть все</span>
                  <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
              <div className="space-y-4">
                {teams.map((team, idx) => (
                  <div 
                    key={team.id} 
                    className="bg-zinc-900 border border-yellow-600/20 rounded-lg p-4 hover:border-yellow-500/40 transition-all duration-300 cursor-pointer group animate-on-scroll opacity-0 hover:shadow-lg hover:shadow-green-500/5 hover:translate-x-1"
                    style={{ animationDelay: `${0.2 + idx * 0.05}s` }}
                    onClick={() => router.push(`/store/team/${team.id}`)}
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-1">
                        <h3 className="font-bold mb-1 group-hover:text-green-400 transition-colors flex items-center gap-2">
                          {team.name}
                          <Trophy size={14} className="text-yellow-400" />
                        </h3>
                        <p className="text-gray-400 text-sm line-clamp-2 group-hover:text-gray-300 transition-colors">{team.description}</p>
                      </div>
                      <span className="px-2 py-1 bg-green-600/20 text-green-400 rounded text-xs font-bold group-hover:scale-110 transition-transform">
                        Ищет {team.lookingFor}
                      </span>
                    </div>

                    <div className="flex items-center justify-between text-sm">
                      <div className="flex items-center space-x-3">
                        <div className="flex items-center space-x-1">
                          <Users size={12} className="text-gray-400 group-hover:text-green-400 transition-colors" />
                          <span className="text-gray-300 group-hover:text-white">{team.members} участников</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <MapPin size={12} className="text-gray-400 group-hover:text-green-400 transition-colors" />
                          <span className="text-gray-300 group-hover:text-white">{team.location}</span>
                        </div>
                      </div>
                      <div className="flex flex-wrap gap-1">
                        {team.skills.slice(0, 2).map((skill, skillIdx) => (
                          <span 
                            key={skillIdx} 
                            className="px-2 py-1 bg-zinc-800 border border-yellow-600/20 rounded text-xs hover:border-green-400 hover:scale-105 transition-all"
                          >
                            {skill}
                          </span>
                        ))}
                        {team.skills.length > 2 && (
                          <span className="px-2 py-1 bg-zinc-800 border border-yellow-600/20 rounded text-xs hover:scale-105 transition-all">
                            +{team.skills.length - 2}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Мероприятия */}
            <div className="bg-zinc-950 border border-yellow-600/20 rounded-xl p-6 animate-on-scroll opacity-0 hover:border-yellow-600/40 transition-all duration-500 hover:shadow-xl hover:shadow-black/30">
              <h3 className="font-bold text-lg mb-4 text-yellow-400 flex items-center gap-2">
                <CalendarCheck className="animate-pulse" size={20} />
                Мероприятия
              </h3>
              <div className="space-y-4">
                {events.map((event, idx) => (
                  <div 
                    key={event.id} 
                    className="bg-zinc-900 rounded-lg p-4 hover:bg-zinc-800 transition-all duration-300 cursor-pointer group animate-on-scroll opacity-0 hover:shadow-lg hover:shadow-blue-500/5 hover:-translate-y-1"
                    style={{ animationDelay: `${0.1 + idx * 0.05}s` }}
                    onClick={() => router.push(`/store/events/${event.id}`)}
                  >
                    <div className="flex items-start justify-between mb-2">
                      <h4 className="font-bold group-hover:text-blue-400 transition-colors">{event.title}</h4>
                      <span className={`px-2 py-1 rounded text-xs font-bold transition-all duration-300 group-hover:scale-110 ${
                        event.isFree ? 'bg-green-600/20 text-green-400' : 'bg-yellow-600/20 text-yellow-400'
                      }`}>
                        {event.isFree ? 'Бесплатно' : `${event.price} ${event.currency}`}
                      </span>
                    </div>
                    <p className="text-sm text-gray-400 mb-3 line-clamp-2 group-hover:text-gray-300 transition-colors">{event.description}</p>
                    <div className="flex items-center justify-between text-sm">
                      <div className="flex items-center space-x-2">
                        <Calendar size={12} className="text-yellow-400 group-hover:text-blue-400 transition-colors" />
                        <span className="group-hover:text-white">{event.startDate}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Users size={12} className="text-yellow-400 group-hover:text-blue-400 transition-colors" />
                        <span className="group-hover:text-white">{event.currentParticipants}/{event.maxParticipants}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <button 
                onClick={() => router.push('/store/events')}
                className="w-full mt-4 py-2 bg-zinc-900 hover:bg-zinc-800 border border-yellow-600/20 rounded-lg transition-all duration-300 hover:border-yellow-500 transform hover:-translate-y-0.5"
              >
                Все мероприятия
              </button>
            </div>

            {/* Активные сообщества */}
            <div className="bg-zinc-950 border border-yellow-600/20 rounded-xl p-6 animate-on-scroll opacity-0 hover:border-yellow-600/40 transition-all duration-500 hover:shadow-xl hover:shadow-black/30">
              <h3 className="font-bold text-lg mb-4 text-yellow-400 flex items-center gap-2">
                <UsersRound className="animate-float" size={20} />
                Активные сообщества
              </h3>
              <div className="space-y-4">
                {collaborationHubs.map((hub, idx) => (
                  <div 
                    key={hub.id} 
                    className="bg-zinc-900 rounded-lg p-4 hover:bg-zinc-800 transition-all duration-300 cursor-pointer group animate-on-scroll opacity-0 hover:shadow-lg hover:shadow-purple-500/5 hover:-translate-y-1"
                    style={{ animationDelay: `${0.2 + idx * 0.05}s` }}
                  >
                    <div className="flex items-start justify-between mb-2">
                      <h4 className="font-bold group-hover:text-purple-400 transition-colors">{hub.name}</h4>
                      <span className="text-sm text-gray-400 flex items-center group-hover:text-white">
                        <Users size={14} className="mr-1" />
                        {hub.members}
                      </span>
                    </div>
                    <p className="text-sm text-gray-400 mb-3 line-clamp-2 group-hover:text-gray-300 transition-colors">{hub.description}</p>
                    <div className="flex flex-wrap gap-1">
                      {hub.lookingFor.map((item, itemIdx) => (
                        <span 
                          key={itemIdx} 
                          className="text-xs px-2 py-1 bg-yellow-600/10 border border-yellow-600/20 rounded hover:border-purple-400 hover:scale-105 transition-all"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
              <button 
                onClick={() => router.push('/store/community')}
                className="w-full mt-4 py-2 bg-zinc-900 hover:bg-zinc-800 border border-yellow-600/20 rounded-lg transition-all duration-300 hover:border-yellow-500 transform hover:-translate-y-0.5"
              >
                Показать все сообщества
              </button>
            </div>

            {/* Quick Match */}
            <div className="bg-zinc-950 border border-yellow-600/20 rounded-xl p-6 animate-on-scroll opacity-0 hover:border-yellow-600/40 transition-all duration-500 hover:shadow-xl hover:shadow-black/30">
              <h3 className="font-bold text-lg mb-4 text-yellow-400 flex items-center gap-2">
                <Zap className="animate-pulse" size={20} />
                Быстрый подбор
              </h3>
              <div className="space-y-3">
                <button className="w-full py-3 bg-gradient-to-r from-yellow-600 to-yellow-500 hover:from-yellow-500 hover:to-yellow-400 text-black rounded-lg font-bold transition-all duration-300 hover:shadow-lg hover:shadow-yellow-500/25 transform hover:-translate-y-1">
                  Найти исполнителей
                </button>
                <button className="w-full py-3 bg-zinc-900 hover:bg-zinc-800 border border-yellow-600/30 rounded-lg transition-all duration-300 hover:border-yellow-500 transform hover:-translate-y-0.5">
                  Разместить вакансию в команду
                </button>
                <button className="w-full py-3 bg-zinc-900 hover:bg-zinc-800 border border-yellow-600/30 rounded-lg transition-all duration-300 hover:border-yellow-500 transform hover:-translate-y-0.5">
                  Создать анкету специалиста
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="mt-12 bg-gradient-to-r from-zinc-950 via-zinc-900 to-zinc-950 border border-yellow-600/20 rounded-2xl p-12 text-center animate-on-scroll opacity-0 hover:border-yellow-600/40 transition-all duration-500 hover:shadow-2xl hover:shadow-black/50">
          <div className="max-w-2xl mx-auto">
            <Handshake className="w-16 h-16 mx-auto mb-6 text-yellow-400 animate-float" />
            <h3 className="text-3xl font-bold mb-4">
              <span className="bg-gradient-to-r from-yellow-400 to-yellow-600 bg-clip-text text-transparent">
                Начни сотрудничество сегодня
              </span>
            </h3>
            <p className="text-gray-400 mb-8 animate-on-scroll opacity-0" style={{ animationDelay: '0.1s' }}>
              Независимо от того, ищешь ли ты команду для стартапа или предлагаешь экспертизу для интересного проекта —
              Центр Коллабораций помогает находить правильных людей и начинать работать вместе.
            </p>
            <div className="flex items-center justify-center space-x-4 animate-on-scroll opacity-0" style={{ animationDelay: '0.2s' }}>
              <button 
                onClick={() => setShowCreateModal(true)}
                className="px-8 py-4 bg-gradient-to-r from-yellow-600 to-yellow-500 hover:from-yellow-500 hover:to-yellow-400 text-black rounded-lg font-bold text-lg transition-all duration-300 hover:shadow-2xl hover:shadow-yellow-500/25 transform hover:-translate-y-1"
              >
                Создать проект
              </button>
              <button className="px-8 py-4 bg-zinc-900 hover:bg-zinc-800 border border-yellow-600/20 hover:border-yellow-500/40 rounded-lg font-medium text-lg transition-all duration-300 hover:shadow-lg transform hover:-translate-y-0.5">
                Как это работает
              </button>
            </div>
          </div>
        </div>
{/* Featured Sections */}
<div className="mt-12">
  <div className="text-center mb-12">
    <h2 className="text-4xl font-bold mb-4 animate-on-scroll opacity-0">
      <span className="bg-gradient-to-r from-yellow-400 via-yellow-500 to-yellow-600 bg-clip-text text-transparent">
        Почему выбирают наш Центр Коллабораций
      </span>
    </h2>
    <p className="text-gray-400 max-w-2xl mx-auto animate-on-scroll opacity-0" style={{ animationDelay: '0.1s' }}>
      От уникальных возможностей до безопасного сотрудничества — всё, что нужно для успешной реализации проектов
    </p>
  </div>

  <FeatureBlocks />
</div>
<Feat />
      </div>


      {/* Scroll to Top Button */}
      {scrolled && (
        <button 
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="fixed bottom-24 right-8 w-12 h-12 bg-zinc-900 border border-yellow-600/30 rounded-full flex items-center justify-center shadow-lg z-30 hover:scale-110 hover:border-yellow-500 transition-all duration-300"
        >
          <ChevronDown size={24} className="rotate-180" />
        </button>
      )}

      {/* Modals */}
      {showProjectModal && selectedProject && <ProjectModal project={selectedProject} />}
      {showCreateModal && <CreateProjectModal />}
      <AIAssistant />
    </div>
  );
};

export default CollaborationCenter;