// platform/Hub/components/CreatedByMe.tsx
"use client";
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { CheckCircle, MessageSquare } from 'lucide-react';
import ProjectApplications from './ProjectApplications';
import toast from 'react-hot-toast';
import ProjectViewModal from './ProjectViewModal';

interface CreatedByMeProps {
  activeCreationTab: 'overview' | 'teams' | 'projects' | 'initiatives' | 'creations' | 'build' | 'ventures' | 'rnd';
  setActiveCreationTab: (tab: 'overview' | 'teams' | 'projects' | 'initiatives' | 'creations' | 'build' | 'ventures' | 'rnd') => void;
  createdTeams: any[];
  createdEvents: any[];
  createdCommunities: any[];
  createdProjects: any[];
  loading: boolean;
}

const CreatedByMe: React.FC<CreatedByMeProps> = ({
  activeCreationTab,
  setActiveCreationTab,
  createdTeams,
  createdEvents,
  createdCommunities,
  createdProjects,
  loading
}) => {
  const router = useRouter();
    const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  const [selectedProjectTitle, setSelectedProjectTitle] = useState<string>('');
  const [showApplicationsModal, setShowApplicationsModal] = useState(false);
  const [projectFilter, setProjectFilter] = useState<'all' | 'active' | 'completed'>('all');
  const [showProjectModal, setShowProjectModal] = useState<string | null>(null);


  const handleViewApplications = (projectId: string, projectTitle: string) => {
  setSelectedProjectId(projectId);
  setSelectedProjectTitle(projectTitle);
  setShowApplicationsModal(true);
};

  const tabs = [
    { id: 'overview', label: 'Overview', icon: '📊', color: 'bg-white/10' },
    { id: 'teams', label: 'Teams', icon: '👥', color: 'bg-white/10' },
    { id: 'projects', label: 'My Projects', icon: '🚀', color: 'bg-white/10' },
    { id: 'initiatives', label: 'Initiatives', icon: '🎯', color: 'bg-white/10' },
    { id: 'creations', label: 'Creations', icon: '✨', color: 'bg-white/10' },
    { id: 'build', label: 'Build', icon: '🔨', color: 'bg-white/10' },
    { id: 'ventures', label: 'Ventures', icon: '💼', color: 'bg-white/10' },
    { id: 'rnd', label: 'R&D', icon: '🔬', color: 'bg-white/10' },
  ];

  const stats = {
    total: createdTeams.length + createdProjects.length + createdEvents.length + createdCommunities.length,
    active: createdProjects.filter(p => p.status === 'active').length + 
            createdTeams.filter(t => t.status === 'active').length,
    completed: createdProjects.filter(p => p.status === 'completed').length,
    upcoming: createdEvents.filter(e => new Date(e.startDate) > new Date()).length,
  };

  const activityTimeline = [
    { type: 'project', title: 'Launch new project', time: '2 hours ago', color: 'bg-white/20' },
    { type: 'team', title: 'Joined team', time: 'Yesterday', color: 'bg-white/20' },
    { type: 'initiative', title: 'Created initiative', time: '3 days ago', color: 'bg-white/20' },
    { type: 'build', title: 'Build phase started', time: 'Week ago', color: 'bg-white/20' },
  ];


const handleCompleteProject = async (projectId: string, projectTitle: string) => {
  if (!confirm(`Вы уверены, что хотите завершить проект "${projectTitle}"?`)) {
    return;
  }

  try {
    const response = await fetch(`http://localhost:5000/api/projects/${projectId}/complete`, {
      method: 'PUT',
      credentials: 'include',
      headers: {
        'Content-Type': 'application/json',
      }
    });

    if (response.ok) {
      toast.success('Проект успешно завершён!');
      // Можно перезагрузить данные или обновить состояние
    } else {
      const error = await response.json();
      toast.error(error.message || 'Ошибка завершения проекта');
    }
  } catch (error) {
    console.error('Ошибка завершения проекта:', error);
    toast.error('Ошибка завершения проекта');
  }
};

const getActiveData = () => {
  let filteredProjects = createdProjects;
  
  if (activeCreationTab === 'projects') {
    if (projectFilter === 'active') {
      filteredProjects = createdProjects.filter((p: any) => p.status === 'active');
    } else if (projectFilter === 'completed') {
      filteredProjects = createdProjects.filter((p: any) => p.status === 'completed');
    }
  }
  
  switch (activeCreationTab) {
    case 'teams': return createdTeams;
    case 'projects': return filteredProjects;
    case 'initiatives': return [...createdEvents, ...createdCommunities];
    case 'creations': return [];
    case 'build': return [];
    case 'ventures': return [];
    case 'rnd': return [];
    default: return [];
  }
};

  const handleItemClick = (item: any, type: string) => {
    switch (type) {
      case 'team': router.push(`/store/team/${item._id}`); break;
      case 'event': router.push(`/store/events/${item._id}`); break;
      case 'community': router.push(`/store/community/${item._id}`); break;
      case 'project': setShowProjectModal(item._id); break;
    }
  };

  const getItemType = (item: any): string => {
    if (item.title && item.startDate) return 'event';
    if (item.name && item.tags) return 'community';
    if (item.name && item.membersCount !== undefined) return 'team';
    return 'project';
  };

  const renderOverview = () => (
    <div className="space-y-6">
      {/* Статистические карточки */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Total Activities', value: stats.total, icon: '📊', color: 'bg-white/5', change: '+12%' },
          { label: 'Active', value: stats.active, icon: '⚡', color: 'bg-white/5', change: '+5%' },
          { label: 'Completed', value: stats.completed, icon: '✅', color: 'bg-white/5', change: '+23%' },
          { label: 'Upcoming', value: stats.upcoming, icon: '📅', color: 'bg-white/5', change: '+8%' },
        ].map((stat, idx) => (
          <div key={idx} className="bg-white/5 rounded-xl border border-white/10 p-4">
            <div className="flex items-center justify-between mb-3">
              <div className={`w-10 h-10 rounded-lg ${stat.color} flex items-center justify-center border border-white/10`}>
                <span className="text-lg text-white/80">{stat.icon}</span>
              </div>
              <span className="text-xs px-2 py-1 rounded-full bg-white/10 text-white/80">
                {stat.change}
              </span>
            </div>
            <div className="text-2xl font-bold text-white mb-1">{stat.value}</div>
            <div className="text-sm text-white/50">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Визуализация активности */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* График активности */}
        <div className="bg-white/5 rounded-xl border border-white/10 p-4">
          <h3 className="font-bold text-white mb-4 flex items-center gap-2">
            <span className="text-white/80">📈</span> Weekly Activity
          </h3>
          <div className="h-40 flex items-end gap-1.5">
            {[65, 80, 45, 90, 75, 85, 70].map((height, idx) => (
              <div key={idx} className="flex-1 flex flex-col items-center">
                <div 
                  className="w-full rounded-t-lg bg-white/20 transition-all duration-300 hover:opacity-80"
                  style={{ height: `${height}%` }}
                />
                <div className="text-xs text-white/40 mt-1.5">{['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'][idx]}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Таймлайн активности */}
        <div className="bg-white/5 rounded-xl border border-white/10 p-4">
          <h3 className="font-bold text-white mb-4 flex items-center gap-2">
            <span className="text-white/80">⏳</span> Recent Activity
          </h3>
          <div className="space-y-3">
            {activityTimeline.map((activity, idx) => (
              <div key={idx} className="flex items-start gap-3">
                <div className={`w-7 h-7 rounded-full ${activity.color} flex items-center justify-center mt-0.5 border border-white/20`}>
                  <span className="text-xs text-white">
                    {activity.type === 'project' ? 'P' : 
                     activity.type === 'team' ? 'T' : 
                     activity.type === 'initiative' ? 'I' : 'B'}
                  </span>
                </div>
                <div className="flex-1">
                  <div className="text-sm text-white">{activity.title}</div>
                  <div className="text-xs text-white/40 mt-0.5">{activity.time}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Быстрый доступ */}
      <div>
        <h3 className="font-bold text-white mb-4 flex items-center gap-2">
          <span className="text-white/80">🚀</span> Quick Access
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-3">
          {tabs.slice(1).map((tab) => {
            const counts = {
              teams: createdTeams.length,
              projects: createdProjects.length,
              initiatives: createdEvents.length + createdCommunities.length,
              creations: 0,
              build: 0,
              ventures: 0,
              rnd: 0,
            };
            
            const count = counts[tab.id as keyof typeof counts] || 0;
            
            return (
              <button
                key={tab.id}
                onClick={() => setActiveCreationTab(tab.id as any)}
                className="group bg-white/5 rounded-lg border border-white/10 p-3 hover:border-white/20 hover:scale-[1.02] transition-all duration-200 text-left"
              >
                <div className="flex items-center justify-between mb-2">
                  <div className={`w-9 h-9 rounded-lg ${tab.color} flex items-center justify-center group-hover:scale-110 transition-transform duration-200 border border-white/10`}>
                    <span className="text-base text-white/80">{tab.icon}</span>
                  </div>
                  <span className="text-xs px-1.5 py-0.5 rounded-full bg-white/5 text-white/50">
                    {count}
                  </span>
                </div>
                
                <h3 className="font-bold text-white text-sm mb-1">{tab.label}</h3>
                <span className="text-xs text-white/40 group-hover:text-white/80 transition-colors">
                  View →
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );

  const renderEmptyState = () => (
    <div className="bg-white/5 rounded-xl border border-white/10 p-8 text-center">
      <div className="w-16 h-16 rounded-full bg-white/5 border border-white/10 flex items-center justify-center mx-auto mb-4 text-2xl">
        📭
      </div>
      <h3 className="text-xl font-bold text-white mb-2">Empty Section</h3>
      <p className="text-white/50 mb-6 max-w-md mx-auto">
        {activeCreationTab === 'teams' ? 'Create your first team' : 
         activeCreationTab === 'projects' ? 'Start a new project' : 
         activeCreationTab === 'initiatives' ? 'Launch your first initiative' :
         activeCreationTab === 'creations' ? 'Create something new' :
         activeCreationTab === 'build' ? 'Start building' :
         activeCreationTab === 'ventures' ? 'Begin new venture' :
         'Start research & development'}
      </p>
      <button
        onClick={() => {
          const routes = {
            teams: '/store/team/create',
            projects: '/store/services/create',
            initiatives: '/store/events/create',
            creations: '/store/services/create',
            build: '/store/services/create',
            ventures: '/store/services/create',
            rnd: '/store/services/create'
          };
          const route = routes[activeCreationTab as keyof typeof routes];
          if (route) router.push(route);
        }}
        className="bg-white/10 text-white px-5 py-2.5 rounded-lg text-sm font-medium hover:bg-white/20 transition-all duration-200 border border-white/10"
      >
        Create First
      </button>
    </div>
  );

  const renderContent = () => {
    if (activeCreationTab === 'overview') return renderOverview();
    
    const data = getActiveData();
    if (data.length === 0) {
      return renderEmptyState();
    }

    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {data.map((item) => {
          const type = getItemType(item);
          return (
            <div
              key={item._id}
              onClick={() => handleItemClick(item, type)}
              className="group relative bg-white/5 rounded-lg border border-white/10 p-3 hover:border-white/20 hover:scale-[1.02] transition-all duration-200 cursor-pointer"
            >
            <div className="flex justify-between items-start mb-2">
              <div>
                <h3 className="font-bold text-white text-sm mb-1 line-clamp-1">
                  {item.name || item.title}
                </h3>
                <p className="text-white/50 text-xs line-clamp-2">
                  {item.description}
                </p>
              </div>
              <div className="flex gap-1">
                {/* ДОБАВЬТЕ ЭТУ КНОПКУ */}
                
{(item.applicationsCount > 0 || (item.applications && item.applications.length > 0)) && (
<button
  onClick={(e) => {
    e.stopPropagation();
    handleViewApplications(item._id, item.name || item.title);
  }}
  className="p-1.5 bg-blue-500/20 text-blue-400 rounded-lg hover:bg-blue-500/30 transition"
  title={`Просмотреть заявки (${item.applicationsCount || (item.applications ? item.applications.length : 0)})`}
>
  <MessageSquare size={12} />
  {item.applicationsCount > 0 && (
    <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center">
      {item.applicationsCount}
    </span>
  )}
</button>
                )}

                  {/* КНОПКА ЗАВЕРШЕНИЯ ПРОЕКТА */}
  {item.status !== 'completed' && (
    <button
      onClick={(e) => {
        e.stopPropagation();
        handleCompleteProject(item._id, item.name || item.title);
      }}
      className="p-1.5 bg-green-500/20 text-green-400 rounded-lg hover:bg-green-500/30 transition"
      title="Завершить проект"
    >
      <CheckCircle size={12} />
    </button>
  )}
                <span className="text-white/40 group-hover:text-white/80 transition-colors">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </span>
              </div>
            </div>
              
              {/* Теги */}
              <div className="flex flex-wrap gap-1 mb-2">
                {item.tags?.slice(0, 2).map((tag: string, idx: number) => (
                  <span
                    key={idx}
                    className="px-2 py-0.5 bg-white/5 text-white/70 rounded text-xs border border-white/10"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
              
              {/* Метаданные */}
              <div className="flex items-center justify-between pt-2 border-t border-white/10">
                <div className="flex items-center gap-2">
                  {'membersCount' in item && (
                    <div className="flex items-center gap-1 text-white/40 text-xs">
                      <span>👥</span>
                      <span>{item.membersCount}</span>
                    </div>
                  )}
                  {'status' in item && (
                    <span className={`px-2 py-0.5 rounded text-xs bg-white/10 text-white/80 border border-white/10`}>
                      {item.status === 'active' ? 'Active' : 
                       item.status === 'completed' ? 'Completed' : 'In Progress'}
                    </span>
                  )}
                </div>
                <div className="text-xs text-white/40">
                  {new Date(item.createdAt).toLocaleDateString('en-US')}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    );
  };

  return (
    <div className="flex-1">
      {/* Заголовок и навигация */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="w-12 h-12 rounded-xl bg-white/5 p-0.5 border border-white/10">
                <div className="w-full h-full rounded-xl bg-black/80 flex items-center justify-center">
                  <span className="text-2xl text-white/80">✨</span>
                </div>
              </div>
              <div className="absolute -top-1 -right-1 w-6 h-6 rounded-full bg-white/20 flex items-center justify-center border border-white/10">
                <span className="text-xs font-bold text-white">{stats.total}</span>
              </div>
            </div>
            <div>
              <h1 className="text-xl font-bold text-white">My Creations</h1>
              <p className="text-white/50 text-sm mt-0.5">
                Centralized overview of all your activities
              </p>
            </div>
          </div>
          
          <button className="px-4 py-2 bg-white/10 border border-white/10 rounded-lg text-white/80 hover:text-white hover:border-white/20 transition-all duration-200 text-sm">
            Export Data
          </button>
        </div>
        
        {/* Вкладки */}
        <div className="flex gap-1 overflow-x-auto pb-2">
          {tabs.map((tab) => {
            const isActive = activeCreationTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveCreationTab(tab.id as any)}
                className={`px-4 py-2 rounded-lg text-sm whitespace-nowrap transition-all duration-200 flex items-center gap-1.5 ${
                  isActive 
                    ? `bg-white/10 text-white border border-white/20` 
                    : 'bg-white/5 text-white/60 hover:bg-white/10 border border-white/10'
                }`}
              >
                <span className="text-sm">{tab.icon}</span>
                {tab.label}
                {isActive && (
                  <div className="w-1.5 h-1.5 rounded-full bg-white animate-pulse"></div>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Контент */}
      {loading ? (
        <div className="flex justify-center items-center py-12">
          <div className="relative">
            <div className="w-16 h-16 border-4 border-white/5 rounded-full"></div>
            <div className="absolute top-0 left-0 w-16 h-16 border-4 border-white/30 rounded-full animate-spin border-t-transparent"></div>
          </div>
        </div>
      ) : (
        renderContent()
      )}

            {/* ДОБАВЬТЕ ЭТОТ БЛОК ПРЯМО ЗДЕСЬ */}
      {showApplicationsModal && selectedProjectId && (
        <ProjectApplications
          projectId={selectedProjectId}
          projectTitle={selectedProjectTitle}
          onClose={() => {
            setShowApplicationsModal(false);
            setSelectedProjectId(null);
          }}
        />
      )}

      {activeCreationTab === 'projects' && (
  <div className="flex gap-2 mb-4">
    <button
      onClick={() => setProjectFilter('all')}
      className={`px-3 py-1.5 rounded-lg text-sm transition ${
        projectFilter === 'all'
          ? 'bg-white/10 text-white border border-white/20'
          : 'bg-white/5 text-white/60 hover:bg-white/10 border border-white/10'
      }`}
    >
      Все проекты ({createdProjects.length})
    </button>
    <button
      onClick={() => setProjectFilter('active')}
      className={`px-3 py-1.5 rounded-lg text-sm transition ${
        projectFilter === 'active'
          ? 'bg-white/10 text-white border border-white/20'
          : 'bg-white/5 text-white/60 hover:bg-white/10 border border-white/10'
      }`}
    >
      Активные ({createdProjects.filter((p: any) => p.status === 'active').length})
    </button>
    <button
      onClick={() => setProjectFilter('completed')}
      className={`px-3 py-1.5 rounded-lg text-sm transition ${
        projectFilter === 'completed'
          ? 'bg-white/10 text-white border border-white/20'
          : 'bg-white/5 text-white/60 hover:bg-white/10 border border-white/10'
      }`}
    >
      Завершенные ({createdProjects.filter((p: any) => p.status === 'completed').length})
    </button>
  </div>
)}

      {/* Модальное окно проекта */}
      {showProjectModal && (
        <ProjectViewModal
          projectId={showProjectModal}
          onClose={() => setShowProjectModal(null)}
          isOwner={true} // В разделе "My Creations" все проекты принадлежат пользователю
        />
      )}

    </div>
  );
};

export default CreatedByMe;