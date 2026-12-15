// platform/Hub/components/Sidebar.tsx
"use client";
import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  ChartBarIcon,
  UserGroupIcon,
  LightBulbIcon,
  CubeIcon,
  SparklesIcon,
  EnvelopeIcon,
} from '@heroicons/react/24/outline';

interface SidebarProps {
  sidebarOpen: boolean;
  setSidebarOpen: (open: boolean) => void;
  activeTab: 'dashboard' | 'teams' | 'initiatives' | 'projects' | 'creations' | 'applications' | 'build' | 'ventures' | 'rnd' | null; // Добавьте 'applications'
  setActiveTab: (tab: 'dashboard' | 'teams' | 'initiatives' | 'projects' | 'creations' | 'applications' | 'build' | 'ventures' | 'rnd' | null) => void; // Добавьте 'applications'
  teams: any[];
  events: any[];
  communities: any[];
  projects: any[];
  createdTeams: any[];
  createdProjects: any[]; 
  userId: string | null;
}

const Sidebar: React.FC<SidebarProps> = ({
  sidebarOpen,
  setSidebarOpen,
  activeTab,
  setActiveTab,
  teams,
  events,
  communities,
  projects,
  createdTeams, 
  createdProjects, 
  userId
}) => {
  const router = useRouter();
  const [notificationCount, setNotificationCount] = useState(0);
  
useEffect(() => {
  const fetchNotifications = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/notifications/unread-count', {
        credentials: 'include'
      });
      if (response.ok) {
        const data = await response.json();
        setNotificationCount(data.count || 0);
      }
    } catch (error) {
      console.error('Ошибка загрузки уведомлений:', error);
    }
  };

  fetchNotifications();
  const interval = setInterval(fetchNotifications, 30000); // Обновление каждые 30 секунд
  
  return () => clearInterval(interval);
}, []);

  const tabs = [
  { id: 'dashboard', label: 'Dashboard', icon: <ChartBarIcon className="w-5 h-5 text-white/80" />, color: 'bg-white/10' },
  { id: 'teams', label: 'Teams', icon: <UserGroupIcon className="w-5 h-5 text-white/80" />, color: 'bg-white/10' },
  { id: 'initiatives', label: 'Initiatives', icon: <LightBulbIcon className="w-5 h-5 text-white/80" />, color: 'bg-white/10' },
  { id: 'projects', label: 'My Projects', icon: <CubeIcon className="w-5 h-5 text-white/80" />, color: 'bg-white/10' },
  { id: 'creations', label: 'Creations', icon: <SparklesIcon className="w-5 h-5 text-white/80" />, color: 'bg-white/10' },
  { id: 'applications', label: 'Applications', icon: <EnvelopeIcon className="w-5 h-5 text-white/80" />, color: 'bg-white/10' }, 
  ];

// platform/Hub/components/Sidebar.tsx - исправленный getCount
const getCount = (tabId: string) => {
  switch (tabId) {
    case 'dashboard': return 0;
    case 'teams': return teams.length;
    case 'initiatives': return events.length + communities.length;
    case 'projects': return projects.length;
    case 'creations': return teams.length + projects.length + events.length + communities.length;
    default: return 0;
  }
};

  const getDescription = (tabId: string) => {
    switch (tabId) {
      case 'dashboard': return 'Обзор и статистика';
      case 'teams': return 'Команды и коллаборации';
      case 'initiatives': return 'Сообщества и мероприятия';
      case 'projects': return 'Проекты и задачи';
      case 'creations': return 'Созданные активы';
      case 'build': return 'Разработка и строительство';
      case 'ventures': return 'Стартапы и инвест-проекты';
      case 'rnd': return 'Исследования и разработка';
      default: return '';
    }
  };

  return (
    <aside className={`relative h-full transition-all duration-300 ${sidebarOpen ? 'w-72' : 'w-0'}`}>
      {/* Стеклянный эффект для сайдбара */}
      <div className={`absolute inset-0 bg-black/95 backdrop-blur-xl border-r border-white/10 ${sidebarOpen ? 'block' : 'hidden'}`}></div>
      
      {sidebarOpen && (
        <div className="relative flex flex-col h-full p-5">
          {/* Заголовок */}
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="w-12 h-12 rounded-xl bg-black border border-white/10 flex items-center justify-center">
                  <span className="text-xl text-white/90">⚡</span>
                </div>
                <div className="absolute -top-1 -right-1 w-4 h-4 bg-white/30 rounded-full border-2 border-black"></div>
              </div>
              <div>
                <h2 className="font-bold text-white text-lg tracking-tight">MY HUB</h2>
                <p className="text-xs text-white/50 mt-1">Control Center</p>
              </div>
            </div>
            <button
              onClick={() => setSidebarOpen(false)}
              className="p-2 rounded-lg hover:bg-white/5 transition-all duration-200 hover:rotate-180"
            >
              <svg className="w-5 h-5 text-white/50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 19l-7-7 7-7m8 14l-7-7 7-7" />
              </svg>
            </button>
          </div>

          {/* Навигация */}
          <nav className="space-y-1.5 flex-1">
            {tabs.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`group relative flex items-center gap-3 w-full p-3 rounded-lg transition-all duration-200 ${
                    isActive 
                      ? 'bg-white/5 border border-white/10' 
                      : 'hover:bg-white/5 hover:scale-[1.02]'
                  }`}
                >
                  {/* Активный индикатор */}
                  {isActive && (
                    <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 bg-white rounded-r-full"></div>
                  )}
                  
                  <div className={`relative w-9 h-9 rounded-lg flex items-center justify-center transition-transform duration-200 ${
                    isActive ? 'scale-110' : 'group-hover:scale-110'
                  }`}>
                    <div className={`absolute inset-0 rounded-lg ${tab.color} ${isActive ? 'opacity-100' : 'opacity-50'} transition-opacity duration-300`}></div>
                    <span className={`text-base relative z-10 ${isActive ? 'text-white' : 'text-white/70'}`}>
                      {tab.icon}
                    </span>
                  </div>
                  
                  <div className="flex-1 text-left">
                    <div className="font-medium text-sm flex items-center justify-between">
                      <span className={isActive ? 'text-white' : 'text-white/80'}>{tab.label}</span>
                      {tab.id !== 'dashboard' && (
                        <span className={`text-xs px-2 py-1 rounded-full ${
                          isActive ? 'bg-white/10 text-white' : 'bg-white/5 text-white/50'
                        }`}>
                          {getCount(tab.id)}
                        </span>
                      )}
                    </div>
                    <div className={`text-xs mt-0.5 ${isActive ? 'text-white/50' : 'text-white/40'}`}>
                      {getDescription(tab.id)}
                    </div>
                  </div>
                  
                  {isActive && (
                    <div className="w-2 h-2 rounded-full bg-white animate-pulse"></div>
                  )}
                </button>
              );
            })}
          </nav>

          {/* Статистика */}
          <div className="mt-6 p-4 rounded-xl bg-white/5 border border-white/10">
            <h4 className="font-medium text-xs text-white/50 mb-4 uppercase tracking-wider">Activity Stats</h4>
            <div className="space-y-3">
              {[
                { label: 'Engagement', value: '87%', progress: 87 },
                { label: 'Productivity', value: '92%', progress: 92 },
                { label: 'Collaboration', value: '64%', progress: 64 },
              ].map((stat, idx) => (
                <div key={idx} className="space-y-1.5">
                  <div className="flex justify-between text-xs">
                    <span className="text-white/80">{stat.label}</span>
                    <span className="font-medium text-white">{stat.value}</span>
                  </div>
                  <div className="h-1 bg-white/10 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-white/30 rounded-full transition-all duration-1000 ease-out"
                      style={{ width: `${stat.progress}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* User Profile */}
          <div className="mt-4 p-3 rounded-xl bg-white/5 border border-white/10">
            <div className="flex items-center gap-3">
<div className="relative">
  <div className="w-9 h-9 rounded-full bg-gradient-to-br from-white/10 to-white/5 border border-white/10"></div>
  {notificationCount > 0 && (
    <div className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full flex items-center justify-center border-2 border-black">
      <span className="text-xs font-bold">{notificationCount}</span>
    </div>
  )}
</div>
              <div className="flex-1">
                <div className="font-medium text-sm text-white">Alexey Ivanov</div>
                <div className="text-xs text-white/50">Team Lead</div>
              </div>
              <button className="p-1.5 rounded-lg hover:bg-white/10">
                <svg className="w-4 h-4 text-white/50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h.01M12 12h.01M19 12h.01M6 12a1 1 0 11-2 0 1 1 0 012 0zm7 0a1 1 0 11-2 0 1 1 0 012 0zm7 0a1 1 0 11-2 0 1 1 0 012 0z" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      )}
    </aside>
  );
};

export default Sidebar;