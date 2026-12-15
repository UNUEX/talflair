// platform/Hub/components/ApplicationsPage.tsx
"use client";
import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { 
  EnvelopeIcon, 
  FolderIcon, 
  UserGroupIcon, 
  CalendarIcon,
  CheckCircleIcon,
  ClockIcon,
  XCircleIcon,
  MagnifyingGlassIcon,
  ChevronRightIcon,
  XMarkIcon,
  InboxIcon,
  UserIcon,
  BriefcaseIcon,
  UsersIcon,
  BellIcon
} from '@heroicons/react/24/outline';
import { CheckCircle, XCircle, MessageSquare, ExternalLink, Users, Bell, Calendar } from 'lucide-react';
import toast from 'react-hot-toast';

interface Application {
  _id: string;
  projectId: string;
  projectTitle: string;
  projectDescription: string;
  projectStatus: string;
  application: {
    status: 'pending' | 'accepted' | 'rejected';
    appliedAt: string;
    message?: string;
    reviewedAt?: string;
    reviewMessage?: string;
  };
  project: {
    _id: string;
    title: string;
    description: string;
    type: string;
    status: string;
    teamSize: { current: number; needed: number };
    compensation: string;
    location: string;
    ownerId: string;
    skills: string[];
    applicationsCount: number;
    createdAt: string;
    postedBy: {
      name: string;
      avatar: string;
      rating: number;
      totalProjects: number;
      completedProjects: number;
    };
  };
}

interface IncomingApplication {
  _id: string;
  userId: string;
  userName: string;
  userAvatar: string;
  userType: string;
  message?: string;
  status: 'pending' | 'accepted' | 'rejected';
  appliedAt: string;
  reviewedAt?: string;
  reviewMessage?: string;
  project: {
    _id: string;
    title: string;
    description: string;
    status: string;
    teamSize: {
      current: number;
      needed: number;
    };
  };
}

interface TeamApplication {
  _id: string;
  teamId: string;
  team: {
    _id: string;
    name: string;
    description: string;
    category: string;
    location: string;
    membersCount: number;
  };
  message: string;
  status: 'pending' | 'accepted' | 'rejected' | 'withdrawn';
  appliedAt: string;
  reviewedAt?: string;
  reviewMessage?: string;
}

interface IncomingTeamApplication {
  _id: string;
  userId: string;
  userName: string;
  userEmail: string;
  userType: string;
  message: string;
  status: 'pending' | 'accepted' | 'rejected' | 'withdrawn';
  appliedAt: string;
  reviewedAt?: string;
  reviewMessage?: string;
  team: {
    _id: string;
    name: string;
    description: string;
    category: string;
    location: string;
    membersCount: number;
  };
}

interface EventInvitation {
  _id: string;
  eventId: string;
  eventName: string;
  eventDescription: string;
  eventDate: string;
  eventLocation: string;
  organizerName: string;
  organizerAvatar: string;
  status: 'pending' | 'accepted' | 'declined';
  invitedAt: string;
  message?: string;
}

interface ApplicationsPageProps {
  applications: Application[];
  loading: boolean;
}




interface EventApplication {
  _id: string;
  eventId: string;
  eventTitle: string;
  eventDescription: string;
  eventStartDate: string;
  eventEndDate: string;
  eventFormat: string;
  eventLocation: string;
  eventCoverImage: string;
  organizer: {
    name: string;
    companyName: string;
    email: string;
    avatar: string;
  };
  message: string;
  status: 'pending' | 'accepted' | 'rejected' | 'withdrawn';
  appliedAt: string;
  reviewedAt?: string;
  reviewMessage?: string;
}

interface IncomingEventApplication {
  _id: string;
  eventId: string;
  eventTitle: string;
  eventDescription: string;
  userId: string;
  userName: string;
  userEmail: string;
  userAvatar: string;
  message: string;
  experience: string;
  skills: string[];
  portfolioLink: string;
  status: 'pending' | 'accepted' | 'rejected' | 'withdrawn';
  appliedAt: string;
  reviewedAt?: string;
  reviewMessage?: string;
}

const ApplicationsPage: React.FC<ApplicationsPageProps> = ({ applications, loading }) => {
  const router = useRouter();
  const [activeMainTab, setActiveMainTab] = useState<'projects' | 'teams' | 'events'>('projects');
  const [activeProjectTab, setActiveProjectTab] = useState<'sent' | 'received'>('sent');
  const [activeTeamTab, setActiveTeamTab] = useState<'sent' | 'received'>('sent');
  const [statusFilter, setStatusFilter] = useState<'all' | 'pending' | 'accepted' | 'rejected'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  const [sentApplications, setSentApplications] = useState<Application[]>([]);
  const [receivedApplications, setReceivedApplications] = useState<IncomingApplication[]>([]);
  const [sentTeamApplications, setSentTeamApplications] = useState<TeamApplication[]>([]);
  const [receivedTeamApplications, setReceivedTeamApplications] = useState<IncomingTeamApplication[]>([]);
  const [eventInvitations, setEventInvitations] = useState<EventInvitation[]>([]);
  const [loadingReceived, setLoadingReceived] = useState(false);
  const [loadingTeamSent, setLoadingTeamSent] = useState(false);
  const [loadingTeamReceived, setLoadingTeamReceived] = useState(false);
  const [loadingEvents, setLoadingEvents] = useState(false);
  const [activeReceivedTab, setActiveReceivedTab] = useState<'pending' | 'all'>('pending');

  const [sentEventApplications, setSentEventApplications] = useState<EventApplication[]>([]);
const [receivedEventApplications, setReceivedEventApplications] = useState<IncomingEventApplication[]>([]);
const [loadingEventSent, setLoadingEventSent] = useState(false);
const [loadingEventReceived, setLoadingEventReceived] = useState(false);
const [eventTab, setEventTab] = useState<'sent' | 'received'>('sent');

  const mainTabs = [
    { 
      id: 'projects', 
      label: 'Project Applications', 
      icon: <FolderIcon className="w-5 h-5" />, 
      count: applications.length,
      description: 'Заявки на проекты'
    },
    { 
      id: 'teams', 
      label: 'Team Applications', 
      icon: <UsersIcon className="w-5 h-5" />, 
      count: 0,
      description: 'Заявки в команды'
    },
    { 
  id: 'events', 
  label: 'Event Applications', 
  icon: <CalendarIcon className="w-5 h-5" />, 
  count: sentEventApplications.length,
  description: 'Заявки на мероприятия'
    },
  ];

  const projectTabs = [
    { id: 'sent', label: 'Sent Applications', icon: <EnvelopeIcon className="w-5 h-5" />, count: applications.length },
    { id: 'received', label: 'Received Applications', icon: <InboxIcon className="w-5 h-5" />, count: 0 },
  ];

  const teamTabs = [
    { id: 'sent', label: 'Sent Applications', icon: <EnvelopeIcon className="w-5 h-5" />, count: 0 },
    { id: 'received', label: 'Received Applications', icon: <InboxIcon className="w-5 h-5" />, count: 0 },
  ];

  const statusFilters = [
    { id: 'all', label: 'All', color: 'bg-white/10', icon: <EnvelopeIcon className="w-4 h-4" /> },
    { id: 'pending', label: 'Pending', color: 'bg-yellow-500/20', icon: <ClockIcon className="w-4 h-4" /> },
    { id: 'accepted', label: 'Accepted', color: 'bg-green-500/20', icon: <CheckCircleIcon className="w-4 h-4" /> },
    { id: 'rejected', label: 'Rejected', color: 'bg-red-500/20', icon: <XCircleIcon className="w-4 h-4" /> },
  ];




// И функции загрузки:
const loadSentEventApplications = async () => {
  try {
    setLoadingEventSent(true);
    const response = await fetch('http://localhost:5000/api/events/user/applications', {
      credentials: 'include',
    });
    
    if (response.ok) {
      const data = await response.json();
      console.log('Отправленные заявки на мероприятия:', data);
      setSentEventApplications(data.applications || []);
    } else {
      console.error('Ошибка загрузки отправленных заявок:', response.status);
      setSentEventApplications([]);
    }
  } catch (error) {
    console.error('Ошибка загрузки заявок на мероприятия:', error);
    setSentEventApplications([]);
  } finally {
    setLoadingEventSent(false);
  }
};

const loadReceivedEventApplications = async () => {
  try {
    setLoadingEventReceived(true);
    const response = await fetch('http://localhost:5000/api/events/user/received-applications', {
      credentials: 'include',
    });
    
    if (response.ok) {
      const data = await response.json();
      console.log('Полученные заявки на мероприятия:', data);
      setReceivedEventApplications(data.applications || []);
    } else {
      console.error('Ошибка загрузки полученных заявок:', response.status);
      setReceivedEventApplications([]);
    }
  } catch (error) {
    console.error('Ошибка загрузки входящих заявок на мероприятия:', error);
    setReceivedEventApplications([]);
  } finally {
    setLoadingEventReceived(false);
  }
};

// Добавьте этот useEffect
useEffect(() => {
  if (activeMainTab === 'events') {
    if (eventTab === 'sent') {
      loadSentEventApplications();
    } else {
      loadReceivedEventApplications();
    }
  }
}, [activeMainTab, eventTab]);

  // Загрузка отправленных заявок на проекты
  useEffect(() => {
    if (applications) {
      setSentApplications(applications);
    }
  }, [applications]);

  // Загрузка входящих заявок на проекты (как владельца проектов)
  const loadReceivedApplications = async () => {
    try {
      setLoadingReceived(true);
      
      // Сначала получаем все проекты пользователя
      const projectsResponse = await fetch('http://localhost:5000/api/projects/user/my-projects', {
        credentials: 'include',
      });
      
      if (!projectsResponse.ok) {
        throw new Error('Failed to load projects');
      }
      
      const projects = await projectsResponse.json();
      
      // Собираем все заявки со всех проектов
      const allApplications: IncomingApplication[] = [];
      
      for (const project of projects) {
        if (project.applications && project.applications.length > 0) {
          project.applications.forEach((app: any) => {
            allApplications.push({
              ...app,
              project: {
                _id: project._id,
                title: project.title,
                description: project.description,
                status: project.status,
                teamSize: project.teamSize
              }
            });
          });
        }
      }
      
      setReceivedApplications(allApplications);
    } catch (error) {
      console.error('Ошибка загрузки входящих заявок:', error);
      toast.error('Не удалось загрузить входящие заявки');
    } finally {
      setLoadingReceived(false);
    }
  };

// Загрузка отправленных заявок в команды
const loadSentTeamApplications = async () => {
  try {
    setLoadingTeamSent(true);
    const response = await fetch('http://localhost:5000/api/teams/user/applications', {
      credentials: 'include',
      headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/json'
      }
    });
    
    console.log('Отправленные заявки - статус:', response.status);
    
    if (response.ok) {
      const data = await response.json();
      console.log('Данные отправленных заявок:', data);
      
      if (data.success && data.data) {
        const formattedApplications = data.data.map((app: any) => ({
          _id: app._id,
          teamId: app.team?._id || app.teamId,
          team: {
            _id: app.team?._id || app.teamId,
            name: app.team?.name || 'Неизвестная команда',
            description: app.team?.description || '',
            category: app.team?.category || 'technical',
            location: app.team?.location || 'Удалённо',
            membersCount: app.team?.membersCount || 1
          },
          message: app.message || '',
          status: app.status || 'pending',
          appliedAt: app.appliedAt || new Date().toISOString(),
          reviewedAt: app.reviewedAt,
          reviewMessage: app.reviewMessage
        }));
        
        setSentTeamApplications(formattedApplications);
      } else {
        console.error('API вернул неуспешный статус:', data);
        toast.error('Ошибка загрузки заявок: ' + (data.message || 'Неизвестная ошибка'));
      }
    } else {
      const errorText = await response.text();
      console.error('HTTP ошибка:', response.status, errorText);
      
      // Если endpoint не существует, пробуем другой формат
      if (response.status === 404) {
        // Пробуем получить заявки через другой endpoint
        await loadUserTeamApplicationsFallback();
      } else {
        toast.error('Не удалось загрузить отправленные заявки в команды');
      }
    }
  } catch (error) {
    console.error('Ошибка загрузки отправленных заявок в команды:', error);
    toast.error('Ошибка подключения к серверу');
  } finally {
    setLoadingTeamSent(false);
  }
};

// Fallback метод если основной endpoint не работает
const loadUserTeamApplicationsFallback = async () => {
  try {
    // Пробуем получить команды пользователя и затем заявки
    const teamsResponse = await fetch('http://localhost:5000/api/teams/user/teams', {
      credentials: 'include',
    });
    
    if (teamsResponse.ok) {
      const teamsData = await teamsResponse.json();
      if (teamsData.success && teamsData.data) {
        const allApplications: TeamApplication[] = [];
        
        // Для каждой команды получаем заявки
        for (const team of teamsData.data) {
          try {
            const appsResponse = await fetch(`http://localhost:5000/api/teams/${team._id}/applications`, {
              credentials: 'include',
            });
            
            if (appsResponse.ok) {
              const appsData = await appsResponse.json();
              if (appsData.success && appsData.data) {
                appsData.data.forEach((app: any) => {
                  allApplications.push({
                    _id: app._id,
                    teamId: team._id,
                    team: {
                      _id: team._id,
                      name: team.name,
                      description: team.description,
                      category: team.category,
                      location: team.location,
                      membersCount: team.membersCount || 1
                    },
                    message: app.message,
                    status: app.status,
                    appliedAt: app.appliedAt,
                    reviewedAt: app.reviewedAt,
                    reviewMessage: app.reviewMessage
                  });
                });
              }
            }
          } catch (error) {
            console.error(`Ошибка загрузки заявок для команды ${team._id}:`, error);
          }
        }
        
        setSentTeamApplications(allApplications);
      }
    }
  } catch (error) {
    console.error('Ошибка fallback загрузки:', error);
  }
};

// Загрузка входящих заявок в команды (как владельца команд)
const loadReceivedTeamApplications = async () => {
  try {
    setLoadingTeamReceived(true);
    
    console.log('Загрузка полученных заявок для команд пользователя...');
    
    // Сначала получаем все команды пользователя
    const teamsResponse = await fetch('http://localhost:5000/api/teams/user/teams', {
      credentials: 'include',
    });
    
    if (!teamsResponse.ok) {
      const errorText = await teamsResponse.text();
      console.error('Ошибка загрузки команд:', teamsResponse.status, errorText);
      toast.error('Не удалось загрузить ваши команды');
      setReceivedTeamApplications([]);
      return;
    }
    
    const teamsData = await teamsResponse.json();
    console.log('Команды пользователя:', teamsData);
    
    if (!teamsData.success || !teamsData.data) {
      console.log('Нет команд или ошибка в данных');
      setReceivedTeamApplications([]);
      return;
    }
    
    const userTeams = teamsData.data;
    console.log('Найдено команд пользователя:', userTeams.length);
    
    if (userTeams.length === 0) {
      console.log('У пользователя нет команд');
      setReceivedTeamApplications([]);
      return;
    }
    
    // Собираем все заявки со всех команд
    const allApplications: IncomingTeamApplication[] = [];
    
    for (const team of userTeams) {
      try {
        console.log(`Загрузка заявок для команды ${team._id} - ${team.name}`);
        
        const response = await fetch(`http://localhost:5000/api/teams/${team._id}/applications`, {
          credentials: 'include',
        });
        
        if (response.ok) {
          const data = await response.json();
          console.log(`Данные заявок для команды ${team._id}:`, data);
          
          if (data.success && data.data) {
            data.data.forEach((app: any) => {
              console.log('Обработка заявки:', app);
              allApplications.push({
                ...app,
                team: {
                  _id: team._id,
                  name: team.name,
                  description: team.description || '',
                  category: team.category || 'technical',
                  location: team.location || 'Удалённо',
                  membersCount: team.membersCount || 1
                }
              });
            });
          }
        } else {
          const errorText = await response.text();
          console.error(`Ошибка загрузки заявок для команды ${team._id}:`, response.status, errorText);
        }
      } catch (error) {
        console.error(`Ошибка при загрузке заявок для команды ${team._id}:`, error);
      }
    }
    
    console.log('Всего загружено заявок:', allApplications.length);
    setReceivedTeamApplications(allApplications);
    
  } catch (error) {
    console.error('❌ Общая ошибка загрузки входящих заявок в команды:', error);
    toast.error('Не удалось загрузить входящие заявки в команды');
    setReceivedTeamApplications([]);
  } finally {
    setLoadingTeamReceived(false);
  }
};

  // Загрузка приглашений на мероприятия
  const loadEventInvitations = async () => {
    try {
      setLoadingEvents(true);
      // TODO: Заменить на реальный API
      const mockEventInvitations: EventInvitation[] = [
        {
          _id: '1',
          eventId: 'event1',
          eventName: 'Tech Meetup 2024',
          eventDescription: 'Ежемесячная встреча разработчиков и дизайнеров',
          eventDate: '2024-04-15T19:00:00Z',
          eventLocation: 'Москва, Коворкинг "Рабочая Станция"',
          organizerName: 'Иван Петров',
          organizerAvatar: '',
          status: 'pending',
          invitedAt: '2024-03-21T09:15:00Z',
          message: 'Приглашаем вас выступить с докладом о вашем опыте работы с Next.js'
        },
        {
          _id: '2',
          eventId: 'event2',
          eventName: 'Хакатон "Инновации в образовании"',
          eventDescription: '48-часовой хакатон по созданию образовательных технологий',
          eventDate: '2024-05-10T10:00:00Z',
          eventLocation: 'Онлайн',
          organizerName: 'Образовательный Хаб',
          organizerAvatar: '',
          status: 'pending',
          invitedAt: '2024-03-19T16:45:00Z',
          message: 'Ищем менторов для нашего хакатона'
        }
      ];
      setEventInvitations(mockEventInvitations);
    } catch (error) {
      console.error('Ошибка загрузки приглашений на мероприятия:', error);
      toast.error('Не удалось загрузить приглашения на мероприятия');
    } finally {
      setLoadingEvents(false);
    }
  };

  // Загружаем данные при переключении вкладок
  useEffect(() => {
    if (activeMainTab === 'projects' && activeProjectTab === 'received') {
      loadReceivedApplications();
    } else if (activeMainTab === 'teams') {
      if (activeTeamTab === 'sent') {
        loadSentTeamApplications();
      } else {
        loadReceivedTeamApplications();
      }
    } else if (activeMainTab === 'events') {
      loadEventInvitations();
    }
  }, [activeMainTab, activeProjectTab, activeTeamTab]);

  // Фильтрация отправленных заявок на проекты
  const filteredSentApplications = sentApplications.filter(app => {
    if (statusFilter !== 'all' && app.application?.status !== statusFilter) {
      return false;
    }
    
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      return (
        app.projectTitle?.toLowerCase().includes(query) ||
        app.projectDescription?.toLowerCase().includes(query) ||
        app.application?.message?.toLowerCase().includes(query)
      );
    }
    
    return true;
  });

  // Фильтрация входящих заявок на проекты
  const filteredReceivedApplications = receivedApplications.filter(app => {
    if (activeReceivedTab === 'pending' && app.status !== 'pending') {
      return false;
    }
    
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      return (
        app.userName?.toLowerCase().includes(query) ||
        app.message?.toLowerCase().includes(query) ||
        app.project.title?.toLowerCase().includes(query)
      );
    }
    
    return true;
  });

  // Фильтрация отправленных заявок в команды
  const filteredSentTeamApplications = sentTeamApplications.filter(app => {
    if (statusFilter !== 'all' && app.status !== statusFilter) {
      return false;
    }
    
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      return (
        app.team.name?.toLowerCase().includes(query) ||
        app.team.description?.toLowerCase().includes(query) ||
        app.message?.toLowerCase().includes(query)
      );
    }
    
    return true;
  });

  // Фильтрация входящих заявок в команды
  const filteredReceivedTeamApplications = receivedTeamApplications.filter(app => {
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      return (
        app.userName?.toLowerCase().includes(query) ||
        app.message?.toLowerCase().includes(query) ||
        app.team.name?.toLowerCase().includes(query)
      );
    }
    return true;
  });

  // Фильтрация приглашений на мероприятия
  const filteredEventInvitations = eventInvitations.filter(invitation => {
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      return (
        invitation.eventName?.toLowerCase().includes(query) ||
        invitation.eventDescription?.toLowerCase().includes(query) ||
        invitation.organizerName?.toLowerCase().includes(query) ||
        invitation.message?.toLowerCase().includes(query)
      );
    }
    return true;
  });

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'pending':
        return { 
          text: 'На рассмотрении', 
          color: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
          icon: <ClockIcon className="w-3 h-3" />
        };
      case 'accepted':
        return { 
          text: 'Принята', 
          color: 'bg-green-500/20 text-green-400 border-green-500/30',
          icon: <CheckCircle className="w-3 h-3" />
        };
      case 'rejected':
        return { 
          text: 'Отклонена', 
          color: 'bg-red-500/20 text-red-400 border-red-500/30',
          icon: <XCircle className="w-3 h-3" />
        };
      case 'withdrawn':
        return { 
          text: 'Отозвана', 
          color: 'bg-gray-500/20 text-gray-400 border-gray-500/30',
          icon: <XCircle className="w-3 h-3" />
        };
      case 'declined':
        return { 
          text: 'Отклонено', 
          color: 'bg-red-500/20 text-red-400 border-red-500/30',
          icon: <XCircle className="w-3 h-3" />
        };
      default:
        return { 
          text: status, 
          color: 'bg-white/10 text-white/80 border-white/20',
          icon: null
        };
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('ru-RU', {
      day: 'numeric',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const handleReviewApplication = async (projectId: string, applicationId: string, status: 'accepted' | 'rejected') => {
    try {
      const reviewMessage = window.prompt(
        status === 'accepted' 
          ? 'Добавьте сообщение для принятой заявки (необязательно):'
          : 'Укажите причину отклонения заявки:'
      );

      const response = await fetch(
        `http://localhost:5000/api/projects/${projectId}/applications/${applicationId}/review`,
        {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          credentials: 'include',
          body: JSON.stringify({ status, reviewMessage: reviewMessage || '' })
        }
      );

      if (response.ok) {
        const data = await response.json();
        toast.success(data.message);
        // Перезагружаем заявки
        loadReceivedApplications();
      } else {
        const error = await response.json();
        toast.error(error.message || 'Ошибка при обработке заявки');
      }
    } catch (error) {
      console.error('Ошибка обработки заявки:', error);
      toast.error('Ошибка при обработке заявки');
    }
  };

  const handleReviewTeamApplication = async (teamId: string, applicationId: string, status: 'accepted' | 'rejected') => {
    try {
      const reviewMessage = window.prompt(
        status === 'accepted' 
          ? 'Добавьте сообщение для принятой заявки (необязательно):'
          : 'Укажите причину отклонения заявки:'
      );

      const response = await fetch(
        `http://localhost:5000/api/teams/${teamId}/applications/${applicationId}/review`,
        {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          credentials: 'include',
          body: JSON.stringify({ status, reviewMessage: reviewMessage || '' })
        }
      );

      if (response.ok) {
        const data = await response.json();
        toast.success(data.message);
        // Перезагружаем заявки
        loadReceivedTeamApplications();
      } else {
        const error = await response.json();
        toast.error(error.message || 'Ошибка при обработке заявки');
      }
    } catch (error) {
      console.error('Ошибка обработки заявки в команду:', error);
      toast.error('Ошибка при обработке заявки');
    }
  };

  const handleWithdrawTeamApplication = async (applicationId: string) => {
    try {
      const response = await fetch(
        `http://localhost:5000/api/teams/applications/${applicationId}/withdraw`,
        {
          method: 'DELETE',
          credentials: 'include',
        }
      );

      if (response.ok) {
        const data = await response.json();
        toast.success(data.message);
        // Перезагружаем заявки
        loadSentTeamApplications();
      } else {
        const error = await response.json();
        toast.error(error.message || 'Ошибка при отзыве заявки');
      }
    } catch (error) {
      console.error('Ошибка отзыва заявки:', error);
      toast.error('Ошибка при отзыве заявки');
    }
  };

  const handleEventInvitation = async (invitationId: string, status: 'accepted' | 'declined') => {
    try {
      // TODO: Реализовать API вызов
      toast.success(`Приглашение на мероприятие ${status === 'accepted' ? 'принято' : 'отклонено'}`);
      // Обновляем локальное состояние
      setEventInvitations(prev => prev.map(inv => 
        inv._id === invitationId ? { ...inv, status } : inv
      ));
    } catch (error) {
      console.error('Ошибка обработки приглашения:', error);
      toast.error('Ошибка при обработке приглашения');
    }
  };

  const getStats = () => {
    if (activeMainTab === 'projects') {
      if (activeProjectTab === 'sent') {
        return {
          total: sentApplications.length,
          pending: sentApplications.filter(app => app.application?.status === 'pending').length,
          accepted: sentApplications.filter(app => app.application?.status === 'accepted').length,
          rejected: sentApplications.filter(app => app.application?.status === 'rejected').length,
        };
      } else {
        return {
          total: receivedApplications.length,
          pending: receivedApplications.filter(app => app.status === 'pending').length,
          accepted: receivedApplications.filter(app => app.status === 'accepted').length,
          rejected: receivedApplications.filter(app => app.status === 'rejected').length,
        };
      }
    } else if (activeMainTab === 'teams') {
      if (activeTeamTab === 'sent') {
        return {
          total: sentTeamApplications.length,
          pending: sentTeamApplications.filter(app => app.status === 'pending').length,
          accepted: sentTeamApplications.filter(app => app.status === 'accepted').length,
          rejected: sentTeamApplications.filter(app => app.status === 'rejected' || app.status === 'withdrawn').length,
        };
      } else {
        return {
          total: receivedTeamApplications.length,
          pending: receivedTeamApplications.filter(app => app.status === 'pending').length,
          accepted: receivedTeamApplications.filter(app => app.status === 'accepted').length,
          rejected: receivedTeamApplications.filter(app => app.status === 'rejected' || app.status === 'withdrawn').length,
        };
      }
    } else {
      return {
        total: eventInvitations.length,
        pending: eventInvitations.filter(inv => inv.status === 'pending').length,
        accepted: eventInvitations.filter(inv => inv.status === 'accepted').length,
        declined: eventInvitations.filter(inv => inv.status === 'declined').length,
      };
    }
  };

  const stats = getStats();

  const ProjectModal = ({ projectId }: { projectId: string }) => {
    const [project, setProject] = useState<any>(null);
    const [modalLoading, setModalLoading] = useState(true);
    const [applied, setApplied] = useState(false);

    useEffect(() => {
      loadProject();
    }, [projectId]);

    const loadProject = async () => {
      try {
        setModalLoading(true);
        const response = await fetch(`http://localhost:5000/api/projects/${projectId}`, {
          credentials: 'include',
        });
        
        if (response.ok) {
          const data = await response.json();
          setProject(data);
          
          // Проверяем, подал ли пользователь заявку
          const userApp = data.applications?.find((app: any) => 
            app.userId === data.ownerId
          );
          setApplied(!!userApp);
        }
      } catch (error) {
        console.error('Ошибка загрузки проекта:', error);
        toast.error('Не удалось загрузить проект');
      } finally {
        setModalLoading(false);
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

    if (!projectId) return null;

    return (
      <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
        <div className="bg-black border border-white/10 rounded-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
          <div className="sticky top-0 bg-black/95 border-b border-white/10 p-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-bold text-white text-xl">Просмотр проекта</h3>
                <p className="text-white/50 text-sm mt-1">
                  ID: {projectId.slice(-8)}
                </p>
              </div>
              <button
                onClick={() => setSelectedProjectId(null)}
                className="p-2 hover:bg-white/10 rounded-lg transition text-white/60 hover:text-white"
              >
                <XMarkIcon className="w-6 h-6" />
              </button>
            </div>
          </div>

          <div className="p-6">
            {modalLoading ? (
              <div className="flex justify-center items-center py-12">
                <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-white"></div>
              </div>
            ) : project ? (
              <div className="space-y-6">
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
                        <Users className="w-4 h-4" />
                        Команда
                      </div>
                      <div className="text-white font-bold">
                        {project.teamSize?.current || 1}/{project.teamSize?.needed || 1}
                      </div>
                    </div>
                    <div className="bg-white/5 rounded p-3">
                      <div className="flex items-center gap-2 text-white/50 text-sm mb-1">
                        <MessageSquare className="w-4 h-4" />
                        Заявки
                      </div>
                      <div className="text-white font-bold">{project.applicationsCount || 0}</div>
                    </div>
                  </div>

                  <div className="mb-4">
                    <h4 className="font-bold text-white mb-2">Требуемые навыки:</h4>
                    <div className="flex flex-wrap gap-2">
                      {project.skills?.map((skill: string, idx: number) => (
                        <span 
                          key={idx} 
                          className="px-3 py-1 bg-white/10 text-white/80 rounded-full text-sm border border-white/20"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="bg-white/5 rounded p-4">
                    <h4 className="font-bold text-white mb-3">Создатель проекта</h4>
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-600 to-blue-500 border border-blue-400/30 flex items-center justify-center text-white font-bold">
                        {project.postedBy?.name?.charAt(0) || '?'}
                      </div>
                      <div>
                        <div className="font-bold text-white">{project.postedBy?.name || 'Неизвестно'}</div>
                        <div className="text-white/50 text-sm flex items-center gap-2">
                          <CheckCircle className="w-4 h-4 text-yellow-400" />
                          {project.postedBy?.rating?.toFixed(1) || '0.0'} • {project.postedBy?.totalProjects || 0} проектов
                          <span className="text-green-400 text-xs">
                            ({project.postedBy?.completedProjects || 0} завершено)
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-white/5 rounded-lg border border-white/10 p-4">
                  <h4 className="font-bold text-white mb-4">Действия</h4>
                  <div className="flex flex-wrap gap-3">
                    {applied ? (
                      <button
                        disabled
                        className="px-6 py-3 bg-white/10 text-white/60 rounded-lg font-bold cursor-not-allowed flex items-center gap-2"
                      >
                        <CheckCircle className="w-5 h-5" />
                        Заявка отправлена
                      </button>
                    ) : (
                      <button
                        onClick={handleApply}
                        className="px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-500 text-white rounded-lg font-bold hover:from-blue-500 hover:to-blue-400 transition flex items-center gap-2"
                      >
                        <MessageSquare className="w-5 h-5" />
                        Подать заявку
                      </button>
                    )}
                    <button 
                      onClick={() => router.push(`/store/services/${projectId}`)}
                      className="px-4 py-3 bg-white/10 text-white rounded-lg hover:bg-white/20 transition flex items-center gap-2 border border-white/20"
                    >
                      <ExternalLink className="w-5 h-5" />
                      Открыть на странице
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <div className="text-center py-12">
                <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mx-auto mb-4">
                  <XMarkIcon className="w-8 h-8 text-white/30" />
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

  if (loading) {
    return (
      <div className="flex justify-center items-center py-20">
        <div className="relative">
          <div className="w-16 h-16 border-4 border-white/5 rounded-full"></div>
          <div className="absolute top-0 left-0 w-16 h-16 border-4 border-white/30 rounded-full animate-spin border-t-transparent"></div>
        </div>
      </div>
    );
  }

  const renderProjectsTab = () => (
    <>
      {/* Вкладки отправленные/полученные для проектов */}
      <div className="flex gap-2 mb-4">
        {projectTabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveProjectTab(tab.id as any)}
            className={`px-4 py-3 rounded-lg flex items-center gap-2 whitespace-nowrap transition ${
              activeProjectTab === tab.id
                ? 'bg-white/10 text-white border border-white/20'
                : 'bg-white/5 text-white/60 hover:bg-white/10 border border-white/10'
            }`}
          >
            <span className="text-lg">{tab.icon}</span>
            <span>{tab.label}</span>
            {tab.count > 0 && (
              <span className={`px-2 py-0.5 rounded-full text-xs ${
                activeProjectTab === tab.id
                  ? 'bg-white/20 text-white'
                  : 'bg-white/10 text-white/60'
              }`}>
                {tab.count}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Фильтры и поиск для проектов */}
      <div className="flex flex-col md:flex-row gap-4 mb-6">
        <div className="flex-1 relative">
          <MagnifyingGlassIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-white/30" />
          <input
            type="text"
            placeholder={
              activeProjectTab === 'sent' ? "Поиск по проектам..." : "Поиск по заявкам..."
            }
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-white/5 border border-white/10 rounded-lg text-white placeholder-white/30 focus:outline-none focus:border-white/20"
          />
        </div>
        
        {activeProjectTab === 'sent' ? (
          <div className="flex gap-2">
            {statusFilters.map((filter) => (
              <button
                key={filter.id}
                onClick={() => setStatusFilter(filter.id as any)}
                className={`px-3 py-2 rounded-lg flex items-center gap-2 text-sm transition ${
                  statusFilter === filter.id
                    ? `${filter.color} text-white border border-white/20`
                    : 'bg-white/5 text-white/60 hover:bg-white/10 border border-white/10'
                }`}
              >
                <span className="text-sm">{filter.icon}</span>
                {filter.label}
              </button>
            ))}
          </div>
        ) : (
          <div className="flex gap-2">
            <button
              onClick={() => setActiveReceivedTab('pending')}
              className={`px-3 py-2 rounded-lg flex items-center gap-2 text-sm transition ${
                activeReceivedTab === 'pending'
                  ? 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/30'
                  : 'bg-white/5 text-white/60 hover:bg-white/10 border border-white/10'
              }`}
            >
              <ClockIcon className="w-4 h-4" />
              Требуют внимания ({receivedApplications.filter(app => app.status === 'pending').length})
            </button>
            <button
              onClick={() => setActiveReceivedTab('all')}
              className={`px-3 py-2 rounded-lg flex items-center gap-2 text-sm transition ${
                activeReceivedTab === 'all'
                  ? 'bg-white/10 text-white border border-white/20'
                  : 'bg-white/5 text-white/60 hover:bg-white/10 border border-white/10'
              }`}
            >
              <InboxIcon className="w-4 h-4" />
              Все заявки
            </button>
          </div>
        )}
      </div>

      {/* Контент проектов */}
      {activeProjectTab === 'sent' ? (
        <div className="bg-white/5 rounded-xl border border-white/10 p-4">
          <h3 className="font-bold text-white text-lg mb-4">Отправленные заявки</h3>
          {filteredSentApplications.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredSentApplications.map((app, index) => {
                const statusBadge = getStatusBadge(app.application?.status);
                
                return (
                  <div
                    key={app._id || index}
                    onClick={() => setSelectedProjectId(app.projectId)}
                    className="group bg-white/5 rounded-lg border border-white/10 p-4 hover:border-white/20 hover:scale-[1.02] transition-all duration-200 cursor-pointer"
                  >
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h3 className="font-bold text-white text-sm mb-1 line-clamp-1">
                          {app.projectTitle}
                        </h3>
                        <p className="text-white/50 text-xs line-clamp-2">
                          {app.projectDescription}
                        </p>
                      </div>
                      <div className="flex gap-1">
                        <span className={`px-2 py-1 rounded text-xs font-medium flex items-center gap-1 ${statusBadge.color}`}>
                          {statusBadge.icon}
                          {statusBadge.text}
                        </span>
                      </div>
                    </div>
                    
                    <div className="flex flex-wrap gap-1 mb-2">
                      {app.project?.skills?.slice(0, 2).map((skill: string, idx: number) => (
                        <span
                          key={idx}
                          className="px-2 py-0.5 bg-white/5 text-white/70 rounded text-xs border border-white/10"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                    
                    <div className="flex items-center justify-between pt-2 border-t border-white/10">
                      <div className="text-xs text-white/50">
                        Подана: {formatDate(app.application.appliedAt)}
                      </div>
                      <div className="text-xs text-white/30 group-hover:text-white/80 transition-colors">
                        <ChevronRightIcon className="w-4 h-4" />
                      </div>
                    </div>
                    
                    {app.application?.message && (
                      <div className="mt-2 pt-2 border-t border-white/10">
                        <p className="text-white/60 text-xs italic line-clamp-1">
                          "{app.application.message}"
                        </p>
                      </div>
                    )}
                    
                    {app.application?.reviewMessage && (
                      <div className="mt-2 pt-2 border-t border-white/10">
                        <p className="text-white/50 text-xs italic line-clamp-1">
                          Ответ: "{app.application.reviewMessage}"
                        </p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="text-center py-12">
              <EnvelopeIcon className="w-16 h-16 text-white/20 mx-auto mb-4" />
              <p className="text-white/50 mb-6">
                {applications.length === 0 
                  ? "Вы еще не подали заявки на проекты" 
                  : "Нет заявок по выбранным фильтрам"}
              </p>
              <button
                onClick={() => router.push('/store/services')}
                className="px-6 py-3 bg-white/10 text-white rounded-lg hover:bg-white/20 transition"
              >
                Найти проекты
              </button>
            </div>
          )}
        </div>
      ) : (
        <div className="bg-white/5 rounded-xl border border-white/10 p-4">
          <h3 className="font-bold text-white text-lg mb-4">Входящие заявки на ваши проекты</h3>
          {loadingReceived ? (
            <div className="flex justify-center items-center py-12">
              <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-white"></div>
            </div>
          ) : filteredReceivedApplications.length > 0 ? (
            <div className="space-y-4">
              {filteredReceivedApplications.map((app, index) => {
                const statusBadge = getStatusBadge(app.status);
                
                return (
                  <div
                    key={app._id || index}
                    className="bg-white/5 rounded-lg border border-white/10 p-4"
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-start gap-3">
                        <div className="w-10 h-10 rounded-full bg-white/10 border border-white/20 flex items-center justify-center">
                          <UserIcon className="w-5 h-5 text-white/60" />
                        </div>
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <h4 className="font-bold text-white text-sm">{app.userName}</h4>
                            <span className={`px-2 py-1 rounded-full text-xs flex items-center gap-1 ${statusBadge.color}`}>
                              {statusBadge.icon}
                              {statusBadge.text}
                            </span>
                          </div>
                          <p className="text-white/50 text-xs">
                            Проект: <span className="text-white font-medium">{app.project.title}</span>
                          </p>
                          <p className="text-white/50 text-xs">
                            Подана: {formatDate(app.appliedAt)}
                          </p>
                        </div>
                      </div>

                      {app.status === 'pending' && (
                        <div className="flex gap-2">
                          <button
                            onClick={() => handleReviewApplication(app.project._id, app._id, 'accepted')}
                            className="px-3 py-1.5 bg-green-500/20 text-green-400 rounded-lg text-sm hover:bg-green-500/30 transition flex items-center gap-1 border border-green-500/30"
                          >
                            <CheckCircle className="w-4 h-4" />
                            Принять
                          </button>
                          <button
                            onClick={() => handleReviewApplication(app.project._id, app._id, 'rejected')}
                            className="px-3 py-1.5 bg-red-500/20 text-red-400 rounded-lg text-sm hover:bg-red-500/30 transition flex items-center gap-1 border border-red-500/30"
                          >
                            <XCircle className="w-4 h-4" />
                            Отклонить
                          </button>
                        </div>
                      )}
                    </div>

                    {app.message && (
                      <div className="mt-3 pt-3 border-t border-white/10">
                        <div className="flex items-center gap-2 text-white/60 text-sm mb-1">
                          <MessageSquare className="w-4 h-4" />
                          Сообщение от кандидата:
                        </div>
                        <p className="text-white text-sm italic pl-6">"{app.message}"</p>
                      </div>
                    )}

                    {app.reviewMessage && (
                      <div className="mt-3 pt-3 border-t border-white/10">
                        <div className="flex items-center gap-2 text-white/60 text-sm mb-1">
                          <BriefcaseIcon className="w-4 h-4" />
                          {app.status === 'accepted' ? 'Принято с комментарием:' : 'Отклонено по причине:'}
                        </div>
                        <p className="text-white text-sm italic pl-6">"{app.reviewMessage}"</p>
                      </div>
                    )}

                    <div className="flex items-center justify-between mt-3 pt-3 border-t border-white/10">
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-white/40">
                          Команда: {app.project.teamSize.current}/{app.project.teamSize.needed}
                        </span>
                        <span className="text-xs px-2 py-0.5 rounded bg-white/5">
                          {app.project.status === 'active' ? 'Активный' : 'Завершён'}
                        </span>
                      </div>
                      <button 
                        onClick={() => router.push(`/store/services/${app.project._id}`)}
                        className="text-xs text-white/60 hover:text-white transition flex items-center gap-1"
                      >
                        <ExternalLink className="w-3 h-3" />
                        К проекту
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="text-center py-12">
              <InboxIcon className="w-16 h-16 text-white/20 mx-auto mb-4" />
              <p className="text-white/50 mb-6">
                {receivedApplications.length === 0 
                  ? "На ваши проекты еще нет заявок" 
                  : "Нет заявок по выбранным фильтрам"}
              </p>
              <button
                onClick={() => router.push('/store/services')}
                className="px-6 py-3 bg-white/10 text-white rounded-lg hover:bg-white/20 transition"
              >
                Создать проект
              </button>
            </div>
          )}
        </div>
      )}
    </>
  );

  const renderTeamsTab = () => (
    <>
      {/* Вкладки отправленные/полученные для команд */}
      <div className="flex gap-2 mb-4">
        {teamTabs.map((tab) => {
          const count = tab.id === 'sent' 
            ? sentTeamApplications.length 
            : receivedTeamApplications.length;
          
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTeamTab(tab.id as any)}
              className={`px-4 py-3 rounded-lg flex items-center gap-2 whitespace-nowrap transition ${
                activeTeamTab === tab.id
                  ? 'bg-white/10 text-white border border-white/20'
                  : 'bg-white/5 text-white/60 hover:bg-white/10 border border-white/10'
              }`}
            >
              <span className="text-lg">{tab.icon}</span>
              <span>{tab.label}</span>
              {count > 0 && (
                <span className={`px-2 py-0.5 rounded-full text-xs ${
                  activeTeamTab === tab.id
                    ? 'bg-white/20 text-white'
                    : 'bg-white/10 text-white/60'
                }`}>
                  {count}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Фильтры и поиск для команд */}
      <div className="flex flex-col md:flex-row gap-4 mb-6">
        <div className="flex-1 relative">
          <MagnifyingGlassIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-white/30" />
          <input
            type="text"
            placeholder={
              activeTeamTab === 'sent' ? "Поиск по командам..." : "Поиск по заявкам..."
            }
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-white/5 border border-white/10 rounded-lg text-white placeholder-white/30 focus:outline-none focus:border-white/20"
          />
        </div>
        
        {activeTeamTab === 'sent' ? (
          <div className="flex gap-2">
            {statusFilters.map((filter) => (
              <button
                key={filter.id}
                onClick={() => setStatusFilter(filter.id as any)}
                className={`px-3 py-2 rounded-lg flex items-center gap-2 text-sm transition ${
                  statusFilter === filter.id
                    ? `${filter.color} text-white border border-white/20`
                    : 'bg-white/5 text-white/60 hover:bg-white/10 border border-white/10'
                }`}
              >
                <span className="text-sm">{filter.icon}</span>
                {filter.label}
              </button>
            ))}
          </div>
        ) : (
          <div className="flex gap-2">
            <button
              onClick={() => setActiveReceivedTab('pending')}
              className={`px-3 py-2 rounded-lg flex items-center gap-2 text-sm transition ${
                activeReceivedTab === 'pending'
                  ? 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/30'
                  : 'bg-white/5 text-white/60 hover:bg-white/10 border border-white/10'
              }`}
            >
              <ClockIcon className="w-4 h-4" />
              Требуют внимания ({receivedTeamApplications.filter(app => app.status === 'pending').length})
            </button>
            <button
              onClick={() => setActiveReceivedTab('all')}
              className={`px-3 py-2 rounded-lg flex items-center gap-2 text-sm transition ${
                activeReceivedTab === 'all'
                  ? 'bg-white/10 text-white border border-white/20'
                  : 'bg-white/5 text-white/60 hover:bg-white/10 border border-white/10'
              }`}
            >
              <InboxIcon className="w-4 h-4" />
              Все заявки
            </button>
          </div>
        )}
      </div>

      {/* Контент команд */}
      {activeTeamTab === 'sent' ? (
        <div className="bg-white/5 rounded-xl border border-white/10 p-4">
          <h3 className="font-bold text-white text-lg mb-4">Отправленные заявки в команды</h3>
          {loadingTeamSent ? (
            <div className="flex justify-center items-center py-12">
              <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-white"></div>
            </div>
          ) : filteredSentTeamApplications.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredSentTeamApplications.map((app, index) => {
                const statusBadge = getStatusBadge(app.status);
                
                return (
                  <div
                    key={app._id || index}
                    onClick={() => router.push(`/store/team/${app.team.name.toLowerCase().replace(/\s+/g, '-')}`)}
                    className="group bg-white/5 rounded-lg border border-white/10 p-4 hover:border-white/20 hover:scale-[1.02] transition-all duration-200 cursor-pointer"
                  >
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h3 className="font-bold text-white text-sm mb-1 line-clamp-1">
                          {app.team.name}
                        </h3>
                        <p className="text-white/50 text-xs line-clamp-2">
                          {app.team.description}
                        </p>
                      </div>
                      <div className="flex gap-1">
                        <span className={`px-2 py-1 rounded text-xs font-medium flex items-center gap-1 ${statusBadge.color}`}>
                          {statusBadge.icon}
                          {statusBadge.text}
                        </span>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-2 mb-2">
                      <span className="px-2 py-0.5 bg-white/5 text-white/70 rounded text-xs border border-white/10">
                        {app.team.category}
                      </span>
                      <span className="px-2 py-0.5 bg-white/5 text-white/70 rounded text-xs border border-white/10">
                        {app.team.location}
                      </span>
                    </div>
                    
                    <div className="flex items-center justify-between pt-2 border-t border-white/10">
                      <div className="text-xs text-white/50">
                        Подана: {formatDate(app.appliedAt)}
                      </div>
                      <div className="text-xs text-white/30 group-hover:text-white/80 transition-colors">
                        <ChevronRightIcon className="w-4 h-4" />
                      </div>
                    </div>
                    
                    {app.message && (
                      <div className="mt-2 pt-2 border-t border-white/10">
                        <p className="text-white/60 text-xs italic line-clamp-1">
                          Ваше сообщение: "{app.message}"
                        </p>
                      </div>
                    )}
                    
                    {app.reviewMessage && (
                      <div className="mt-2 pt-2 border-t border-white/10">
                        <p className="text-white/50 text-xs italic line-clamp-1">
                          Ответ: "{app.reviewMessage}"
                        </p>
                      </div>
                    )}
                    
                    {app.status === 'pending' && (
                      <div className="mt-2 pt-2 border-t border-white/10">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            if (confirm('Вы уверены, что хотите отозвать заявку?')) {
                              handleWithdrawTeamApplication(app._id);
                            }
                          }}
                          className="w-full text-xs px-3 py-1.5 bg-red-500/20 text-red-400 rounded hover:bg-red-500/30 transition flex items-center justify-center gap-1"
                        >
                          <XCircle className="w-3 h-3" />
                          Отозвать заявку
                        </button>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="text-center py-12">
              <EnvelopeIcon className="w-16 h-16 text-white/20 mx-auto mb-4" />
              <p className="text-white/50 mb-6">
                {sentTeamApplications.length === 0 
                  ? "Вы еще не подали заявки в команды" 
                  : "Нет заявок по выбранным фильтрам"}
              </p>
              <button
                onClick={() => router.push('/store/team')}
                className="px-6 py-3 bg-white/10 text-white rounded-lg hover:bg-white/20 transition"
              >
                Найти команды
              </button>
            </div>
          )}
        </div>
      ) : (
        <div className="bg-white/5 rounded-xl border border-white/10 p-4">
          <h3 className="font-bold text-white text-lg mb-4">Входящие заявки в ваши команды</h3>
          {loadingTeamReceived ? (
            <div className="flex justify-center items-center py-12">
              <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-white"></div>
            </div>
          ) : filteredReceivedTeamApplications.length > 0 ? (
            <div className="space-y-4">
              {filteredReceivedTeamApplications.map((app, index) => {
                const statusBadge = getStatusBadge(app.status);
                
                return (
                  <div
                    key={app._id || index}
                    className="bg-white/5 rounded-lg border border-white/10 p-4"
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-start gap-3">
                        <div className="w-10 h-10 rounded-full bg-white/10 border border-white/20 flex items-center justify-center">
                          <UserIcon className="w-5 h-5 text-white/60" />
                        </div>
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <h4 className="font-bold text-white text-sm">{app.userName}</h4>
                            <span className={`px-2 py-1 rounded-full text-xs flex items-center gap-1 ${statusBadge.color}`}>
                              {statusBadge.icon}
                              {statusBadge.text}
                            </span>
                          </div>
                          <p className="text-white/50 text-xs">
                            Команда: <span className="text-white font-medium">{app.team.name}</span>
                          </p>
                          <p className="text-white/50 text-xs">
                            Email: <span className="text-white font-medium">{app.userEmail}</span>
                          </p>
                          <p className="text-white/50 text-xs">
                            Подана: {formatDate(app.appliedAt)}
                          </p>
                        </div>
                      </div>

                      {app.status === 'pending' && (
                        <div className="flex gap-2">
                          <button
                            onClick={() => handleReviewTeamApplication(app.team._id, app._id, 'accepted')}
                            className="px-3 py-1.5 bg-green-500/20 text-green-400 rounded-lg text-sm hover:bg-green-500/30 transition flex items-center gap-1 border border-green-500/30"
                          >
                            <CheckCircle className="w-4 h-4" />
                            Принять
                          </button>
                          <button
                            onClick={() => handleReviewTeamApplication(app.team._id, app._id, 'rejected')}
                            className="px-3 py-1.5 bg-red-500/20 text-red-400 rounded-lg text-sm hover:bg-red-500/30 transition flex items-center gap-1 border border-red-500/30"
                          >
                            <XCircle className="w-4 h-4" />
                            Отклонить
                          </button>
                        </div>
                      )}
                    </div>

                    {app.message && (
                      <div className="mt-3 pt-3 border-t border-white/10">
                        <div className="flex items-center gap-2 text-white/60 text-sm mb-1">
                          <MessageSquare className="w-4 h-4" />
                          Сообщение от кандидата:
                        </div>
                        <p className="text-white text-sm italic pl-6">"{app.message}"</p>
                      </div>
                    )}

                    {app.reviewMessage && (
                      <div className="mt-3 pt-3 border-t border-white/10">
                        <div className="flex items-center gap-2 text-white/60 text-sm mb-1">
                          <BriefcaseIcon className="w-4 h-4" />
                          {app.status === 'accepted' ? 'Принято с комментарием:' : 'Отклонено по причине:'}
                        </div>
                        <p className="text-white text-sm italic pl-6">"{app.reviewMessage}"</p>
                      </div>
                    )}

                    <div className="flex items-center justify-between mt-3 pt-3 border-t border-white/10">
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-white/40">
                          Участников: {app.team.membersCount}
                        </span>
                        <span className="text-xs px-2 py-0.5 rounded bg-white/5">
                          {app.team.category}
                        </span>
                      </div>
                      <button 
                        onClick={() => router.push(`/store/team/${app.team.name.toLowerCase().replace(/\s+/g, '-')}`)}
                        className="text-xs text-white/60 hover:text-white transition flex items-center gap-1"
                      >
                        <ExternalLink className="w-3 h-3" />
                        К команде
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="text-center py-12">
              <InboxIcon className="w-16 h-16 text-white/20 mx-auto mb-4" />
              <p className="text-white/50 mb-6">
                {receivedTeamApplications.length === 0 
                  ? "На ваши команды еще нет заявок" 
                  : "Нет заявок по выбранным фильтрам"}
              </p>
              <button
                onClick={() => router.push('/store/team')}
                className="px-6 py-3 bg-white/10 text-white rounded-lg hover:bg-white/20 transition"
              >
                Создать команду
              </button>
            </div>
          )}
        </div>
      )}
    </>
  );

  const renderEventsTab = () => (
    <div className="space-y-6">
      {/* Поиск для мероприятий */}
      <div className="flex flex-col md:flex-row gap-4 mb-6">
        <div className="flex-1 relative">
          <MagnifyingGlassIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-white/30" />
          <input
            type="text"
            placeholder="Поиск по мероприятиям, организаторам или сообщениям..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-white/5 border border-white/10 rounded-lg text-white placeholder-white/30 focus:outline-none focus:border-white/20"
          />
        </div>
      </div>

      {/* Контент мероприятий */}
      <div className="bg-white/5 rounded-xl border border-white/10 p-4">
        <h3 className="font-bold text-white text-lg mb-4">Приглашения на мероприятия</h3>
        {loadingEvents ? (
          <div className="flex justify-center items-center py-12">
            <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-white"></div>
          </div>
        ) : filteredEventInvitations.length > 0 ? (
          <div className="space-y-4">
            {filteredEventInvitations.map((invitation, index) => {
              const statusBadge = getStatusBadge(invitation.status);
              
              return (
                <div
                  key={invitation._id || index}
                  className="bg-white/5 rounded-lg border border-white/10 p-4"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-orange-600 to-orange-500 border border-orange-400/30 flex items-center justify-center">
                        <Calendar className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <h4 className="font-bold text-white text-sm">{invitation.eventName}</h4>
                          <span className={`px-2 py-1 rounded-full text-xs flex items-center gap-1 ${statusBadge.color}`}>
                            {statusBadge.icon}
                            {statusBadge.text}
                          </span>
                        </div>
                        <p className="text-white/50 text-xs">
                          Организатор: <span className="text-white font-medium">{invitation.organizerName}</span>
                        </p>
                        <p className="text-white/50 text-xs">
                          Дата: {formatDate(invitation.eventDate)}
                        </p>
                        <p className="text-white/50 text-xs">
                          Локация: {invitation.eventLocation}
                        </p>
                      </div>
                    </div>

                    {invitation.status === 'pending' && (
                      <div className="flex gap-2">
                        <button
                          onClick={() => handleEventInvitation(invitation._id, 'accepted')}
                          className="px-3 py-1.5 bg-green-500/20 text-green-400 rounded-lg text-sm hover:bg-green-500/30 transition flex items-center gap-1 border border-green-500/30"
                        >
                          <CheckCircle className="w-4 h-4" />
                          Принять
                        </button>
                        <button
                          onClick={() => handleEventInvitation(invitation._id, 'declined')}
                          className="px-3 py-1.5 bg-red-500/20 text-red-400 rounded-lg text-sm hover:bg-red-500/30 transition flex items-center gap-1 border border-red-500/30"
                        >
                          <XCircle className="w-4 h-4" />
                          Отклонить
                        </button>
                      </div>
                    )}
                  </div>

                  <p className="text-white/70 text-sm mb-3">{invitation.eventDescription}</p>

                  {invitation.message && (
                    <div className="mt-3 pt-3 border-t border-white/10">
                      <div className="flex items-center gap-2 text-white/60 text-sm mb-1">
                        <MessageSquare className="w-4 h-4" />
                        Сообщение от организатора:
                      </div>
                      <p className="text-white text-sm italic pl-6">"{invitation.message}"</p>
                    </div>
                  )}

                  <div className="flex items-center justify-between mt-3 pt-3 border-t border-white/10">
                    <div className="text-xs text-white/50">
                      Приглашение отправлено: {formatDate(invitation.invitedAt)}
                    </div>
                    {invitation.status === 'accepted' && (
                      <button 
                        onClick={() => router.push(`/events/${invitation.eventId}`)}
                        className="text-xs text-white/60 hover:text-white transition flex items-center gap-1"
                      >
                        <ExternalLink className="w-3 h-3" />
                        Подробнее о мероприятии
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="text-center py-12">
            <Calendar className="w-16 h-16 text-white/20 mx-auto mb-4" />
            <p className="text-white/50 mb-6">
              У вас пока нет приглашений на мероприятия
            </p>
            <button
              onClick={() => router.push('/events')}
              className="px-6 py-3 bg-white/10 text-white rounded-lg hover:bg-white/20 transition"
            >
              Найти мероприятия
            </button>
          </div>
        )}
      </div>
    </div>
  );

  return (
    <div className="space-y-6">
      {/* Заголовок и статистика */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-white mb-2">
            Приглашения и заявки
          </h1>
          <p className="text-white/50 text-sm">
            {mainTabs.find(tab => tab.id === activeMainTab)?.description}
          </p>
        </div>
        
        <div className="grid grid-cols-4 gap-3">
          {Object.entries(stats).map(([key, value]) => (
            <div key={key} className="bg-white/5 rounded-lg border border-white/10 p-3 text-center">
              <div className="text-xl font-bold text-white">{value}</div>
              <div className="text-xs text-white/50 capitalize">
                {key === 'total' ? 'Всего' : 
                 key === 'pending' ? 'На рассмотрении' : 
                 key === 'accepted' ? 'Принято' : 
                 key === 'rejected' ? 'Отклонено' : 
                 key === 'declined' ? 'Отклонено' : 'Отклонено'}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Главные вкладки: проекты/команды/мероприятия */}
      <div className="flex gap-2 mb-6">
        {mainTabs.map((tab) => {
          const count = tab.id === 'projects' 
            ? applications.length 
            : tab.id === 'teams' 
            ? sentTeamApplications.length + receivedTeamApplications.length
            : eventInvitations.length;
          
          return (
            <button
              key={tab.id}
              onClick={() => {
                setActiveMainTab(tab.id as any);
                setSearchQuery(''); // Сбрасываем поиск при переключении
              }}
              className={`px-4 py-3 rounded-lg flex items-center gap-2 whitespace-nowrap transition ${
                activeMainTab === tab.id
                  ? 'bg-white/10 text-white border border-white/20'
                  : 'bg-white/5 text-white/60 hover:bg-white/10 border border-white/10'
              }`}
            >
              <span className="text-lg">{tab.icon}</span>
              <span>{tab.label}</span>
              {count > 0 && (
                <span className={`px-2 py-0.5 rounded-full text-xs ${
                  activeMainTab === tab.id
                    ? 'bg-white/20 text-white'
                    : 'bg-white/10 text-white/60'
                }`}>
                  {count}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Отображение контента в зависимости от активной вкладки */}
      {activeMainTab === 'projects' && renderProjectsTab()}
      {activeMainTab === 'teams' && renderTeamsTab()}
      {activeMainTab === 'events' && renderEventsTab()}

      {/* Модальное окно проекта */}
      {selectedProjectId && <ProjectModal projectId={selectedProjectId} />}
    </div>
  );
};

export default ApplicationsPage;