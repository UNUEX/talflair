// platform/components/ProfilePage.tsx
import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { 
  FiCamera, FiCalendar, FiUsers, FiMapPin, 
  FiExternalLink, FiEdit, FiEye, FiAward,
  FiGlobe, FiLock, FiUsers as FiUsersIcon,
  FiMessageSquare, FiHash,
  FiBriefcase,
  FiTarget,
  FiZap,
  FiMail,
  FiMessageCircle,
  FiSend
} from "react-icons/fi";
import ProfileEditModal from "./components/ProfileEditModal";

// Добавляем тип для команды
interface Team {
  _id: string;
  id: string;
  name: string;
  description: string;
  fullDescription: string;
  category: 'technical' | 'creative' | 'research';
  location: string;
  founded: string;
  tags: string[];
  skills: string[];
  contactEmail: string;
  discordLink: string;
  telegramLink: string;
  isRecruiting: boolean;
  isFormed: boolean;
  openToProjects: boolean;
  lookingForRoles: string[];
  creatorId: string;
  creatorType: string;
  creatorName: string;
  membersCount: number;
  projectsCount: number;
  status: 'recruiting' | 'active' | 'planning';
  createdAt: string;
  updatedAt: string;
}

interface Post {
  id: string;
  author: { name: string };
  content: string;
  image?: string;
  likes: number;
  comments: Array<any>;
  createdAt: number;
}

interface Event {
  id: string;
  title: string;
  date: number;
  location: string;
  isOnline: boolean;
  organizer: { name: string; avatar?: string };
  joined: boolean;
  status?: 'draft' | 'published' | 'hidden' | 'cancelled';
  category?: string;
  format?: 'online' | 'offline' | 'hybrid';
  maxParticipants?: number;
  currentParticipants?: number;
  description?: string;
  tags?: string[];
  price?: number;
  currency?: string;
  prizeFund?: number;
  isFree?: boolean;
}

interface Community {
  _id: string;
  slug: string;
  name: string;
  description: string;
  shortDescription?: string;
  membersCount: number;
  onlineCount?: number;
  postsCount?: number;
  type: 'public' | 'private' | 'closed';
  category?: string;
  tags: string[];
  location?: {
    city?: string;
    country?: string;
    format?: string;
  };
  ownerId: string;
  ownerType: string;
  rules?: string;
  contactEmail?: string;
  externalLinks?: {
    website?: string;
    telegram?: string;
    discord?: string;
  };
  createdAt: string;
  isActive: boolean;
}

interface ProfilePageProps {
  profile: {
    name: string;
    bio: string;
    avatar?: string;
    cover?: string;
    userType?: string;
  };
  uploadAvatar: (file: File) => Promise<any>;
  uploadCover: (file: File) => Promise<any>;
  saveProfileSimple: (name: string, bio: string) => Promise<void>;
  posts: Post[];
  router: any;
}

const ProfilePage: React.FC<ProfilePageProps> = ({
  profile,
  uploadAvatar,
  uploadCover,
  saveProfileSimple,
  posts,
  router,
}) => {
  const [activeTab, setActiveTab] = useState<"Profile" | "Gallery" | "Portfolio" | "Connections" | "Creations" | "Teams">("Profile");
  const [activeCreationTab, setActiveCreationTab] = useState<"events" | "communities">("events");
  const [userEvents, setUserEvents] = useState<Event[]>([]);
  const [userCommunities, setUserCommunities] = useState<Community[]>([]);
  const [userTeams, setUserTeams] = useState<Team[]>([]);
  const [loadingEvents, setLoadingEvents] = useState(false);
  const [loadingCommunities, setLoadingCommunities] = useState(false);
  const [loadingTeams, setLoadingTeams] = useState(false);

  // Загрузка созданных пользователем мероприятий, сообществ и команд
  useEffect(() => {
    if (activeTab === "Creations") {
      if (activeCreationTab === "events") {
        loadUserEvents();
      } else {
        loadUserCommunities();
      }
    } else if (activeTab === "Teams") {
      loadUserTeams();
    }
  }, [activeTab, activeCreationTab]);

  const loadUserEvents = async () => {
    try {
      setLoadingEvents(true);
      const response = await fetch("http://localhost:5000/api/events/user/my-events", {
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
        },
      });

      if (response.ok) {
        const data = await response.json();
        
        const formattedEvents = data.events.map((event: any) => ({
          id: event._id,
          title: event.title,
          date: new Date(event.startDate).getTime(),
          location: event.location || "Онлайн",
          isOnline: event.format === 'online',
          organizer: { 
            name: event.organizerId?.name || event.organizerId?.companyName || "Организатор",
            avatar: event.organizerId?.avatar || "/avatars/default.jpg"
          },
          joined: true,
          status: event.status,
          category: event.category,
          format: event.format,
          maxParticipants: event.maxParticipants,
          currentParticipants: event.currentParticipants,
          description: event.description,
          tags: event.tags || [],
          price: event.price,
          currency: event.currency,
          prizeFund: event.prizeFund,
          isFree: event.isFree
        }));

        setUserEvents(formattedEvents);
      } else {
        console.error("Ошибка загрузки созданных мероприятий");
      }
    } catch (error) {
      console.error("Ошибка загрузки мероприятий:", error);
    } finally {
      setLoadingEvents(false);
    }
  };

  const loadUserCommunities = async () => {
    try {
      setLoadingCommunities(true);
      const response = await fetch("http://localhost:5000/api/communities/user/my", {
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
        },
      });

      if (response.ok) {
        const data = await response.json();
        setUserCommunities(data.communities || []);
      } else {
        console.error("Ошибка загрузки сообществ пользователя:", response.status);
        await loadAllCommunitiesAndFilter();
      }
    } catch (error) {
      console.error("Ошибка загрузки сообществ:", error);
      await loadAllCommunitiesAndFilter();
    } finally {
      setLoadingCommunities(false);
    }
  };

  // Загрузка команд пользователя
  const loadUserTeams = async () => {
    try {
      setLoadingTeams(true);
      const response = await fetch("http://localhost:5000/api/teams/user/teams", {
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
        },
      });

      if (response.ok) {
        const data = await response.json();
        console.log('Загружены команды пользователя:', data);
        
        if (data.success && data.data) {
          // Преобразуем данные команд в нужный формат
          const formattedTeams = data.data.map((team: any) => ({
            _id: team._id,
            id: team._id,
            name: team.name,
            description: team.description,
            fullDescription: team.fullDescription || '',
            category: team.category,
            location: team.location,
            founded: team.founded,
            tags: team.tags || [],
            skills: team.skills || [],
            contactEmail: team.contactEmail,
            discordLink: team.discordLink || '',
            telegramLink: team.telegramLink || '',
            isRecruiting: team.isRecruiting,
            isFormed: team.isFormed || false,
            openToProjects: team.openToProjects,
            lookingForRoles: team.lookingForRoles || [],
            creatorId: team.creatorId,
            creatorType: team.creatorType,
            creatorName: team.creatorName,
            membersCount: team.membersCount || 1,
            projectsCount: team.projectsCount || 0,
            status: team.status || 'recruiting',
            createdAt: team.createdAt,
            updatedAt: team.updatedAt
          }));
          
          setUserTeams(formattedTeams);
        }
      } else {
        console.error("Ошибка загрузки команд пользователя:", response.status);
      }
    } catch (error) {
      console.error("Ошибка загрузки команд:", error);
    } finally {
      setLoadingTeams(false);
    }
  };

  // Fallback функция, если основной эндпоинт не работает
  const loadAllCommunitiesAndFilter = async () => {
    try {
      const response = await fetch("http://localhost:5000/api/communities", {
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
        },
      });

      if (response.ok) {
        const data = await response.json();
        // Фильтруем сообщества по ownerId (нужно получить userId из профиля)
        const userResponse = await fetch("http://localhost:5000/api/auth/check", {
          credentials: "include",
        });
        
        if (userResponse.ok) {
          const userData = await userResponse.json();
          const userId = userData.user?._id;
          
          if (userId) {
            const userOwnedCommunities = data.communities.filter((community: Community) => {
              return community.ownerId === userId;
            });
            setUserCommunities(userOwnedCommunities);
          }
        }
      }
    } catch (error) {
      console.error("Ошибка в fallback загрузке сообществ:", error);
    }
  };

  const getCategoryIcon = (category?: string) => {
    switch (category) {
      case 'hackathon':
        return <FiAward className="w-4 h-4" />;
      case 'conference':
        return <FiUsers className="w-4 h-4" />;
      case 'workshop':
        return <FiEdit className="w-4 h-4" />;
      case 'meetup':
        return <FiUsers className="w-4 h-4" />;
      default:
        return <FiCalendar className="w-4 h-4" />;
    }
  };

  const getCategoryName = (category?: string) => {
    switch (category) {
      case 'hackathon': return 'Хакатон';
      case 'meetup': return 'Митап';
      case 'conference': return 'Конференция';
      case 'workshop': return 'Воркшоп';
      case 'contest': return 'Контест';
      case 'other': return 'Другое';
      default: return 'Событие';
    }
  };

  const getTeamCategoryIcon = (category: string) => {
    switch (category) {
      case 'technical':
        return <FiBriefcase className="w-4 h-4 text-blue-500" />;
      case 'creative':
        return <FiEdit className="w-4 h-4 text-purple-500" />;
      case 'research':
        return <FiAward className="w-4 h-4 text-emerald-500" />;
      default:
        return <FiUsers className="w-4 h-4" />;
    }
  };

  const getTeamCategoryName = (category: string) => {
    switch (category) {
      case 'technical': return 'Техническая';
      case 'creative': return 'Креативная';
      case 'research': return 'Исследовательская';
      default: return category;
    }
  };

  const getTeamStatusBadge = (status: string, isRecruiting: boolean) => {
    if (isRecruiting) {
      return {
        text: 'Набор открыт',
        class: 'bg-gradient-to-r from-green-900/50 to-emerald-900/30 text-green-400 border border-green-800/50'
      };
    }
    
    switch (status) {
      case 'active':
        return {
          text: 'Активна',
          class: 'bg-gradient-to-r from-blue-900/50 to-blue-900/30 text-blue-400 border border-blue-800/50'
        };
      case 'planning':
        return {
          text: 'Планирование',
          class: 'bg-gradient-to-r from-yellow-900/50 to-amber-900/30 text-yellow-400 border border-yellow-800/50'
        };
      default:
        return {
          text: status,
          class: 'bg-zinc-900 text-gray-400 border border-yellow-600/20'
        };
    }
  };

  const getCommunityTypeIcon = (type: 'public' | 'private' | 'closed') => {
    switch (type) {
      case 'public':
        return <FiGlobe className="w-4 h-4 text-green-500" />;
      case 'private':
        return <FiLock className="w-4 h-4 text-yellow-500" />;
      case 'closed':
        return <FiUsersIcon className="w-4 h-4 text-blue-500" />;
    }
  };

  const getCommunityTypeText = (type: 'public' | 'private' | 'closed') => {
    switch (type) {
      case 'public': return 'Публичное';
      case 'private': return 'Частное';
      case 'closed': return 'Закрытое';
    }
  };

  const getCommunityCategoryName = (category?: string) => {
    switch (category) {
      case 'it': return 'IT & Разработка';
      case 'design': return 'Дизайн';
      case 'startups': return 'Стартапы';
      case 'science': return 'Наука';
      case 'career': return 'Карьера';
      case 'education': return 'Образование';
      default: return 'Другое';
    }
  };

  const handleViewEvent = (eventId: string) => {
    router.push(`/store/events/${eventId}`);
  };

  const handleEditEvent = (eventId: string) => {
    router.push(`/store/events/${eventId}/edit`);
  };

  const handleCreateEvent = () => {
    window.open('/store/events/create', '_blank');
  };

  const handleViewCommunity = (slug: string) => {
    router.push(`/store/community/${slug}`);
  };

  const handleEditCommunity = (communityId: string) => {
    router.push(`/store/community/edit/${communityId}`);
  };

  const handleCreateCommunity = () => {
    router.push('/store/community/create');
  };

  const handleViewTeam = (teamName: string) => {
    const formattedName = teamName.toLowerCase().replace(/\s+/g, '-');
    router.push(`/store/team/${formattedName}`);
  };

  const handleEditTeam = (teamId: string) => {
    // Можно добавить страницу редактирования команды
    console.log('Edit team:', teamId);
    // router.push(`/store/team/${teamId}/edit`);
  };

  const handleCreateTeam = () => {
    router.push('/store/team/create');
  };

  const renderEventsContent = () => {
    if (loadingEvents) {
      return (
        <div className="flex flex-col items-center justify-center py-12 space-y-4">
          <div className="animate-spin rounded-full h-12 w-12 border-t-4 border-b-4 border-indigo-500"></div>
          <p className="text-gray-500 dark:text-gray-400">Загрузка ваших мероприятий...</p>
        </div>
      );
    }

    if (userEvents.length === 0) {
      return (
        <motion.div 
          className="text-center py-16 border-2 border-dashed border-gray-300 dark:border-gray-700 rounded-2xl mt-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <div className="w-20 h-20 mx-auto mb-6 bg-gradient-to-r from-indigo-100 to-purple-100 dark:from-gray-800 dark:to-gray-900 rounded-full flex items-center justify-center">
            <FiCalendar className="w-10 h-10 text-indigo-400 dark:text-indigo-500" />
          </div>
          <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
            Нет созданных мероприятий
          </h3>
          <p className="text-gray-500 dark:text-gray-400 mb-6 max-w-md mx-auto">
            Создайте свое первое мероприятие и пригласите участников
          </p>
          <motion.button
            onClick={handleCreateEvent}
            className="px-6 py-3 bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-lg hover:from-indigo-600 hover:to-purple-700 transition font-medium shadow-lg"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Создать мероприятие
          </motion.button>
        </motion.div>
      );
    }

    return (
      <div className="space-y-6 mt-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
            Мои мероприятия ({userEvents.length})
          </h3>
          <motion.button
            onClick={handleCreateEvent}
            className="px-4 py-2 bg-indigo-500 text-white rounded-lg hover:bg-indigo-600 transition font-medium text-sm"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            + Новое мероприятие
          </motion.button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {userEvents.map((event) => (
            <motion.div
              key={event.id}
              className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden border border-gray-200 dark:border-gray-700 hover:shadow-xl transition-shadow duration-300"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
            >
              {/* Header */}
              <div className="p-5 border-b border-gray-100 dark:border-gray-700">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium ${
                        event.status === 'published'
                          ? 'bg-green-100 text-green-800 dark:bg-green-800 dark:text-green-100'
                          : 'bg-yellow-100 text-yellow-800 dark:bg-yellow-800 dark:text-yellow-100'
                      }`}>
                        {event.status === 'published' ? 'Опубликовано' : 'Черновик'}
                      </span>
                      <span className="inline-flex items-center gap-1 px-3 py-1 bg-indigo-100 dark:bg-indigo-900 text-indigo-800 dark:text-indigo-100 rounded-full text-xs font-medium">
                        {getCategoryIcon(event.category)}
                        {getCategoryName(event.category)}
                      </span>
                    </div>
                    
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2 line-clamp-2">
                      {event.title}
                    </h3>
                    
                    {event.description && (
                      <p className="text-gray-600 dark:text-gray-300 text-sm line-clamp-2">
                        {event.description}
                      </p>
                    )}
                  </div>
                </div>
              </div>

              {/* Details */}
              <div className="p-5">
                <div className="space-y-3">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 rounded-lg bg-blue-50 dark:bg-blue-900/30 flex items-center justify-center">
                      <FiCalendar className="w-4 h-4 text-blue-500" />
                    </div>
                    <div className="text-sm">
                      <div className="text-gray-500 dark:text-gray-400">Дата</div>
                      <div className="font-medium text-gray-900 dark:text-white">
                        {new Date(event.date).toLocaleDateString('ru-RU', {
                          day: 'numeric',
                          month: 'short',
                          hour: '2-digit',
                          minute: '2-digit'
                        })}
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 rounded-lg bg-purple-50 dark:bg-purple-900/30 flex items-center justify-center">
                      {event.isOnline ? (
                        <FiMapPin className="w-4 h-4 text-purple-500" />
                      ) : (
                        <FiMapPin className="w-4 h-4 text-purple-500" />
                      )}
                    </div>
                    <div className="text-sm">
                      <div className="text-gray-500 dark:text-gray-400">Формат</div>
                      <div className="font-medium text-gray-900 dark:text-white">
                        {event.isOnline ? 'Онлайн' : event.location}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 rounded-lg bg-green-50 dark:bg-green-900/30 flex items-center justify-center">
                      <FiUsers className="w-4 h-4 text-green-500" />
                    </div>
                    <div className="text-sm">
                      <div className="text-gray-500 dark:text-gray-400">Участники</div>
                      <div className="font-medium text-gray-900 dark:text-white">
                        {event.currentParticipants || 0} / {event.maxParticipants || '∞'}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Tags */}
                {event.tags && event.tags.length > 0 && (
                  <div className="mt-4">
                    <div className="flex flex-wrap gap-2">
                      {event.tags.slice(0, 3).map((tag, idx) => (
                        <span 
                          key={idx}
                          className="px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-full text-xs"
                        >
                          {tag}
                        </span>
                      ))}
                      {event.tags.length > 3 && (
                        <span className="px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-500 dark:text-gray-400 rounded-full text-xs">
                          +{event.tags.length - 3}
                        </span>
                      )}
                    </div>
                  </div>
                )}
              </div>

              {/* Actions */}
              <div className="px-5 py-4 bg-gray-50 dark:bg-gray-900/50 border-t border-gray-100 dark:border-gray-700">
                <div className="flex items-center justify-between">
                  <motion.button
                    className="px-4 py-2 bg-indigo-500 text-white rounded-lg hover:bg-indigo-600 transition font-medium text-sm flex items-center space-x-2"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => handleEditEvent(event.id)}
                  >
                    <FiEdit className="w-4 h-4" />
                    <span>Редактировать</span>
                  </motion.button>
                  
                  <motion.button
                    className="px-4 py-2 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition font-medium text-sm flex items-center space-x-2"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => handleViewEvent(event.id)}
                  >
                    <FiEye className="w-4 h-4" />
                    <span>Просмотр</span>
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    );
  };

  const renderCommunitiesContent = () => {
    if (loadingCommunities) {
      return (
        <div className="flex flex-col items-center justify-center py-12 space-y-4">
          <div className="animate-spin rounded-full h-12 w-12 border-t-4 border-b-4 border-green-500"></div>
          <p className="text-gray-500 dark:text-gray-400">Загрузка ваших сообществ...</p>
        </div>
      );
    }

    if (userCommunities.length === 0) {
      return (
        <motion.div 
          className="text-center py-16 border-2 border-dashed border-gray-300 dark:border-gray-700 rounded-2xl mt-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <div className="w-20 h-20 mx-auto mb-6 bg-gradient-to-r from-green-100 to-emerald-100 dark:from-gray-800 dark:to-gray-900 rounded-full flex items-center justify-center">
            <FiUsers className="w-10 h-10 text-green-400 dark:text-green-500" />
          </div>
          <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
            Нет созданных сообществ
          </h3>
          <p className="text-gray-500 dark:text-gray-400 mb-6 max-w-md mx-auto">
            Создайте свое первое сообщество и объединяйте людей вокруг общих интересов
          </p>
          <motion.button
            onClick={handleCreateCommunity}
            className="px-6 py-3 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-lg hover:from-green-600 hover:to-emerald-700 transition font-medium shadow-lg"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Создать сообщество
          </motion.button>
        </motion.div>
      );
    }

    return (
      <div className="space-y-6 mt-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
            Мои сообщества ({userCommunities.length})
          </h3>
          <motion.button
            onClick={handleCreateCommunity}
            className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition font-medium text-sm"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            + Новое сообщество
          </motion.button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {userCommunities.map((community) => (
            <motion.div
              key={community._id}
              className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden border border-gray-200 dark:border-gray-700 hover:shadow-xl transition-shadow duration-300"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
            >
              {/* Header */}
              <div className="p-5 border-b border-gray-100 dark:border-gray-700">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="inline-flex items-center gap-1 px-3 py-1 bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-100 rounded-full text-xs font-medium">
                        {getCommunityTypeIcon(community.type)}
                        {getCommunityTypeText(community.type)}
                      </span>
                      {community.category && (
                        <span className="inline-flex items-center gap-1 px-3 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-100 rounded-full text-xs font-medium">
                          {getCommunityCategoryName(community.category)}
                        </span>
                      )}
                    </div>
                    
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
                      {community.name}
                    </h3>
                    
                    <p className="text-gray-600 dark:text-gray-300 text-sm line-clamp-2">
                      {community.shortDescription || community.description}
                    </p>
                  </div>
                </div>
              </div>

              {/* Details */}
              <div className="p-5">
                <div className="space-y-3">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 rounded-lg bg-green-50 dark:bg-green-900/30 flex items-center justify-center">
                      <FiUsers className="w-4 h-4 text-green-500" />
                    </div>
                    <div className="text-sm">
                      <div className="text-gray-500 dark:text-gray-400">Участники</div>
                      <div className="font-medium text-gray-900 dark:text-white">
                        {community.membersCount.toLocaleString()} человек
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 rounded-lg bg-blue-50 dark:bg-blue-900/30 flex items-center justify-center">
                      <FiMessageSquare className="w-4 h-4 text-blue-500" />
                    </div>
                    <div className="text-sm">
                      <div className="text-gray-500 dark:text-gray-400">Посты</div>
                      <div className="font-medium text-gray-900 dark:text-white">
                        {community.postsCount || 0}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 rounded-lg bg-purple-50 dark:bg-purple-900/30 flex items-center justify-center">
                      <FiMapPin className="w-4 h-4 text-purple-500" />
                    </div>
                    <div className="text-sm">
                      <div className="text-gray-500 dark:text-gray-400">Локация</div>
                      <div className="font-medium text-gray-900 dark:text-white">
                        {community.location?.city || 'Онлайн'} {community.location?.country && `, ${community.location.country}`}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Tags */}
                {community.tags && community.tags.length > 0 && (
                  <div className="mt-4">
                    <div className="flex flex-wrap gap-2">
                      {community.tags.slice(0, 3).map((tag, idx) => (
                        <span 
                          key={idx}
                          className="px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-full text-xs"
                        >
                          #{tag}
                        </span>
                      ))}
                      {community.tags.length > 3 && (
                        <span className="px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-500 dark:text-gray-400 rounded-full text-xs">
                          +{community.tags.length - 3}
                        </span>
                      )}
                    </div>
                  </div>
                )}
              </div>

              {/* Actions */}
              <div className="px-5 py-4 bg-gray-50 dark:bg-gray-900/50 border-t border-gray-100 dark:border-gray-700">
                <div className="flex items-center justify-between">
                  <motion.button
                    className="px-4 py-2 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition font-medium text-sm flex items-center space-x-2"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => handleViewCommunity(community.slug)}
                  >
                    <FiEye className="w-4 h-4" />
                    <span>Перейти</span>
                  </motion.button>
                  
                  <div className="flex items-center space-x-2">
                    <span className="text-xs text-gray-500 dark:text-gray-400">
                      Создано: {new Date(community.createdAt).toLocaleDateString('ru-RU')}
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    );
  };

  const renderTeamsContent = () => {
    if (loadingTeams) {
      return (
        <div className="flex flex-col items-center justify-center py-12 space-y-4">
          <div className="animate-spin rounded-full h-12 w-12 border-t-4 border-b-4 border-yellow-500"></div>
          <p className="text-gray-500 dark:text-gray-400">Загрузка ваших команд...</p>
        </div>
      );
    }

    if (userTeams.length === 0) {
      return (
        <motion.div 
          className="text-center py-16 border-2 border-dashed border-gray-300 dark:border-gray-700 rounded-2xl mt-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <div className="w-20 h-20 mx-auto mb-6 bg-gradient-to-r from-yellow-100 to-amber-100 dark:from-gray-800 dark:to-gray-900 rounded-full flex items-center justify-center">
            <FiUsers className="w-10 h-10 text-yellow-400 dark:text-yellow-500" />
          </div>
          <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
            Нет созданных команд
          </h3>
          <p className="text-gray-500 dark:text-gray-400 mb-6 max-w-md mx-auto">
            Создайте свою первую команду и находите единомышленников для совместных проектов
          </p>
          <motion.button
            onClick={handleCreateTeam}
            className="px-6 py-3 bg-gradient-to-r from-yellow-500 to-amber-600 text-white rounded-lg hover:from-yellow-600 hover:to-amber-700 transition font-medium shadow-lg"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Создать команду
          </motion.button>
        </motion.div>
      );
    }

    return (
      <div className="space-y-6 mt-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
            Мои команды ({userTeams.length})
          </h3>
          <motion.button
            onClick={handleCreateTeam}
            className="px-4 py-2 bg-gradient-to-r from-yellow-600 to-yellow-500 hover:from-yellow-500 hover:to-yellow-400 text-black rounded-lg font-bold transition text-sm"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            + Новая команда
          </motion.button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {userTeams.map((team) => {
            const statusBadge = getTeamStatusBadge(team.status, team.isRecruiting);
            
            return (
              <motion.div
                key={team._id}
                className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden border border-gray-200 dark:border-gray-700 hover:shadow-xl transition-shadow duration-300"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
              >
                {/* Header */}
                <div className="p-5 border-b border-gray-100 dark:border-gray-700">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium ${statusBadge.class}`}>
                          {statusBadge.text}
                        </span>
                        <span className="inline-flex items-center gap-1 px-3 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-100 rounded-full text-xs font-medium">
                          {getTeamCategoryIcon(team.category)}
                          {getTeamCategoryName(team.category)}
                        </span>
                      </div>
                      
                      <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
                        {team.name}
                      </h3>
                      
                      <p className="text-gray-600 dark:text-gray-300 text-sm line-clamp-2">
                        {team.description}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Details */}
                <div className="p-5">
                  <div className="space-y-3">
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 rounded-lg bg-blue-50 dark:bg-blue-900/30 flex items-center justify-center">
                        <FiUsers className="w-4 h-4 text-blue-500" />
                      </div>
                      <div className="text-sm">
                        <div className="text-gray-500 dark:text-gray-400">Участники</div>
                        <div className="font-medium text-gray-900 dark:text-white">
                          {team.membersCount} человек
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 rounded-lg bg-purple-50 dark:bg-purple-900/30 flex items-center justify-center">
                        <FiBriefcase className="w-4 h-4 text-purple-500" />
                      </div>
                      <div className="text-sm">
                        <div className="text-gray-500 dark:text-gray-400">Проекты</div>
                        <div className="font-medium text-gray-900 dark:text-white">
                          {team.projectsCount}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 rounded-lg bg-green-50 dark:bg-green-900/30 flex items-center justify-center">
                        <FiMapPin className="w-4 h-4 text-green-500" />
                      </div>
                      <div className="text-sm">
                        <div className="text-gray-500 dark:text-gray-400">Локация</div>
                        <div className="font-medium text-gray-900 dark:text-white">
                          {team.location}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Skills */}
                  {team.skills && team.skills.length > 0 && (
                    <div className="mt-4">
                      <div className="text-xs text-gray-500 dark:text-gray-400 mb-2">Навыки:</div>
                      <div className="flex flex-wrap gap-1">
                        {team.skills.slice(0, 4).map((skill, idx) => (
                          <span 
                            key={idx}
                            className="px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded text-xs"
                          >
                            {skill}
                          </span>
                        ))}
                        {team.skills.length > 4 && (
                          <span className="px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-500 dark:text-gray-400 rounded text-xs">
                            +{team.skills.length - 4}
                          </span>
                        )}
                      </div>
                    </div>
                  )}

                  {/* Looking for roles */}
                  {team.isRecruiting && team.lookingForRoles && team.lookingForRoles.length > 0 && (
                    <div className="mt-4">
                      <div className="text-xs text-gray-500 dark:text-gray-400 mb-2">Ищут:</div>
                      <div className="flex flex-wrap gap-1">
                        {team.lookingForRoles.slice(0, 3).map((role, idx) => (
                          <span 
                            key={idx}
                            className="px-2 py-1 bg-yellow-50 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-300 rounded text-xs"
                          >
                            {role}
                          </span>
                        ))}
                        {team.lookingForRoles.length > 3 && (
                          <span className="px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-500 dark:text-gray-400 rounded text-xs">
                            +{team.lookingForRoles.length - 3}
                          </span>
                        )}
                      </div>
                    </div>
                  )}
                </div>

                {/* Actions */}
                <div className="px-5 py-4 bg-gray-50 dark:bg-gray-900/50 border-t border-gray-100 dark:border-gray-700">
                  <div className="flex items-center justify-between">
                    <motion.button
                      className="px-4 py-2 bg-gradient-to-r from-yellow-600 to-yellow-500 hover:from-yellow-500 hover:to-yellow-400 text-black font-bold rounded-lg transition text-sm"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => handleViewTeam(team.name)}
                    >
                      Подробнее
                    </motion.button>
                    
                    <div className="flex items-center space-x-2">
                      <span className="text-xs text-gray-500 dark:text-gray-400">
                        Создано: {new Date(team.createdAt).toLocaleDateString('ru-RU')}
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    );
  };

  const renderCreationsContent = () => {
    return (
      <div className="mt-6">
        {/* Вкладки внутри раздела Creations */}
        <div className="mb-6 border-b border-gray-200 dark:border-gray-700">
          <nav className="flex space-x-6">
            <motion.button
              className={`py-3 px-1 border-b-2 transition ${
                activeCreationTab === "events"
                  ? "border-indigo-600 dark:border-indigo-400 text-indigo-600 dark:text-indigo-400 font-medium"
                  : "border-transparent hover:border-indigo-600 dark:hover:border-indigo-400 hover:text-indigo-600 dark:hover:text-indigo-400 text-gray-600 dark:text-gray-300"
              }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setActiveCreationTab("events")}
            >
              <div className="flex items-center space-x-2">
                <FiCalendar className="w-4 h-4" />
                <span>Мероприятия</span>
                {userEvents.length > 0 && (
                  <span className="px-2 py-0.5 bg-indigo-100 dark:bg-indigo-900 text-indigo-800 dark:text-indigo-100 rounded-full text-xs">
                    {userEvents.length}
                  </span>
                )}
              </div>
            </motion.button>
            
            <motion.button
              className={`py-3 px-1 border-b-2 transition ${
                activeCreationTab === "communities"
                  ? "border-green-600 dark:border-green-400 text-green-600 dark:text-green-400 font-medium"
                  : "border-transparent hover:border-green-600 dark:hover:border-green-400 hover:text-green-600 dark:hover:text-green-400 text-gray-600 dark:text-gray-300"
              }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setActiveCreationTab("communities")}
            >
              <div className="flex items-center space-x-2">
                <FiUsers className="w-4 h-4" />
                <span>Сообщества</span>
                {userCommunities.length > 0 && (
                  <span className="px-2 py-0.5 bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-100 rounded-full text-xs">
                    {userCommunities.length}
                  </span>
                )}
              </div>
            </motion.button>
          </nav>
        </div>

        {/* Контент выбранной вкладки */}
        {activeCreationTab === "events" ? renderEventsContent() : renderCommunitiesContent()}
      </div>
    );
  };

  const renderContent = () => {
    switch (activeTab) {
      case "Profile":
        return (
          <div className="mt-6">
            <h3 className="text-lg font-semibold mb-3 text-gray-900 dark:text-gray-100">Ваши посты</h3>
            <div className="space-y-4">
              {posts.filter((p) => p.author.name === profile.name).length === 0 && (
                <div className="text-sm text-gray-500 dark:text-gray-400">У вас ещё нет публикаций.</div>
              )}
              {posts
                .filter((p) => p.author.name === profile.name)
                .map((p) => (
                  <motion.div
                    key={p.id}
                    className="bg-white/60 dark:bg-gray-800/60 border border-gray-200/50 dark:border-gray-700/50 rounded-xl p-4"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="flex justify-between items-start">
                      <div>
                        <div className="font-medium text-gray-900 dark:text-gray-100">{p.content}</div>
                        {p.image && <img src={p.image} alt="Пост" className="mt-3 max-h-48 rounded-lg object-cover" />}
                        <div className="text-xs text-gray-400 dark:text-gray-500 mt-1">{new Date(p.createdAt).toLocaleString()}</div>
                      </div>
                      <div className="text-sm text-gray-500 dark:text-gray-400">
                        ❤ {p.likes} · 💬 {p.comments.length}
                      </div>
                    </div>
                  </motion.div>
                ))}
            </div>
          </div>
        );
      
      case "Creations":
        return renderCreationsContent();
      
      case "Teams":
        return renderTeamsContent();
      
      default:
        return (
          <div className="mt-6">
            <h3 className="text-lg font-semibold mb-3 text-gray-900 dark:text-gray-100">{activeTab}</h3>
            <div className="text-sm text-gray-500 dark:text-gray-400 text-center py-8">
              Раздел {activeTab} находится в разработке
            </div>
          </div>
        );
    }
  };

  return (
    <div className="max-w-7xl mx-auto p-4">
      <motion.div
        className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-md border border-gray-200/50 dark:border-gray-700/50 rounded-xl overflow-hidden shadow-lg transition-all duration-300 hover:shadow-xl relative"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <div className="relative h-56 bg-gray-100 dark:bg-gray-700">
          {profile.cover ? (
            <img src={profile.cover} alt="cover" className="w-full h-full object-cover" style={{ objectPosition: "100% 1.6%" }} />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-gray-400 dark:text-gray-500 bg-gradient-to-r from-gray-200 to-gray-300 dark:from-gray-700 dark:to-gray-800">
              <FiCamera className="mr-2" /> Фон профиля
            </div>
          )}
          <label className="absolute top-4 right-4 bg-white/90 dark:bg-gray-800/90 backdrop-blur rounded-full p-2 cursor-pointer shadow hover:bg-white dark:hover:bg-gray-700 transition">
            <input
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) => {
                if (e.target.files && e.target.files[0]) uploadCover(e.target.files[0]);
              }}
            />
            <FiCamera className="text-gray-600 dark:text-gray-300" />
          </label>
        </div>
        {profile.cover && (
          <div
            className="absolute left-0 right-0"
            style={{
              top: "13rem",
              bottom: 0,
              backgroundImage: `url(${profile.cover})`,
              backgroundSize: "cover",
              backgroundPosition: "50% 55.5%",
              filter: "blur(5px)",
              opacity: 0.3,
            }}
          />
        )}
        <div className="relative p-6 z-10">
          <div className="flex items-start -mt-20">
            <div className="relative">
              <div className="rounded-full w-32 h-48 overflow-hidden border-4 border-white dark:border-gray-800 bg-gray-100 dark:bg-gray-700 shadow-lg">
                <img src={profile.avatar || "/avatars/default.jpg"} alt="Ваш аватар" className="w-full h-full object-cover" />
              </div>
              <label className="absolute bottom-2 right-2 bg-gradient-to-r from-indigo-600 to-purple-600 text-white p-2 rounded-full cursor-pointer hover:from-indigo-700 hover:to-purple-700 transition shadow-md">
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => {
                    if (e.target.files && e.target.files[0]) uploadAvatar(e.target.files[0]);
                  }}
                />
                <FiCamera size={16} />
              </label>
            </div>
            <div className="ml-6 mt-12 flex-1">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">{profile.name}</h2>
              <p className="text-gray-600 dark:text-gray-300 mt-1">{profile.bio}</p>
              <div className="flex items-center mt-4 space-x-6 text-sm text-gray-600 dark:text-gray-300">
                <div className="flex items-center">
                  <span className="font-semibold text-gray-900 dark:text-gray-100 mr-1">0</span> connections
                </div>
                <div className="flex items-center">
                  <span className="font-semibold text-gray-900 dark:text-gray-100 mr-1">0</span> posts
                </div>
                {profile.userType === "legal" && (
                  <>
                    <motion.button
                      onClick={() => router.push("/programm/add-vacancy")}
                      className="py-3 px-1 border-b-2 border-transparent hover:border-indigo-600 dark:hover:border-indigo-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      Вакансии
                    </motion.button>
                    <motion.button
                      onClick={() => router.push("/platform/admin")}
                      className="py-3 px-1 border-b-2 border-transparent hover:border-indigo-600 dark:hover:border-indigo-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      Курсы
                    </motion.button>
                    <motion.button
                      onClick={() => router.push("/science1")}
                      className="py-3 px-1 border-b-2 border-transparent hover:border-indigo-600 dark:hover:border-indigo-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      Наука
                    </motion.button>
                  </>
                )}
              </div>
            </div>
            <ProfileEditModal profile={profile} onSave={saveProfileSimple} />
          </div>
          <div className="mt-8 border-b border-gray-200 dark:border-gray-700">
            <nav className="flex space-x-6 text-gray-600 dark:text-gray-300">
              {["Profile", "Gallery", "Portfolio", "Connections", "Creations", "Teams"].map((item) => (
                <motion.button
                  key={item}
                  className={`py-3 px-1 border-b-2 transition ${
                    activeTab === item
                      ? "border-indigo-600 dark:border-indigo-400 text-indigo-600 dark:text-indigo-400 font-medium"
                      : "border-transparent hover:border-indigo-600 dark:hover:border-indigo-400 hover:text-indigo-600 dark:hover:text-indigo-400"
                  }`}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setActiveTab(item as any)}
                >
                  {item}
                </motion.button>
              ))}
            </nav>
          </div>
        </div>
      </motion.div>
      
      {/* Контент выбранной вкладки */}
      {renderContent()}
    </div>
  );
};

export default ProfilePage;