// platform/components/EventsPage.tsx
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  FiCalendar, 
  FiBookmark, 
  FiCheck, 
  FiUsers, 
  FiMapPin, 
  FiExternalLink,
  FiEdit,
  FiEye,
  FiGlobe,
  FiDollarSign,
  FiAward
} from "react-icons/fi";
import { toast } from "react-hot-toast";
import { useRouter } from "next/navigation";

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

interface EventsPageProps {
  events: Event[];
  eventTab: "upcoming" | "mine" | "past";
  setEventTab: (tab: "upcoming" | "mine" | "past") => void;
  setEvents: React.Dispatch<React.SetStateAction<Event[]>>;
}

const EventsPage: React.FC<EventsPageProps> = ({
  events,
  eventTab,
  setEventTab,
  setEvents,
}) => {
  const [loading, setLoading] = useState(false);
  const [userEvents, setUserEvents] = useState<Event[]>([]);
  const router = useRouter();

  // Загрузка мероприятий пользователя из БД
  const loadUserEvents = async () => {
    try {
      setLoading(true);
      const response = await fetch("http://localhost:5000/api/events/user/my-events", {
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
        },
      });

      if (response.ok) {
        const data = await response.json();
        console.log('Loaded user events:', data);
        
        // Преобразуем данные из БД в формат компонента
        const formattedEvents = data.events.map((event: any) => ({
          id: event._id,
          title: event.title,
          date: new Date(event.startDate).getTime(),
          location: event.location || "Онлайн",
          isOnline: event.format === 'online',
          organizer: { 
            name: event.organizerId?.name || "Организатор",
            avatar: event.organizerId?.avatar || "/avatars/default.jpg"
          },
          joined: true, // Пользователь является организатором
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

        console.log('Formatted events:', formattedEvents);
        setUserEvents(formattedEvents);
        
        // Обновляем общий список событий
        setEvents(prev => {
          const existingIds = new Set(prev.map(e => e.id));
          const newEvents = formattedEvents.filter((e: Event) => !existingIds.has(e.id));
          return [...newEvents, ...prev]; // Новые события в начале
        });
      } else {
        console.error("Ошибка загрузки мероприятий пользователя");
      }
    } catch (error) {
      console.error("Ошибка загрузки мероприятий:", error);
    } finally {
      setLoading(false);
    }
  };

  // Загрузка данных при изменении вкладки
  useEffect(() => {
    if (eventTab === "mine") {
      loadUserEvents();
    }
  }, [eventTab]);

  const handleJoinEvent = async (eventId: string) => {
    try {
      const response = await fetch(`http://localhost:5000/api/events/${eventId}/register`, {
        method: "POST",
        credentials: "include",
      });

      if (response.ok) {
        setEvents((prev) =>
          prev.map((e) => (e.id === eventId ? { ...e, joined: !e.joined } : e))
        );
        toast.success("Вы зарегистрированы на мероприятие!");
      } else {
        toast.error("Ошибка регистрации");
      }
    } catch (error) {
      console.error("Ошибка регистрации:", error);
      toast.error("Ошибка регистрации");
    }
  };

  const handleViewEvent = (eventId: string) => {
    router.push(`/store/events/${eventId}`);
  };

  const handleEditEvent = (eventId: string) => {
    router.push(`/store/events/${eventId}/edit`);
  };

  // Функция для фильтрации мероприятий
  const getFilteredEvents = () => {
    const now = Date.now();
    
    switch (eventTab) {
      case "upcoming":
        return events.filter(e => e.date > now);
      case "mine":
        return userEvents; // Возвращаем мероприятия пользователя
      case "past":
        return events.filter(e => e.date < now);
      default:
        return events;
    }
  };

  // Функция для получения иконки категории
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

  // Функция для получения названия категории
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

  const filteredEvents = getFilteredEvents();

  return (
    <div className="max-w-6xl mx-auto p-4 sm:p-6 space-y-6">
      <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">Events</h2>
      <div className="flex space-x-2">
        {["upcoming", "mine", "past"].map((tab) => (
          <motion.button
            key={tab}
            onClick={() => setEventTab(tab as "upcoming" | "mine" | "past")}
            className={`px-4 py-2 rounded-full text-sm ${
              eventTab === tab 
                ? "bg-indigo-500 text-white shadow-lg" 
                : "bg-gray-200 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600"
            }`}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            {tab === "upcoming" ? "Upcoming" : tab === "mine" ? "My Events" : "Past"}
          </motion.button>
        ))}
      </div>
      
      {loading && eventTab === "mine" ? (
        <div className="flex flex-col items-center justify-center py-12 space-y-4">
          <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-indigo-500"></div>
          <p className="text-gray-500 dark:text-gray-400">Загрузка ваших мероприятий...</p>
        </div>
      ) : (
        <div className="space-y-6">
          {eventTab === "mine" && userEvents.length > 0 && (
            <div className="bg-gradient-to-r from-indigo-50 to-purple-50 dark:from-gray-800 dark:to-gray-900 p-4 rounded-xl border border-indigo-200 dark:border-indigo-800">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                    Мои мероприятия
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {userEvents.length} мероприятий создано
                  </p>
                </div>
                <button 
                  onClick={() => window.open('/store/events/create', '_blank')}
                  className="px-4 py-2 bg-indigo-500 text-white rounded-lg hover:bg-indigo-600 transition font-medium"
                >
                  Создать новое
                </button>
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <AnimatePresence>
              {filteredEvents.map((event, index) => (
                <motion.div
                  key={event.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                  className={`bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden border ${
                    event.status === 'published' 
                      ? 'border-green-200 dark:border-green-800' 
                      : 'border-yellow-200 dark:border-yellow-800'
                  } hover:shadow-xl transition-shadow duration-300`}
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
                        
                        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2 line-clamp-2">
                          {event.title}
                        </h3>
                        
                        {event.description && (
                          <p className="text-gray-600 dark:text-gray-300 text-sm mb-3 line-clamp-2">
                            {event.description}
                          </p>
                        )}
                      </div>
                      
                      <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-white dark:border-gray-700 shadow-md flex-shrink-0 ml-3">
                        <img 
                          src={event.organizer.avatar || "/avatars/default.jpg"} 
                          alt="Organizer" 
                          className="w-full h-full object-cover"
                        />
                      </div>
                    </div>
                    
                    <div className="text-sm text-gray-500 dark:text-gray-400">
                      Организатор: <span className="font-medium text-gray-700 dark:text-gray-300">{event.organizer.name}</span>
                    </div>
                  </div>

                  {/* Details */}
                  <div className="p-5">
                    <div className="grid grid-cols-2 gap-4 mb-4">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 rounded-lg bg-blue-50 dark:bg-blue-900/30 flex items-center justify-center">
                          <FiCalendar className="w-5 h-5 text-blue-500" />
                        </div>
                        <div>
                          <div className="text-sm text-gray-500 dark:text-gray-400">Дата</div>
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
                        <div className="w-10 h-10 rounded-lg bg-purple-50 dark:bg-purple-900/30 flex items-center justify-center">
                          {event.isOnline ? (
                            <FiGlobe className="w-5 h-5 text-purple-500" />
                          ) : (
                            <FiMapPin className="w-5 h-5 text-purple-500" />
                          )}
                        </div>
                        <div>
                          <div className="text-sm text-gray-500 dark:text-gray-400">Формат</div>
                          <div className="font-medium text-gray-900 dark:text-white">
                            {event.isOnline ? 'Онлайн' : event.location}
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4 mb-4">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 rounded-lg bg-green-50 dark:bg-green-900/30 flex items-center justify-center">
                          <FiUsers className="w-5 h-5 text-green-500" />
                        </div>
                        <div>
                          <div className="text-sm text-gray-500 dark:text-gray-400">Участники</div>
                          <div className="font-medium text-gray-900 dark:text-white">
                            {event.currentParticipants || 0} / {event.maxParticipants || '∞'}
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 rounded-lg bg-yellow-50 dark:bg-yellow-900/30 flex items-center justify-center">
                          <FiDollarSign className="w-5 h-5 text-yellow-500" />
                        </div>
                        <div>
                          <div className="text-sm text-gray-500 dark:text-gray-400">Стоимость</div>
                          <div className="font-medium text-gray-900 dark:text-white">
                            {event.isFree ? 'Бесплатно' : `${event.price} ${event.currency || '₸'}`}
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Tags */}
                    {event.tags && event.tags.length > 0 && (
                      <div className="mb-4">
                        <div className="flex flex-wrap gap-2">
                          {event.tags.slice(0, 3).map((tag, idx) => (
                            <span 
                              key={idx}
                              className="px-3 py-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-full text-xs"
                            >
                              {tag}
                            </span>
                          ))}
                          {event.tags.length > 3 && (
                            <span className="px-3 py-1 bg-gray-100 dark:bg-gray-700 text-gray-500 dark:text-gray-400 rounded-full text-xs">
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
                      <div className="flex space-x-2">
                        <motion.button
                          className={`px-4 py-2 rounded-lg font-medium flex items-center space-x-2 ${
                            event.joined 
                              ? "bg-green-500 text-white hover:bg-green-600" 
                              : "bg-indigo-500 text-white hover:bg-indigo-600"
                          }`}
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={() => handleJoinEvent(event.id)}
                        >
                          <FiCheck className="w-4 h-4" />
                          <span>
                            {event.joined 
                              ? (eventTab === "mine" ? "Организатор" : "Участвую") 
                              : "Присоединиться"}
                          </span>
                        </motion.button>
                        
                        {eventTab === "mine" && (
                          <motion.button
                            className="px-4 py-2 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg font-medium hover:bg-gray-300 dark:hover:bg-gray-600 flex items-center space-x-2"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => handleEditEvent(event.id)}
                          >
                            <FiEdit className="w-4 h-4" />
                            <span>Редактировать</span>
                          </motion.button>
                        )}
                      </div>
                      
                      <div className="flex space-x-2">
                        <motion.button
                          className="p-2 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600"
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                        >
                          <FiBookmark className="w-4 h-4" />
                        </motion.button>
                        
                        <motion.button
                          className="p-2 bg-indigo-100 dark:bg-indigo-900 text-indigo-700 dark:text-indigo-300 rounded-lg hover:bg-indigo-200 dark:hover:bg-indigo-800 flex items-center space-x-1"
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={() => handleViewEvent(event.id)}
                        >
                          <FiExternalLink className="w-4 h-4" />
                          <span className="text-sm font-medium">Перейти</span>
                        </motion.button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
          
          {filteredEvents.length === 0 && (
            <motion.div 
              className="text-center py-16 border-2 border-dashed border-gray-300 dark:border-gray-700 rounded-2xl"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              {eventTab === "mine" ? (
                <>
                  <div className="w-24 h-24 mx-auto mb-6 bg-gradient-to-r from-indigo-100 to-purple-100 dark:from-gray-800 dark:to-gray-900 rounded-full flex items-center justify-center">
                    <FiCalendar className="w-12 h-12 text-indigo-400 dark:text-indigo-500" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                    Нет созданных мероприятий
                  </h3>
                  <p className="text-gray-500 dark:text-gray-400 mb-6 max-w-md mx-auto">
                    Создайте свое первое мероприятие и пригласите участников
                  </p>
                  <button 
                    onClick={() => window.open('/store/events/create', '_blank')}
                    className="px-6 py-3 bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-lg hover:from-indigo-600 hover:to-purple-700 transition font-medium shadow-lg"
                  >
                    Создать мероприятие
                  </button>
                </>
              ) : (
                <>
                  <div className="w-24 h-24 mx-auto mb-6 bg-gradient-to-r from-gray-100 to-gray-200 dark:from-gray-800 dark:to-gray-900 rounded-full flex items-center justify-center">
                    <FiCalendar className="w-12 h-12 text-gray-400 dark:text-gray-500" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                    No events in this category
                  </h3>
                  <p className="text-gray-500 dark:text-gray-400">
                    Check back later for new events
                  </p>
                </>
              )}
            </motion.div>
          )}
        </div>
      )}
    </div>
  );
};

export default EventsPage;