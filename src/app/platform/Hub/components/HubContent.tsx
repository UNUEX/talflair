// platform/Hub/components/HubContent.tsx
"use client";

import { useRouter } from 'next/navigation';
import { MessageSquare, CheckCircle } from 'lucide-react';
import toast from 'react-hot-toast';
import { useState } from 'react';
import ProjectViewModal from './ProjectViewModal'; 

interface HubContentProps {
  activeTab: 'teams' | 'initiatives' | 'projects';
  activeData: any[];
  loading: boolean;
  onRefresh: () => void;
  userId?: string | null;
}

const HubContent: React.FC<HubContentProps> = ({
  activeTab,
  activeData,
  loading,
  onRefresh,
  userId 
}) => {
  const router = useRouter();
  const [projectFilter, setProjectFilter] = useState<'all' | 'active' | 'completed'>('all');
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null); 

  // Удалите или закомментируйте старую функцию getActiveData, 
  // так как данные уже приходят через activeData
  
  // const getActiveData = () => {
  //   let data;
  //   
  //   switch (activeTab) {
  //     case 'teams': data = teams; break;
  //     case 'initiatives': data = [...events, ...communities]; break;
  //     case 'projects': 
  //       data = projects;
  //       if (projectFilter === 'active') {
  //         data = projects.filter((p: any) => p.status === 'active');
  //       } else if (projectFilter === 'completed') {
  //         data = projects.filter((p: any) => p.status === 'completed');
  //       }
  //       break;
  //     default: data = [];
  //   }
  //   
  //   return data;
  // };

  // Фильтруем данные только для вкладки проектов
  const filteredData = activeTab === 'projects' 
    ? activeData.filter((item) => {
        if (projectFilter === 'all') return true;
        return item.status === projectFilter;
      })
    : activeData;

  const handleCompleteProject = async (projectId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    
    // Получаем данные проекта для отображения в confirm
    const project = filteredData.find(p => p._id === projectId);
    if (!project) return;
    
    const confirmMessage = `
Завершить проект "${project.title}"?

• Команда: ${project.teamMembers?.length || 1}/${project.teamSize?.needed || 1}
• Заявок: ${project.applicationsCount || 0}
• Статус: ${project.status}

После завершения:
- Проект будет перемещен в завершенные
- Новые заявки приниматься не будут
- Участники получат уведомление

Вы уверены?
    `.trim();
    
    if (!confirm(confirmMessage)) {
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
        
        // Если активен фильтр "active", обновляем данные
        if (projectFilter === 'active') {
          onRefresh();
        } else {
          // Иначе просто обновляем состояние
          setProjectFilter('all'); // Переключаем на все проекты
          setTimeout(() => onRefresh(), 500); // Задержка для обновления
        }
      } else {
        const error = await response.json();
        toast.error(error.message || 'Ошибка завершения проекта');
      }
    } catch (error) {
      console.error('Ошибка завершения проекта:', error);
      toast.error('Ошибка завершения проекта');
    }
  };

  const getIcon = () => {
    switch (activeTab) {
      case 'teams': return '👥';
      case 'initiatives': return '🎯';
      case 'projects': return '🚀';
      default: return '';
    }
  };

  const getTitle = () => {
    switch (activeTab) {
      case 'teams': return 'My Teams';
      case 'initiatives': return 'My Initiatives';
      case 'projects': return 'My Projects';
      default: return '';
    }
  };

  const getCreateHandler = () => {
    switch (activeTab) {
      case 'teams': return () => router.push('/store/team/create');
      case 'initiatives': return () => router.push('/store/events/create');
      case 'projects': return () => router.push('/store/services/create');
      default: return () => {};
    }
  };

  const getViewHandler = (item: any) => {
    switch (activeTab) {
      case 'teams': return () => router.push(`/store/team/${item._id}`);
      case 'initiatives': return () => {
        if (item.startDate) {
          router.push(`/store/events/${item._id}`);
        } else {
          router.push(`/store/community/${item._id}`);
        }
      };
      case 'projects': return () => setSelectedProjectId(item._id);
      default: return () => {};
    }
  };

  const getEmptyStateMessage = () => {
    switch (activeTab) {
      case 'teams': return 'Create your first team for collaboration';
      case 'initiatives': return 'Organize your first event or community';
      case 'projects': return 'Start a new project and find a team';
      default: return '';
    }
  };

  const getItemType = () => {
    switch (activeTab) {
      case 'teams': return 'team';
      case 'initiatives': return 'initiative';
      case 'projects': return 'project';
      default: return '';
    }
  };

  const getStatusClass = (status: string) => {
    if (status === 'completed') return 'bg-white/10 text-white/80 border border-white/20';
    if (status === 'active') return 'bg-white/10 text-white/80 border border-white/20';
    if (status === 'recruiting') return 'bg-white/10 text-white/80 border border-white/20';
    return 'bg-white/5 text-white/50 border border-white/10';
  };

  const getStatusText = (status: string) => {
    if (status === 'completed') return 'Completed';
    if (status === 'active') return 'Active';
    if (status === 'recruiting') return 'Recruiting';
    return status;
  };

  return (
     <>
    <main className="flex-1 p-6 overflow-auto">
      {/* Заголовок раздела */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center">
              <span className="text-lg text-white/80">{getIcon()}</span>
            </div>
            <div>
              <h2 className="font-bold text-white text-xl">{getTitle()}</h2>
              <p className="text-white/50 text-sm mt-1">
                {filteredData.length} {filteredData.length === 1 ? 'item' : 'items'}
              </p>
            </div>
          </div>
        </div>
        
        <button
          onClick={getCreateHandler()}
          className="bg-white/10 text-white px-5 py-2.5 rounded-xl text-sm font-medium hover:bg-white/20 transition-all duration-200 flex items-center gap-2 border border-white/10"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          Create
        </button>
      </div>

      {/* Фильтры для проектов */}
      {activeTab === 'projects' && (
        <div className="flex gap-2 mb-6">
          <button
            onClick={() => setProjectFilter('all')}
            className={`px-4 py-2 rounded-lg transition ${
              projectFilter === 'all'
                ? 'bg-white/10 text-white border border-white/20'
                : 'bg-white/5 text-white/60 hover:bg-white/10 border border-white/10'
            }`}
          >
            Все проекты ({activeData.filter(p => p.status !== 'completed').length})
          </button>
          <button
            onClick={() => setProjectFilter('active')}
            className={`px-4 py-2 rounded-lg transition ${
              projectFilter === 'active'
                ? 'bg-white/10 text-white border border-white/20'
                : 'bg-white/5 text-white/60 hover:bg-white/10 border border-white/10'
            }`}
          >
            Активные ({activeData.filter((p: any) => p.status === 'active').length})
          </button>
          <button
            onClick={() => setProjectFilter('completed')}
            className={`px-4 py-2 rounded-lg transition ${
              projectFilter === 'completed'
                ? 'bg-white/10 text-white border border-white/20'
                : 'bg-white/5 text-white/60 hover:bg-white/10 border border-white/10'
            }`}
          >
            Завершенные ({activeData.filter((p: any) => p.status === 'completed').length})
          </button>
        </div>
      )}

      {/* Контент */}
      {loading ? (
        <div className="flex items-center justify-center py-12">
          <div className="text-center">
            <div className="relative">
              <div className="w-16 h-16 border-4 border-white/5 rounded-full"></div>
              <div className="absolute top-0 left-0 w-16 h-16 border-4 border-white/30 rounded-full animate-spin border-t-transparent"></div>
            </div>
            <p className="mt-4 text-white/50 text-sm">Loading data...</p>
          </div>
        </div>
      ) : filteredData.length === 0 ? (
        <div className="bg-white/5 rounded-2xl border border-white/10 p-8 text-center">
          <div className="w-20 h-20 rounded-full bg-white/5 border border-white/10 flex items-center justify-center mx-auto mb-4 text-2xl">
            {getIcon()}
          </div>
          <h3 className="font-bold text-white text-lg mb-3">Nothing yet</h3>
          <p className="text-white/50 text-sm mb-6 max-w-md mx-auto">
            {getEmptyStateMessage()}
          </p>
          <button
            onClick={getCreateHandler()}
            className="bg-white/10 text-white px-6 py-3 rounded-xl text-sm font-medium hover:bg-white/20 transition-all duration-200 inline-flex items-center gap-2 border border-white/10"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            Create first {getItemType()}
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredData.map((item) => (
            <div
              key={item._id}
              onClick={getViewHandler(item)}
              className="group bg-white/5 rounded-xl border border-white/10 p-4 cursor-pointer hover:border-white/20 hover:shadow-xl hover:shadow-white/5 transition-all duration-300"
            >
              {/* Верхняя часть с заголовком */}
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <h3 className="font-bold text-white text-sm mb-1.5 truncate">{item.name || item.title}</h3>
                  <p className="text-white/50 text-xs line-clamp-2">{item.description}</p>
                </div>
                <div className="text-white/30 group-hover:text-white/80 transition-colors">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </div>
              
              {/* Теги и скиллы */}
              <div className="flex flex-wrap gap-1.5 mb-3">
                {item.tags?.slice(0, 3).map((tag: string, idx: number) => (
                  <span
                    key={idx}
                    className="px-2 py-1 bg-white/5 text-white/70 rounded-lg text-xs border border-white/10"
                  >
                    #{tag}
                  </span>
                ))}
                {item.skills?.slice(0, 3).map((skill: string, idx: number) => (
                  <span
                    key={idx}
                    className="px-2 py-1 bg-white/10 text-white/80 rounded-lg text-xs border border-white/20"
                  >
                    {skill}
                  </span>
                ))}
              </div>
              
              {/* Нижняя часть с метаданными */}
              <div className="flex items-center justify-between text-xs pt-3 border-t border-white/10">
                <div className="flex items-center gap-3">
                  {'applicationsCount' in item && item.applicationsCount > 0 && (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        router.push(`/store/services/${item._id}/applications`);
                      }}
                      className="px-2 py-1 bg-blue-500/20 text-blue-400 rounded text-xs hover:bg-blue-500/30 transition flex items-center gap-1"
                    >
                      <MessageSquare size={10} />
                      {item.applicationsCount} заявок
                    </button>
                  )}

                  {activeTab === 'projects' && item.ownerId === userId && item.status !== 'completed' && (
                    <button
                      onClick={(e) => handleCompleteProject(item._id, e)}
                      className="px-2 py-1 bg-green-500/20 text-green-400 rounded text-xs hover:bg-green-500/30 transition flex items-center gap-1"
                      title="Завершить проект"
                    >
                      <CheckCircle size={10} />
                      Завершить
                    </button>
                  )}
                  {'membersCount' in item && (
                    <div className="flex items-center gap-1 text-white/50">
                      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5 0a4 4 0 11-8 0 4 4 0 018 0z" />
                      </svg>
                      <span>{item.membersCount}</span>
                    </div>
                  )}
                  {'projectsCount' in item && (
                    <div className="flex items-center gap-1 text-white/50">
                      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                      </svg>
                      <span>{item.projectsCount}</span>
                    </div>
                  )}
                  {'format' in item && (
                    <span className={`px-2 py-0.5 rounded-lg text-xs ${item.format === 'online' ? 'bg-white/10 text-white/80 border border-white/20' : 'bg-white/10 text-white/80 border border-white/20'}`}>
                      {item.format === 'online' ? 'Online' : 'Offline'}
                    </span>
                  )}
                  {'status' in item && (
                    <span className={`px-2 py-0.5 rounded-lg text-xs ${getStatusClass(item.status)}`}>
                      {getStatusText(item.status)}
                    </span>
                  )}
                </div>
                
                <div className="text-white/30 text-xs">
                  {new Date(item.createdAt).toLocaleDateString('en-US')}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </main>
          {/* Добавляем модальное окно */}
      {selectedProjectId && (
        <ProjectViewModal
          projectId={selectedProjectId}
          onClose={() => setSelectedProjectId(null)}
          isOwner={activeData.find(p => p._id === selectedProjectId)?.ownerId === userId}
        />
      )}
    </>
  );
};

export default HubContent;