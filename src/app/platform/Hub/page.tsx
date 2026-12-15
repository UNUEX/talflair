// platform/Hub/page.tsx
"use client";

import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import HubContent from './components/HubContent';
import CreatedByMe from './components/CreatedByMe';
import Recommendations from './components/Recommendations';
import QuickActions from './components/QuickActions';
import StatsOverview from './components/StatsOverview';
import Dashboard from './components/Dashboard';
import { useHubData } from './hooks/useHubData';
import ApplicationsPage from './components/ApplicationsPage';

const HubPage: React.FC = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activeTab, setActiveTab] = useState<'dashboard' | 'teams' | 'initiatives' | 'projects' | 'creations' | 'applications' | 'build' | 'ventures' | 'rnd' | null>('dashboard');
  const [activeCreationTab, setActiveCreationTab] = useState<'overview' | 'teams' | 'projects' | 'initiatives' | 'creations' | 'build' | 'ventures' | 'rnd'>('overview');
  const [mounted, setMounted] = useState(false);
  const [applicationsData, setApplicationsData] = useState<any[]>([]);
  const [applicationsLoading, setApplicationsLoading] = useState(false);
  
  const loadApplications = async () => {
    try {
      setApplicationsLoading(true);
      console.log('Загрузка заявок пользователя...');
      
      const response = await fetch('http://localhost:5000/api/projects/user/applications', {
        credentials: 'include',
      });
      
      console.log('Статус ответа:', response.status);
      
      if (response.ok) {
        const data = await response.json();
        console.log('Получены данные заявок:', data);
        setApplicationsData(data.applications || []);
        console.log('Установлено заявок:', data.applications?.length || 0);
      } else {
        console.error('Ошибка загрузки заявок:', response.statusText);
        setApplicationsData([]);
      }
    } catch (error) {
      console.error('Ошибка сети при загрузке заявок:', error);
      setApplicationsData([]);
    } finally {
      setApplicationsLoading(false);
    }
  };

  const {
    teams,
    events,
    communities,
    projects,
    createdTeams,
    createdEvents,
    createdCommunities,
    createdProjects,
    loading,
    loadAllData,
    userId
  } = useHubData();

  // Общая функция загрузки всех данных
  const loadAllHubData = async () => {
    try {
      await loadAllData();
      await loadApplications();
    } catch (error) {
      console.error('Ошибка загрузки данных хаба:', error);
    }
  };

  useEffect(() => {
    setMounted(true);
    // Загружаем все данные при монтировании
    loadAllHubData();
  }, []);

  const getActiveData = () => {
    switch (activeTab) {
      case 'teams': return teams;
      case 'initiatives': return [...events, ...communities];
      case 'projects': return projects;
      case 'applications': return applicationsData;;
      case 'creations': return [];
      case 'build': return [];
      case 'ventures': return [];
      case 'rnd': return [];
      default: return [];
    }
  };

  return (
    <div className="flex h-screen bg-black text-white overflow-hidden">
      {/* Простой черный фон */}
      <div className="fixed inset-0 bg-black"></div>
      
      {/* Тонкие частицы - рендерим только на клиенте */}
      {mounted && (
        <div className="fixed inset-0 pointer-events-none">
          {[...Array(15)].map((_, i) => {
            const left = Math.random() * 100;
            const top = Math.random() * 100;
            const delay = Math.random() * 5;
            const duration = 15 + Math.random() * 20;
            
            return (
              <div
                key={i}
                className="absolute w-0.5 h-0.5 bg-white/10 rounded-full animate-float"
                style={{
                  left: `${left}%`,
                  top: `${top}%`,
                  animationDelay: `${delay}s`,
                  animationDuration: `${duration}s`
                }}
              />
            );
          })}
        </div>
      )}

      <div className="relative z-10 flex w-full">
        <Sidebar
          sidebarOpen={sidebarOpen}
          setSidebarOpen={setSidebarOpen}
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          teams={teams}
          events={events}
          communities={communities}
          projects={projects}
          createdTeams={createdTeams} 
          createdProjects={createdProjects}
          userId={userId}
        />
        
        <div className="flex-1 flex flex-col overflow-hidden">
          <Header
            sidebarOpen={sidebarOpen}
            setSidebarOpen={setSidebarOpen}
            activeTab={activeTab}
            onRefresh={loadAllHubData}
            userName="Alexey"
            userRole="Team Lead"
          />
          
          {/* Quick Actions Bar */}
          {activeTab && ['teams', 'initiatives', 'projects'].includes(activeTab) && (
            <QuickActions activeTab={activeTab as 'teams' | 'initiatives' | 'projects'} />
          )}
          
          <div className="flex-1 overflow-auto p-6">
            {activeTab === 'dashboard' ? (
              <Dashboard
                teams={teams}
                events={events}
                communities={communities}
                projects={projects}
                createdTeams={createdTeams}
                createdEvents={createdEvents}
                createdCommunities={createdCommunities}
                createdProjects={createdProjects}
                loading={loading}
                onTabSelect={setActiveTab}
              />
            ) : activeTab === 'creations' ? (
              <CreatedByMe
                activeCreationTab={activeCreationTab}
                setActiveCreationTab={setActiveCreationTab}
                createdTeams={createdTeams}
                createdEvents={createdEvents}
                createdCommunities={createdCommunities}
                createdProjects={createdProjects}
                loading={loading}
              />
            ) : activeTab === 'applications' ? (
              <ApplicationsPage 
                applications={applicationsData}
                loading={applicationsLoading}
              />
            ) : activeTab === 'build' || activeTab === 'ventures' || activeTab === 'rnd' ? (
              <div className="flex flex-col items-center justify-center py-20">
                <div className="w-24 h-24 rounded-full bg-white/5 flex items-center justify-center mb-6 border border-white/10">
                  <span className="text-3xl">
                    {activeTab === 'build' ? '🔨' : 
                     activeTab === 'ventures' ? '💼' : '🔬'}
                  </span>
                </div>
                <h2 className="text-2xl font-bold text-white mb-3">
                  {activeTab === 'build' ? 'Build' : 
                   activeTab === 'ventures' ? 'Ventures' : 'R&D'}
                </h2>
                <p className="text-white/50 text-center max-w-md mb-8">
                  {activeTab === 'build' ? 'Development and construction section. Coming soon.' : 
                   activeTab === 'ventures' ? 'Startups and investment projects. Coming soon.' : 
                   'Research and development section. Coming soon.'}
                </p>
                <button className="px-6 py-3 bg-white/10 hover:bg-white/20 text-white rounded-lg border border-white/10 transition-all duration-200">
                  Explore Features
                </button>
              </div>
            ) : (
              <div className="space-y-6">
                {/* Статистика вверху */}
                {activeTab && ['teams', 'initiatives', 'projects'].includes(activeTab) && (
                  <StatsOverview 
                    activeTab={activeTab}
                    data={getActiveData()}
                  />
                )}
                
                {/* Основной контент */}
                <HubContent
                  activeTab={activeTab as 'teams' | 'initiatives' | 'projects'}
                  activeData={getActiveData()}
                  loading={loading}
                  onRefresh={loadAllHubData}
                  userId={userId}
                />
                
                {/* Рекомендации */}
                <Recommendations />
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default HubPage;