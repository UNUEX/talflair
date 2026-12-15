// platform/Hub/components/ProjectViewModal.tsx
"use client";
import React, { useState, useEffect } from 'react';
import { 
  X, Users, MapPin, Clock, DollarSign, 
  Briefcase, Star, MessageSquare, Share2, 
  Heart, CheckCircle, Calendar, Zap, 
  ExternalLink, Mail, Loader2, User
} from 'lucide-react';
import toast from 'react-hot-toast';
import { useRouter } from 'next/navigation';

interface TeamMember {
  _id: string;
  userId: string;
  name: string;
  role: string;
  joinedAt: string;
  userDetails?: {
    _id: string;
    name: string;
    avatar?: string;
    email?: string;
    userType?: string;
    rating?: number;
  };
}

interface Project {
  _id: string;
  title: string;
  description: string;
  type: string;
  status: string;
  teamSize: { current: number; needed: number };
  timeline: string;
  compensation: string;
  skills: string[];
  location: string;
  createdAt: string;
  postedBy: {
    name: string;
    avatar: string;
    rating: number;
    totalProjects: number;
    completedProjects: number;
  };
  ownerId: string;
  ownerType: string;
  applications: any[];
  teamMembers: TeamMember[];
  applicationsCount: number;
  urgency: string;
}

interface ProjectViewModalProps {
  projectId: string | null;
  onClose: () => void;
  isOwner?: boolean;
}

const ProjectViewModal: React.FC<ProjectViewModalProps> = ({ 
  projectId, 
  onClose,
  isOwner = false 
}) => {
  const router = useRouter();
  const [project, setProject] = useState<Project | null>(null);
  const [loading, setLoading] = useState(true);
  const [applied, setApplied] = useState(false);
  const [showApplications, setShowApplications] = useState(false);
  const [applications, setApplications] = useState<any[]>([]);
  const [teamMembers, setTeamMembers] = useState<TeamMember[]>([]);
  const [loadingMembers, setLoadingMembers] = useState(false);

  // Загрузка данных проекта
  useEffect(() => {
    if (projectId) {
      loadProject();
      checkApplication();
      loadTeamMembers();
    }
  }, [projectId]);

  const loadProject = async () => {
    try {
      setLoading(true);
      const response = await fetch(`http://localhost:5000/api/projects/${projectId}`, {
        credentials: 'include',
      });
      
      if (response.ok) {
        const data = await response.json();
        setProject(data);
      }
    } catch (error) {
      console.error('Ошибка загрузки проекта:', error);
      toast.error('Не удалось загрузить проект');
    } finally {
      setLoading(false);
    }
  };

  // Загрузка реальных данных членов команды
  const loadTeamMembers = async () => {
    try {
      setLoadingMembers(true);
      const response = await fetch(
        `http://localhost:5000/api/projects/${projectId}/team-members`,
        { credentials: 'include' }
      );
      
      if (response.ok) {
        const data = await response.json();
        setTeamMembers(data.teamMembers || []);
      } else {
        // Если отдельный эндпоинт недоступен, пробуем получить из данных проекта
        const projectResponse = await fetch(`http://localhost:5000/api/projects/${projectId}`, {
          credentials: 'include',
        });
        
        if (projectResponse.ok) {
          const projectData = await projectResponse.json();
          if (projectData.teamMembers && Array.isArray(projectData.teamMembers)) {
            // Для каждого члена команды загружаем детали пользователя
            const membersWithDetails = await Promise.all(
              projectData.teamMembers.map(async (member: any) => {
                try {
                  const userResponse = await fetch(
                    `http://localhost:5000/api/users/${member.userId}`,
                    { credentials: 'include' }
                  );
                  
                  if (userResponse.ok) {
                    const userData = await userResponse.json();
                    return {
                      ...member,
                      userDetails: userData
                    };
                  }
                } catch (error) {
                  console.error(`Ошибка загрузки пользователя ${member.userId}:`, error);
                }
                return member;
              })
            );
            setTeamMembers(membersWithDetails);
          }
        }
      }
    } catch (error) {
      console.error('Ошибка загрузки членов команды:', error);
    } finally {
      setLoadingMembers(false);
    }
  };

  const checkApplication = async () => {
    try {
      const response = await fetch(
        `http://localhost:5000/api/projects/${projectId}/check-application`,
        { credentials: 'include' }
      );
      if (response.ok) {
        const data = await response.json();
        setApplied(data.applied || false);
      }
    } catch (error) {
      console.error('Ошибка проверки заявки:', error);
    }
  };

  const handleApply = async () => {
    try {
      const message = window.prompt('Введите сообщение для создателя проекта:', 
        'Хочу участвовать в проекте!');
      
      if (message === null) return;

      const response = await fetch(`http://localhost:5000/api/projects/${projectId}/apply`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ message })
      });

      if (response.ok) {
        setApplied(true);
        toast.success('Заявка отправлена!');
        loadProject();
      } else {
        const error = await response.json();
        toast.error(error.message || 'Ошибка отправки заявки');
      }
    } catch (error) {
      console.error('Ошибка отправки заявки:', error);
      toast.error('Ошибка отправки заявки');
    }
  };

  const handleCompleteProject = async () => {
    if (!confirm('Вы уверены, что хотите завершить проект?')) return;
    
    try {
      const response = await fetch(`http://localhost:5000/api/projects/${projectId}/complete`, {
        method: 'PUT',
        credentials: 'include',
      });

      if (response.ok) {
        toast.success('Проект завершён!');
        loadProject();
      } else {
        const error = await response.json();
        toast.error(error.message || 'Ошибка завершения проекта');
      }
    } catch (error) {
      console.error('Ошибка завершения проекта:', error);
      toast.error('Ошибка завершения проекта');
    }
  };

  const loadApplications = async () => {
    try {
      const response = await fetch(
        `http://localhost:5000/api/projects/${projectId}/applications`,
        { credentials: 'include' }
      );
      
      if (response.ok) {
        const data = await response.json();
        setApplications(data.applications || []);
      }
    } catch (error) {
      console.error('Ошибка загрузки заявок:', error);
      toast.error('Не удалось загрузить заявки');
    }
  };

  const handleReviewApplication = async (appId: string, status: 'accepted' | 'rejected') => {
    const reviewMessage = window.prompt(
      status === 'accepted' 
        ? 'Добавьте сообщение (необязательно):'
        : 'Укажите причину отклонения:'
    );

    try {
      const response = await fetch(
        `http://localhost:5000/api/projects/${projectId}/applications/${appId}/review`,
        {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          credentials: 'include',
          body: JSON.stringify({ status, reviewMessage: reviewMessage || '' })
        }
      );

      if (response.ok) {
        toast.success(status === 'accepted' ? 'Заявка принята!' : 'Заявка отклонена');
        loadApplications();
        loadProject();
        loadTeamMembers(); // Обновляем список участников
      }
    } catch (error) {
      console.error('Ошибка обработки заявки:', error);
      toast.error('Ошибка обработки заявки');
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('ru-RU', { 
      day: 'numeric', 
      month: 'short', 
      year: 'numeric' 
    });
  };

  const formatRole = (role: string) => {
    const roles: Record<string, string> = {
      'admin': 'Администратор',
      'owner': 'Создатель',
      'member': 'Участник',
      'moderator': 'Модератор',
      'developer': 'Разработчик',
      'designer': 'Дизайнер',
      'manager': 'Менеджер',
      'analyst': 'Аналитик',
      'default': 'Участник'
    };
    return roles[role] || role;
  };

  // Функция для получения имени участника
  const getMemberName = (member: TeamMember) => {
    if (member.userDetails?.name) return member.userDetails.name;
    if (member.name) return member.name;
    return `Участник ${member.userId.slice(-6)}`;
  };

  // Функция для получения аватара
  const getMemberAvatar = (member: TeamMember) => {
    if (member.userDetails?.avatar) return member.userDetails.avatar;
    return getMemberName(member).charAt(0).toUpperCase();
  };

  if (!projectId) return null;

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-black border border-white/10 rounded-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        {/* Заголовок */}
        <div className="sticky top-0 bg-black/95 border-b border-white/10 p-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-bold text-white text-xl">Просмотр проекта</h3>
              <p className="text-white/50 text-sm mt-1">
                ID: {projectId.slice(-8)}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => router.push(`/store/services/${projectId}`)}
                className="p-2 hover:bg-white/10 rounded-lg transition text-white/60 hover:text-white"
                title="Открыть на отдельной странице"
              >
                <ExternalLink size={16} />
              </button>
              <button
                onClick={onClose}
                className="p-2 hover:bg-white/10 rounded-lg transition text-white/60 hover:text-white"
              >
                <X size={20} />
              </button>
            </div>
          </div>
        </div>

        {/* Контент */}
        <div className="p-6">
          {loading ? (
            <div className="flex justify-center items-center py-12">
              <Loader2 className="w-8 h-8 animate-spin text-white" />
            </div>
          ) : project ? (
            <div className="space-y-6">
              {/* Основная информация */}
              <div className="bg-white/5 rounded-lg border border-white/10 p-4">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h2 className="font-bold text-white text-2xl mb-2">{project.title}</h2>
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="px-2 py-1 bg-white/10 text-white/80 rounded text-sm">
                        {project.type}
                      </span>
                      <span className="px-2 py-1 bg-white/10 text-white/80 rounded text-sm">
                        {project.status === 'active' ? 'Активный' : 'Завершён'}
                      </span>
                      <span className="px-2 py-1 bg-white/10 text-white/80 rounded text-sm">
                        {project.location === 'remote' ? 'Удалённо' : 
                         project.location === 'hybrid' ? 'Гибрид' : 'Офис'}
                      </span>
                    </div>
                  </div>
                  
                  <div className="text-right">
                    <div className="text-lg font-bold text-white mb-1">
                      {project.compensation}
                    </div>
                    <div className="text-sm text-white/50">
                      Создан: {formatDate(project.createdAt)}
                    </div>
                  </div>
                </div>

                <p className="text-white/70 mb-4">{project.description}</p>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                  <div className="bg-white/5 rounded p-3">
                    <div className="flex items-center gap-2 text-white/50 text-sm mb-1">
                      <Users size={14} />
                      Команда
                    </div>
                    <div className="text-white font-bold">
                      {teamMembers.length || project.teamSize.current}/{project.teamSize.needed}
                    </div>
                  </div>
                  <div className="bg-white/5 rounded p-3">
                    <div className="flex items-center gap-2 text-white/50 text-sm mb-1">
                      <Calendar size={14} />
                      Сроки
                    </div>
                    <div className="text-white font-bold">{project.timeline}</div>
                  </div>
                  <div className="bg-white/5 rounded p-3">
                    <div className="flex items-center gap-2 text-white/50 text-sm mb-1">
                      <Zap size={14} />
                      Срочность
                    </div>
                    <div className={`font-bold ${
                      project.urgency === 'high' ? 'text-red-400' :
                      project.urgency === 'medium' ? 'text-yellow-400' : 'text-blue-400'
                    }`}>
                      {project.urgency === 'high' ? 'Высокая' : 
                       project.urgency === 'medium' ? 'Средняя' : 'Низкая'}
                    </div>
                  </div>
                  <div className="bg-white/5 rounded p-3">
                    <div className="flex items-center gap-2 text-white/50 text-sm mb-1">
                      <MessageSquare size={14} />
                      Заявки
                    </div>
                    <div className="text-white font-bold">{project.applicationsCount}</div>
                  </div>
                </div>

                {/* Навыки */}
                <div className="mb-4">
                  <h4 className="font-bold text-white mb-2">Требуемые навыки:</h4>
                  <div className="flex flex-wrap gap-2">
                    {project.skills.map((skill, idx) => (
                      <span 
                        key={idx} 
                        className="px-3 py-1 bg-white/10 text-white/80 rounded-full text-sm border border-white/20"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Автор проекта */}
                <div className="bg-white/5 rounded p-4">
                  <h4 className="font-bold text-white mb-3">Создатель проекта</h4>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-600 to-blue-500 border border-blue-400/30 flex items-center justify-center text-white font-bold">
                      {project.postedBy.name.charAt(0)}
                    </div>
                    <div>
                      <div className="font-bold text-white">{project.postedBy.name}</div>
                      <div className="text-white/50 text-sm flex items-center gap-2">
                        <Star size={12} className="text-yellow-400 fill-yellow-400" />
                        {project.postedBy.rating.toFixed(1)} • {project.postedBy.totalProjects} проектов
                        <span className="text-green-400 text-xs">
                          ({project.postedBy.completedProjects} завершено)
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Команда с реальными именами */}
              <div className="bg-white/5 rounded-lg border border-white/10 p-4">
                <div className="flex items-center justify-between mb-4">
                  <h4 className="font-bold text-white">Участники команды</h4>
                  <div className="text-white/50 text-sm">
                    {teamMembers.length || project.teamSize.current} из {project.teamSize.needed}
                  </div>
                </div>

                {loadingMembers ? (
                  <div className="flex justify-center items-center py-8">
                    <Loader2 className="w-6 h-6 animate-spin text-white/50" />
                  </div>
                ) : teamMembers.length > 0 ? (
                  <div className="space-y-3">
                    {/* Владелец/создатель */}
                    <div className="flex items-center gap-3 p-3 bg-blue-500/10 rounded-lg border border-blue-500/20">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-600 to-blue-500 flex items-center justify-center text-white font-bold text-sm">
                        {project.postedBy.name.charAt(0)}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <div>
                            <div className="font-bold text-white text-sm">{project.postedBy.name}</div>
                            <div className="text-blue-400 text-xs">Создатель проекта</div>
                          </div>
                          <div className="text-white/40 text-xs">
                            {formatDate(project.createdAt)}
                          </div>
                        </div>
                        <div className="text-white/50 text-xs mt-1 flex items-center gap-2">
                          <Star size={10} className="text-yellow-400 fill-yellow-400" />
                          Рейтинг: {project.postedBy.rating.toFixed(1)}
                          <span className="text-white/30">•</span>
                          Проектов: {project.postedBy.totalProjects}
                        </div>
                      </div>
                    </div>

                    {/* Остальные участники */}
                    {teamMembers
                      .filter(member => member.userId !== project.ownerId)
                      .map((member, index) => (
                        <div key={member._id || index} className="flex items-center gap-3 p-3 bg-white/5 rounded-lg hover:bg-white/10 transition border border-white/10">
                          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-600 to-purple-500 flex items-center justify-center text-white font-bold text-sm">
                            {getMemberAvatar(member)}
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center justify-between">
                              <div>
                                <div className="font-bold text-white text-sm">
                                  {getMemberName(member)}
                                </div>
                                <div className="text-white/60 text-xs">
                                  {formatRole(member.role)}
                                </div>
                              </div>
                              <div className="text-white/40 text-xs">
                                {formatDate(member.joinedAt)}
                              </div>
                            </div>
                            
                            {/* Дополнительная информация, если есть */}
                            {member.userDetails && (
                              <div className="text-white/50 text-xs mt-1 flex items-center gap-3">
                                {member.userDetails.userType && (
                                  <span className="px-1.5 py-0.5 bg-white/10 rounded text-xs">
                                    {member.userDetails.userType}
                                  </span>
                                )}
                                {member.userDetails.rating && (
                                  <span className="flex items-center gap-1">
                                    <Star size={10} className="text-yellow-400 fill-yellow-400" />
                                    {member.userDetails.rating.toFixed(1)}
                                  </span>
                                )}
                                {member.userDetails.email && (
                    <button 
                onClick={() => {
                  if (member.userDetails?.email) {
                    window.location.href = `mailto:${member.userDetails.email}`;
                  }
                }}
                className="text-blue-400 hover:text-blue-300 transition"
                disabled={!member.userDetails.email}
              >
                <Mail size={10} />
              </button>
                                )}
                              </div>
                            )}
                          </div>
                        </div>
                      ))}

                    {/* Свободные места */}
                    {teamMembers.length < project.teamSize.needed && (
                      <div className="p-4 text-center border border-dashed border-white/20 rounded-lg">
                        <Users className="w-8 h-8 text-white/30 mx-auto mb-2" />
                        <p className="text-white/50 text-sm">
                          {project.teamSize.needed - teamMembers.length} свободных мест
                        </p>
                        {!applied && !isOwner && (
                          <button
                            onClick={handleApply}
                            className="mt-2 px-4 py-2 bg-blue-500/20 text-blue-400 rounded-lg text-sm hover:bg-blue-500/30 transition"
                          >
                            Подать заявку
                          </button>
                        )}
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <Users className="w-12 h-12 text-white/20 mx-auto mb-3" />
                    <p className="text-white/50 text-sm mb-4">
                      Пока нет участников кроме создателя
                    </p>
                    {!isOwner && !applied && (
                      <button
                        onClick={handleApply}
                        className="px-4 py-2 bg-gradient-to-r from-blue-600 to-blue-500 text-white rounded-lg font-bold hover:from-blue-500 hover:to-blue-400 transition"
                      >
                        Стать первым участником
                      </button>
                    )}
                    {isOwner && (
                      <button
                        onClick={loadApplications}
                        className="px-4 py-2 bg-white/10 text-white rounded-lg hover:bg-white/20 transition"
                      >
                        Пригласить участников
                      </button>
                    )}
                  </div>
                )}
              </div>

              {/* Действия */}
              <div className="bg-white/5 rounded-lg border border-white/10 p-4">
                <h4 className="font-bold text-white mb-4">Действия</h4>
                <div className="flex flex-wrap gap-3">
                  {isOwner ? (
                    <>
                      <button
                        onClick={() => setShowApplications(!showApplications)}
                        className="px-4 py-2 bg-blue-500/20 text-blue-400 rounded-lg hover:bg-blue-500/30 transition flex items-center gap-2 border border-blue-500/30"
                      >
                        <MessageSquare size={16} />
                        Заявки ({project.applicationsCount})
                      </button>
                      {project.status !== 'completed' && (
                        <button
                          onClick={handleCompleteProject}
                          className="px-4 py-2 bg-green-500/20 text-green-400 rounded-lg hover:bg-green-500/30 transition flex items-center gap-2 border border-green-500/30"
                        >
                          <CheckCircle size={16} />
                          Завершить проект
                        </button>
                      )}
                      <button className="px-4 py-2 bg-white/10 text-white rounded-lg hover:bg-white/20 transition flex items-center gap-2 border border-white/20">
                        <Share2 size={16} />
                        Поделиться
                      </button>
                    </>
                  ) : (
                    <>
                      {!applied ? (
                        <button
                          onClick={handleApply}
                          className="px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-500 text-white rounded-lg font-bold hover:from-blue-500 hover:to-blue-400 transition flex items-center gap-2"
                        >
                          <MessageSquare size={18} />
                          Подать заявку
                        </button>
                      ) : (
                        <button
                          disabled
                          className="px-6 py-3 bg-white/10 text-white/60 rounded-lg font-bold cursor-not-allowed flex items-center gap-2"
                        >
                          <CheckCircle size={18} />
                          Заявка отправлена
                        </button>
                      )}
                      <button className="px-4 py-3 bg-white/10 text-white rounded-lg hover:bg-white/20 transition flex items-center gap-2 border border-white/20">
                        <Heart size={18} />
                        В избранное
                      </button>
                      <button className="px-4 py-3 bg-white/10 text-white rounded-lg hover:bg-white/20 transition flex items-center gap-2 border border-white/20">
                        <Mail size={18} />
                        Написать
                      </button>
                    </>
                  )}
                </div>
              </div>

              {/* Заявки (для владельца) */}
              {isOwner && showApplications && (
                <div className="bg-white/5 rounded-lg border border-white/10 p-4">
                  <h4 className="font-bold text-white mb-4">Заявки на участие</h4>
                  {applications.length === 0 ? (
                    <div className="text-center py-6">
                      <MessageSquare size={24} className="text-white/30 mx-auto mb-2" />
                      <p className="text-white/50">Пока нет заявок</p>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {applications.map((app) => (
                        <div key={app._id} className="bg-white/5 rounded p-3">
                          <div className="flex items-center justify-between mb-2">
                            <div className="flex items-center gap-2">
                              <div className="w-8 h-8 rounded-full bg-white/10 border border-white/20 flex items-center justify-center">
                                <span className="text-xs text-white/80">
                                  {app.userName?.charAt(0) || '?'}
                                </span>
                              </div>
                              <div>
                                <div className="font-bold text-white text-sm">{app.userName}</div>
                                <div className="text-white/50 text-xs">
                                  Подана: {formatDate(app.appliedAt)}
                                </div>
                              </div>
                            </div>
                            
                            <div className="flex gap-2">
                              <button
                                onClick={() => handleReviewApplication(app._id, 'accepted')}
                                className="px-2 py-1 bg-green-500/20 text-green-400 rounded text-xs hover:bg-green-500/30 transition border border-green-500/30"
                              >
                                Принять
                              </button>
                              <button
                                onClick={() => handleReviewApplication(app._id, 'rejected')}
                                className="px-2 py-1 bg-red-500/20 text-red-400 rounded text-xs hover:bg-red-500/30 transition border border-red-500/30"
                              >
                                Отклонить
                              </button>
                            </div>
                          </div>
                          
                          {app.message && (
                            <div className="text-white/70 text-sm italic mt-2 pl-10">
                              "{app.message}"
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          ) : (
            <div className="text-center py-12">
              <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mx-auto mb-4">
                <X size={24} className="text-white/30" />
              </div>
              <h4 className="font-bold text-white text-lg mb-2">Проект не найден</h4>
              <p className="text-white/50 text-sm">
                Проект мог быть удалён или у вас нет доступа
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProjectViewModal;