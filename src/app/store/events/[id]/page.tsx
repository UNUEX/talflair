// src/app/store/events/[id]/page.tsx
"use client";
import React, { useState, useEffect } from 'react';
import { 
  ArrowLeft, Calendar, MapPin, Clock, Users, 
  Star, Heart, Share2, ChevronRight, Zap, 
  Trophy, Mic, GraduationCap, Briefcase, 
  MessageSquare, Play, ExternalLink, Globe,
  Mail, Phone, User, Tag, Award, Target,
  CheckCircle, XCircle, AlertCircle, Loader2,
  Building, CreditCard, Shield, BookOpen, Database
} from 'lucide-react';
import { useRouter, useParams } from 'next/navigation';
import Link from 'next/link';
import Sidebar from "@/components/sidebar";
import { FiUsers } from 'react-icons/fi';
import toast from 'react-hot-toast';

interface Organizer {
  _id: string;
  name?: string;
  email?: string;
  companyName?: string;
  avatar?: string;
  type?: 'user' | 'legal';
}

interface Event {
  _id: string;
  title: string;
  description: string;
  fullDescription?: string;
  category: string;
  startDate: string;
  endDate: string;
  format: 'online' | 'offline' | 'hybrid';
  location?: string;
  address?: string;
  city?: string;
  onlineLink?: string;
  currentParticipants?: number;
  maxParticipants?: number;
  isFree: boolean;
  price?: number;
  currency?: string;
  requirements?: string[];
  tags?: string[];
  difficulty?: string;
  languages?: string[];
  coverImage?: string;
  gallery?: string[];
  schedule?: { day: string; events: string[] }[];
  prizesDescription?: string;
  prizeFund?: number;
  organizerId: Organizer;
  contactEmail?: string;
  contactPhone?: string;
  website?: string;
  partners?: string[];
  registrationStatus?: string;
  status?: string;
  visibility?: string;
  isMock?: boolean;
}

const EventDetailPage = () => {
  const router = useRouter();
  const params = useParams();
  const eventId = params.id as string;
  
  const [event, setEvent] = useState<Event | null>(null);
  const [isRegistered, setIsRegistered] = useState(false);
  const [isLiked, setIsLiked] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [activeTab, setActiveTab] = useState('about');
const [organizer, setOrganizer] = useState<Organizer | null>(null);

  // Mock данные (такие же как в главной странице)
  const mockEvents: Event[] = [
    {
      _id: 'mock1',
      title: 'AI Hackathon 2024',
      description: '48-часовой хакатон по искусственному интеллекту и машинному обучению для разработчиков и data scientists',
      fullDescription: 'Присоединяйтесь к крупнейшему хакатону по искусственному интеллекту в Казахстане! 48 часов интенсивной работы над реальными кейсами от ведущих компаний. Вас ждут:\n\n• Экспертные сессии от лидеров индустрии\n• Менторская поддержка от опытных разработчиков\n• Призовой фонд 3 000 000 ₸\n• Возможность трудоустройства в партнерские компании\n• Бесплатное питание и напитки на протяжении всего мероприятия\n\nТемы хакатона:\n- Компьютерное зрение\n- Обработка естественного языка\n- Рекомендательные системы\n- Генеративные модели\n\nПодробное расписание будет опубликовано за неделю до начала мероприятия.',
      category: 'hackathon',
      startDate: '2024-12-15T10:00:00',
      endDate: '2024-12-17T18:00:00',
      format: 'hybrid',
      location: 'Astana Hub, Нур-Султан',
      address: 'ул. Мангилик Ел 55/21',
      city: 'Нур-Султан',
      onlineLink: 'https://zoom.us/j/123456789',
      currentParticipants: 87,
      maxParticipants: 150,
      isFree: true,
      price: 0,
      currency: '₸',
      requirements: [
        'Базовые знания Python',
        'Опыт работы с машинным обучением',
        'Собственный ноутбук',
        'Установленные Python 3.8+, Jupyter Notebook'
      ],
      tags: ['AI', 'Machine Learning', 'Python', 'Hackathon', 'Data Science', 'Deep Learning'],
      difficulty: 'intermediate',
      languages: ['русский', 'английский'],
      coverImage: '/events/hackathon.jpg',
      gallery: ['/events/hackathon1.jpg', '/events/hackathon2.jpg'],
      schedule: [
        {
          day: '15 декабря, суббота',
          events: [
            '10:00 - Регистрация и завтрак',
            '11:00 - Открытие хакатона',
            '12:00 - Презентация кейсов',
            '13:00 - Обед',
            '14:00 - Начало работы над проектами',
            '19:00 - Ужин',
            '22:00 - Ночная сессия'
          ]
        },
        {
          day: '16 декабря, воскресенье',
          events: [
            '08:00 - Завтрак',
            '09:00 - Работа над проектами',
            '13:00 - Обед',
            '14:00 - Менторские сессии',
            '19:00 - Ужин',
            '23:00 - Подготовка к презентациям'
          ]
        },
        {
          day: '17 декабря, понедельник',
          events: [
            '09:00 - Завтрак',
            '10:00 - Финальная подготовка',
            '12:00 - Презентации проектов',
            '15:00 - Обед и подведение итогов',
            '17:00 - Церемония награждения',
            '18:00 - Закрытие'
          ]
        }
      ],
      prizesDescription: '🥇 1 место - 1 500 000 ₸ и стажировка в AI Company\n🥈 2 место - 1 000 000 ₸ и менторство от экспертов\n🥉 3 место - 500 000 ₸ и сертификаты на обучение\n\n🎁 Дополнительные призы:\n• Лучший UI/UX - 250 000 ₸\n• Лучшая инновация - 250 000 ₸\n• Приз зрительских симпатий - 200 000 ₸',
      prizeFund: 3000000,
      organizerId: {
        _id: 'org1',
        companyName: 'AI Community Kazakhstan',
        email: 'contact@aikz.kz',
        type: 'legal'
      },
      contactEmail: 'contact@aikz.kz',
      contactPhone: '+7 777 123 4567',
      website: 'https://aikz.kz/hackathon2024',
      partners: ['Microsoft', 'Google', 'NVIDIA', 'Kaspi.kz'],
      registrationStatus: 'open',
      status: 'published',
      visibility: 'public',
      isMock: true
    },
    {
      _id: 'mock2',
      title: 'Blockchain Meetup',
      description: 'Ежемесячная встреча разработчиков блокчейн решений. Обсуждение трендов и кейсов',
      fullDescription: 'Присоединяйтесь к нашему ежемесячному митапу по блокчейн технологиям! Вас ждут:\n\n• Доклады от экспертов индустрии\n• Кейсы реальных проектов\n• Нетворкинг сессия\n• Обсуждение последних трендов в Web3\n\nДля кого этот митап:\n- Разработчики блокчейн решений\n- Инвесторы в крипто проекты\n- Студенты, интересующиеся Web3\n- Предприниматели, ищущие блокчейн решения',
      category: 'meetup',
      startDate: '2024-12-05T19:00:00',
      endDate: '2024-12-05T21:00:00',
      format: 'offline',
      location: 'Almaty Tech Park',
      address: 'ул. Желтоксан 157',
      city: 'Алматы',
      currentParticipants: 45,
      maxParticipants: 80,
      isFree: true,
      price: 0,
      tags: ['Blockchain', 'Web3', 'Crypto', 'Smart Contracts', 'DeFi'],
      organizerId: {
        _id: 'org2',
        companyName: 'Crypto Kazakhstan',
        email: 'info@cryptokz.kz',
        type: 'legal'
      },
      contactEmail: 'info@cryptokz.kz',
      website: 'https://cryptokz.kz',
      partners: ['Binance', 'Ethereum Foundation'],
      registrationStatus: 'open',
      isMock: true
    },
    // ... другие mock события
  ];

  // Загрузка данных мероприятия
  useEffect(() => {
    const fetchEvent = async () => {
      try {
        setLoading(true);

              // Проверяем регистрацию пользователя (для реальных событий)
      if (!eventId.startsWith('mock')) {
        const registrationResponse = await fetch(`http://localhost:5000/api/events/${eventId}/check-registration`, {
          credentials: 'include'
        });
        
        if (registrationResponse.ok) {
          const registrationData = await registrationResponse.json();
          setIsRegistered(registrationData.isRegistered);
        }
      }
        
        // Сначала пробуем получить из БД
        if (!eventId.startsWith('mock')) {
          const response = await fetch(`http://localhost:5000/api/events/${eventId}`, {
            credentials: 'include'
          });
          
          if (response.ok) {
            const data = await response.json();
            setEvent({ ...data.event, isMock: false });

          // Загружаем данные организатора
          if (data.event.organizerId && typeof data.event.organizerId === 'string') {
            await fetchOrganizer(data.event.organizerId, data.event.organizerType);
          } else if (data.event.organizerId && data.event.organizerId._id) {
            // Если организатор уже пришел в ответе
            setOrganizer(data.event.organizerId);
          }

            return;
          }
        }
        
        // Если это mock ID или API вернул ошибку, ищем в mock данных
        const mockEvent = mockEvents.find(e => e._id === eventId);
        if (mockEvent) {
          setEvent(mockEvent);
          setOrganizer(mockEvent.organizerId);
        } else {
          setError('Мероприятие не найдено');
        }
      } catch (error) {
        console.error('Ошибка загрузки:', error);
        // При ошибке сети пробуем найти в mock данных
        const mockEvent = mockEvents.find(e => e._id === eventId);
        if (mockEvent) {
          setEvent(mockEvent);
          setOrganizer(mockEvent.organizerId);
        } else {
          setError('Ошибка загрузки данных. Пожалуйста, проверьте подключение к интернету.');
        }
      } finally {
        setLoading(false);
      }
    };

    if (eventId) {
      fetchEvent();
    }
  }, [eventId]);



  const calculateDurationDays = () => {
  if (!event?.startDate || !event?.endDate) return 0;
  
  try {
    const start = new Date(event.startDate).getTime();
    const end = new Date(event.endDate).getTime();
    
    if (isNaN(start) || isNaN(end)) return 0;
    
    const diffInMs = end - start;
    if (diffInMs < 0) return 0; // Если дата окончания раньше начала
    
    const days = Math.ceil(diffInMs / (1000 * 60 * 60 * 24));
    return isNaN(days) ? 0 : days;
  } catch {
    return 0;
  }
};

// Функция для загрузки данных организатора
const fetchOrganizer = async (organizerId: string, organizerType: string) => {
  try {
    console.log('Загрузка организатора:', { organizerId, organizerType });
    
    // Сначала пробуем получить профиль через публичный API
    try {
      const typeParam = organizerType === 'LegalEntity' ? 'legal' : 'user';
      const profileResponse = await fetch(
        `http://localhost:5000/api/auth/profile/${organizerId}?type=${typeParam}`,
        {
          credentials: 'include'
        }
      );
      
      if (profileResponse.ok) {
        const profileData = await profileResponse.json();
        console.log('Данные организатора:', profileData);
        
        setOrganizer({
          _id: organizerId,
          name: profileData.name || profileData.companyName || 'Организатор',
          email: profileData.email,
          companyName: profileData.companyName,
          avatar: profileData.avatar,
          type: typeParam
        });
        return;
      }
    } catch (profileError) {
      console.error('Ошибка загрузки профиля:', profileError);
    }

    // Если не удалось, пробуем проверить текущего пользователя
    try {
      const checkResponse = await fetch('http://localhost:5000/api/auth/check', {
        credentials: 'include'
      });
      
      if (checkResponse.ok) {
        const checkData = await checkResponse.json();
        // Проверяем, это текущий пользователь?
        if (checkData.user && checkData.user._id === organizerId) {
          setOrganizer({
            _id: organizerId,
            name: checkData.user.name || checkData.user.companyName || 'Организатор',
            email: checkData.user.email,
            companyName: checkData.user.companyName,
            avatar: checkData.user.avatar,
            type: checkData.user.type || (organizerType === 'LegalEntity' ? 'legal' : 'user')
          });
          return;
        }
      }
    } catch (checkError) {
      console.error('Ошибка проверки авторизации:', checkError);
    }

    // Если ничего не получилось, используем базовый объект
    setOrganizer({
      _id: organizerId,
      name: organizerType === 'LegalEntity' ? 'Компания' : 'Пользователь',
      type: organizerType === 'LegalEntity' ? 'legal' : 'user' as 'legal' | 'user'
    });
    
  } catch (error) {
    console.error('Общая ошибка загрузки организатора:', error);
    setOrganizer({
      _id: organizerId,
      name: 'Организатор',
      type: organizerType === 'LegalEntity' ? 'legal' : 'user' as 'legal' | 'user'
    });
  }
};

const handleRegister = async () => {
  if (!event) {
    toast.error('Мероприятие не найдено');
    return;
  }
  
  // Проверяем статус мероприятия
  const eventStatus = getEventStatus();
  if (eventStatus !== 'registration' && eventStatus !== 'upcoming') {
    toast.error('Регистрация закрыта или мероприятие уже началось');
    return;
  }

  if (event.registrationStatus !== 'open') {
    toast.error('Регистрация на это мероприятие закрыта');
    return;
  }

  // Проверяем, не зарегистрирован ли уже пользователь
  if (isRegistered) {
    toast.success('Вы уже зарегистрированы на это мероприятие');
    return;
  }
  
  // Для mock мероприятий
  if (event.isMock) {
    setIsRegistered(true);
    setEvent(prev => {
      if (!prev) return prev;
      return {
        ...prev,
        currentParticipants: (prev.currentParticipants || 0) + 1
      };
    });
    toast.success('Вы успешно зарегистрировались! (демо)');
    return;
  }
  
  try {
    // Сначала проверяем текущую регистрацию
    const checkResponse = await fetch(`http://localhost:5000/api/events/${eventId}/check-registration`, {
      credentials: 'include'
    });
    
    if (checkResponse.ok) {
      const checkData = await checkResponse.json();
      if (checkData.isRegistered) {
        setIsRegistered(true);
        toast.success('Вы уже зарегистрированы на это мероприятие');
        return;
      }
    }
    
    // Запрашиваем дополнительную информацию
    const message = prompt('Хотите добавить сообщение для организатора? (необязательно)') || '';
    const experience = prompt('Опишите ваш опыт (необязательно):') || '';
    const skills = prompt('Укажите ваши навыки через запятую (необязательно):') || '';
    const portfolioLink = prompt('Ссылка на портфолио (необязательно):') || '';
    
    const response = await fetch(`http://localhost:5000/api/events/${eventId}/register`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      credentials: 'include',
      body: JSON.stringify({
        message,
        experience,
        skills,
        portfolioLink
      })
    });
    
    if (response.ok) {
      const data = await response.json();
      setIsRegistered(true);
      toast.success('Заявка отправлена! Ждите ответа организатора.');
    } else {
      const error = await response.json();
      toast.error(error.message || 'Ошибка регистрации');
    }
  } catch (error) {
    console.error('Ошибка регистрации:', error);
    toast.error('Ошибка соединения с сервером');
  }
};

  const getEventStatus = () => {
    if (!event) return 'unknown';
    const now = new Date();
    const startDate = new Date(event.startDate);
    const endDate = new Date(event.endDate);
    
    if (event.registrationStatus === 'closed') return 'closed';
    if (now < startDate) return 'upcoming';
    if (now >= startDate && now <= endDate) return 'active';
    if (now > endDate) return 'past';
    return 'registration';
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('ru-RU', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });
  };

  const formatTime = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleTimeString('ru-RU', {
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getCategoryLabel = (category: string) => {
    switch (category) {
      case 'hackathon': return 'Хакатон';
      case 'meetup': return 'Митап';
      case 'conference': return 'Конференция';
      case 'workshop': return 'Воркшоп';
      case 'contest': return 'Контест';
      default: return category;
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-black text-white">
        <Sidebar />
        <div className="flex items-center justify-center min-h-screen">
          <Loader2 className="animate-spin text-yellow-400" size={32} />
        </div>
      </div>
    );
  }

  if (error || !event) {
    return (
      <div className="min-h-screen bg-black text-white">
        <Sidebar />
        <div className="flex flex-col items-center justify-center min-h-screen p-6">
          <AlertCircle className="text-red-400 mb-4" size={64} />
          <h1 className="text-2xl font-bold mb-2 text-center">{error || 'Мероприятие не найдено'}</h1>
          <p className="text-gray-400 mb-6 text-center">
            Запрошенное мероприятие не существует или было удалено
          </p>
          <button 
            onClick={() => router.push('/store/events')}
            className="px-6 py-3 bg-gradient-to-r from-yellow-600 to-yellow-500 hover:from-yellow-500 hover:to-yellow-400 text-black rounded-lg font-bold transition"
          >
            Вернуться к мероприятиям
          </button>
        </div>
      </div>
    );
  }

  const status = getEventStatus();
  const isMockEvent = event.isMock === true;

  return (
    <div className="min-h-screen bg-black text-white">
      <Sidebar />
      
      {/* Header */}
      <header className="bg-zinc-950 border-b border-yellow-600/20 sticky top-0 z-40">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <button 
                onClick={() => router.push('/store/events')}
                className="p-2 hover:bg-zinc-900 rounded-lg transition"
              >
                <ArrowLeft size={20} />
              </button>
              <div>
                <div className="flex items-center space-x-2">
                  <h1 className="text-2xl font-bold bg-gradient-to-r from-yellow-400 via-yellow-500 to-yellow-600 bg-clip-text text-transparent">
                    {event.title}
                  </h1>
                  {isMockEvent && (
                    <span className="px-2 py-1 bg-yellow-600/20 text-yellow-400 rounded text-xs font-bold">
                      Демо
                    </span>
                  )}
                </div>
                <div className="flex items-center space-x-2 text-sm text-gray-400">
                  <span>{event.organizerId?.name || event.organizerId?.companyName || 'Организатор'}</span>
                  <span>•</span>
                  <span>{getCategoryLabel(event.category)}</span>
                  <span>•</span>
                  <span className="flex items-center">
                    <Database size={12} className="mr-1" />
                    {isMockEvent ? 'Демо данные' : 'База данных'}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <button 
                onClick={() => setIsLiked(!isLiked)}
                className={`p-2 rounded-lg transition ${isLiked ? 'bg-red-500/20 text-red-400' : 'bg-zinc-900 hover:bg-zinc-800'}`}
              >
                <Heart size={20} fill={isLiked ? "#f87171" : "none"} />
              </button>
              <button className="p-2 bg-zinc-900 hover:bg-zinc-800 rounded-lg transition">
                <Share2 size={20} />
              </button>
              {event.website && (
                <a 
                  href={event.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 bg-zinc-900 hover:bg-zinc-800 border border-yellow-600/20 rounded-lg transition flex items-center"
                >
                  <ExternalLink size={18} className="inline mr-2" />
                  Сайт мероприятия
                </a>
              )}
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Основная информация */}
          <div className="lg:col-span-2 space-y-8">
            {/* Карточка мероприятия */}
            <div className="bg-zinc-950 border border-yellow-600/20 rounded-2xl p-8">
              <div className="flex items-start justify-between mb-6">
                <div>
                  <div className="flex items-center space-x-2 mb-4">
                    <div className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-bold ${status === 'registration' || status === 'upcoming' ? 'bg-green-600/20 text-green-400' :
                        status === 'active' ? 'bg-blue-600/20 text-blue-400' :
                        'bg-gray-600/20 text-gray-400'
                      }`}>
                      {status === 'registration' ? '✅ Регистрация открыта' :
                        status === 'active' ? '🚀 Идет сейчас' :
                          status === 'upcoming' ? '⏳ Скоро начнется' : '🏁 Завершено'}
                    </div>
                    {event.status === 'published' && (
                      <div className="inline-flex items-center px-3 py-1 rounded-full text-sm font-bold bg-yellow-600/20 text-yellow-400">
                        <CheckCircle size={12} className="mr-1" />
                        Опубликовано
                      </div>
                    )}
                  </div>
                  <h1 className="text-3xl font-bold mb-4">{event.title}</h1>
                  <p className="text-gray-300 text-lg mb-6">{event.description}</p>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold text-yellow-400 mb-2">
                    {event.isFree ? 'Бесплатно' : `${event.price} ${event.currency}`}
                  </div>
                  <div className="text-sm text-gray-400">Стоимость участия</div>
                </div>
              </div>

              {/* Детали */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <Calendar className="text-yellow-400" size={20} />
                    <div>
                      <div className="font-bold">{formatDate(event.startDate)}</div>
                      <div className="text-sm text-gray-400">
                        {formatTime(event.startDate)} - {formatTime(event.endDate)}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <MapPin className="text-yellow-400" size={20} />
                    <div>
                      <div className="font-bold">
                        {event.format === 'online' ? 'Онлайн' : event.location || 'Место не указано'}
                      </div>
                      {event.address && (
                        <div className="text-sm text-gray-400">{event.address}</div>
                      )}
                    </div>
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <Users className="text-yellow-400" size={20} />
                    <div>
                      <div className="font-bold">
                        {(event.currentParticipants || 0)}/{event.maxParticipants || '∞'} участников
                      </div>
                      {event.maxParticipants && event.maxParticipants > 0 && (
                        <div className="w-full bg-zinc-800 rounded-full h-2 mt-1">
                          <div 
                            className="bg-gradient-to-r from-yellow-600 to-yellow-500 h-2 rounded-full"
                            style={{ 
                              width: `${Math.min(
                                ((event.currentParticipants || 0) / event.maxParticipants) * 100, 
                                100
                              )}%` 
                            }}
                          ></div>
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Tag className="text-yellow-400" size={20} />
                    <div>
                      <div className="font-bold capitalize">
                        {event.format === 'online' ? 'Онлайн' :
                          event.format === 'hybrid' ? 'Гибрид' : 'Офлайн'}
                      </div>
                      <div className="text-sm text-gray-400">Формат проведения</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Кнопки действий */}
              <div className="flex flex-col sm:flex-row gap-4 mb-8">
<button 
  onClick={handleRegister}
  disabled={isRegistered || status !== 'registration'}
  className={`px-8 py-4 rounded-xl font-bold text-lg transition ${
    isRegistered
      ? 'bg-gradient-to-r from-green-600 to-green-500 hover:from-green-500 hover:to-green-400 cursor-default'
      : (status === 'registration' 
          ? 'bg-gradient-to-r from-yellow-600 to-yellow-500 hover:from-yellow-500 hover:to-yellow-400 text-black cursor-pointer'
          : 'bg-gray-600/50 text-gray-400 cursor-not-allowed')
  }`}
>
  {isRegistered ? (
    <>
      <CheckCircle className="inline mr-2" size={20} />
      Вы зарегистрированы
    </>
  ) : status === 'registration' ? (
    <>
      <User className="inline mr-2" size={20} />
      Зарегистрироваться
    </>
  ) : (
    <>
      <Clock className="inline mr-2" size={20} />
      Регистрация закрыта
    </>
  )}
</button>
                <button className="px-8 py-4 bg-zinc-900 hover:bg-zinc-800 border border-yellow-600/20 rounded-xl font-bold text-lg transition">
                  <MessageSquare className="inline mr-2" size={20} />
                  Задать вопрос
                </button>
                {event.onlineLink && (
                  <a
                    href={event.onlineLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-8 py-4 bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400 rounded-xl font-bold text-lg transition text-center"
                  >
                    <Globe className="inline mr-2" size={20} />
                    Присоединиться онлайн
                  </a>
                )}
              </div>

              {/* Теги */}
              {event.tags && event.tags.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {event.tags.map((tag, idx) => (
                    <span key={idx} className="px-3 py-2 bg-zinc-900 border border-yellow-600/20 rounded-lg">
                      {tag}
                    </span>
                  ))}
                </div>
              )}
            </div>

            {/* Табы с информацией */}
            <div className="bg-zinc-950 border border-yellow-600/20 rounded-2xl">
              {/* Навигация табов */}
              <div className="border-b border-yellow-600/20">
                <div className="flex overflow-x-auto">
                  {[
                    { id: 'about', label: 'О мероприятии', icon: <BookOpen size={18} /> },
                    { id: 'schedule', label: 'Расписание', icon: <Calendar size={18} /> },
                    { id: 'prizes', label: 'Призы', icon: <Trophy size={18} /> },
                    { id: 'requirements', label: 'Требования', icon: <Shield size={18} /> }
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`px-6 py-4 font-medium whitespace-nowrap flex items-center space-x-2 border-b-2 transition ${activeTab === tab.id
                          ? 'border-yellow-400 text-yellow-400'
                          : 'border-transparent text-gray-400 hover:text-gray-300'
                        }`}
                    >
                      {tab.icon}
                      <span>{tab.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Контент табов */}
              <div className="p-8">
                {activeTab === 'about' && (
                  <div className="space-y-6">
                    <h2 className="text-2xl font-bold text-yellow-400 mb-4">О мероприятии</h2>
                    {event.fullDescription ? (
                      <div className="prose prose-invert max-w-none">
                        {event.fullDescription.split('\n\n').map((paragraph, idx) => (
                          <p key={idx} className="text-gray-300 mb-4 leading-relaxed">
                            {paragraph}
                          </p>
                        ))}
                      </div>
                    ) : (
                      <p className="text-gray-400">Описание мероприятия отсутствует</p>
                    )}
                    
                    {event.languages && event.languages.length > 0 && (
                      <div className="mt-6">
                        <h3 className="text-lg font-bold text-gray-300 mb-2">Языки мероприятия</h3>
                        <div className="flex flex-wrap gap-2">
                          {event.languages.map((lang, idx) => (
                            <span key={idx} className="px-3 py-1 bg-zinc-900 border border-yellow-600/20 rounded-lg">
                              {lang}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {activeTab === 'schedule' && (
                  <div className="space-y-6">
                    <h2 className="text-2xl font-bold text-yellow-400 mb-6">
                      <Calendar className="inline mr-3" size={24} />
                      Расписание
                    </h2>
                    {event.schedule && event.schedule.length > 0 ? (
                      <div className="space-y-6">
                        {event.schedule.map((day, idx) => (
                          <div key={idx} className="border-l-2 border-yellow-600/50 pl-6">
                            <h3 className="text-xl font-bold mb-4">{day.day}</h3>
                            <div className="space-y-3">
                              {day.events.map((eventItem, eventIdx) => (
                                <div key={eventIdx} className="flex items-start space-x-3">
                                  <div className="w-2 h-2 rounded-full bg-yellow-400 mt-2 flex-shrink-0"></div>
                                  <div className="text-gray-300">{eventItem}</div>
                                </div>
                              ))}
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <p className="text-gray-400">Расписание мероприятия пока не опубликовано</p>
                    )}
                  </div>
                )}

                {activeTab === 'prizes' && (
                  <div className="space-y-6">
                    <h2 className="text-2xl font-bold text-yellow-400 mb-6">
                      <Trophy className="inline mr-3" size={24} />
                      Призы и награды
                    </h2>
                    {event.prizeFund && (
                      <div className="bg-gradient-to-r from-yellow-600/10 to-yellow-500/5 border border-yellow-600/20 rounded-xl p-6 mb-6">
                        <div className="text-center">
                          <div className="text-4xl font-bold text-yellow-400 mb-2">
                            {event.prizeFund.toLocaleString()} {event.currency || '₸'}
                          </div>
                          <div className="text-gray-400">Общий призовой фонд</div>
                        </div>
                      </div>
                    )}
                    {event.prizesDescription ? (
                      <div className="bg-zinc-900/50 border border-yellow-600/20 rounded-xl p-6">
                        <div className="whitespace-pre-line text-gray-300 text-lg">
                          {event.prizesDescription}
                        </div>
                      </div>
                    ) : (
                      <p className="text-gray-400">Информация о призах отсутствует</p>
                    )}
                  </div>
                )}

                {activeTab === 'requirements' && (
                  <div className="space-y-6">
                    <h2 className="text-2xl font-bold text-yellow-400 mb-6">
                      <Shield className="inline mr-3" size={24} />
                      Требования к участникам
                    </h2>
                    {event.requirements && event.requirements.length > 0 ? (
                      <div className="bg-zinc-900/50 border border-yellow-600/20 rounded-xl p-6">
                        <div className="space-y-4">
                          {event.requirements.map((req, idx) => (
                            <div key={idx} className="flex items-start space-x-3 p-3 bg-zinc-800/50 rounded-lg">
                              <CheckCircle size={20} className="text-green-400 flex-shrink-0 mt-0.5" />
                              <span className="text-gray-300">{req}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    ) : (
                      <p className="text-gray-400">Особые требования отсутствуют</p>
                    )}
                    
                    {event.difficulty && (
                      <div className="mt-6">
                        <h3 className="text-lg font-bold text-gray-300 mb-2">Уровень сложности</h3>
                        <div className="inline-flex items-center px-4 py-2 bg-zinc-900 border border-yellow-600/20 rounded-lg">
                          <span className="capitalize">
                            {event.difficulty === 'beginner' ? 'Начальный уровень' :
                             event.difficulty === 'intermediate' ? 'Средний уровень' :
                             event.difficulty === 'advanced' ? 'Продвинутый уровень' : 'Любой уровень'}
                          </span>
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Боковая панель */}
          <div className="space-y-8">
{/* Блок организатора */}
<div className="bg-zinc-950 border border-yellow-600/20 rounded-2xl p-6">
  <h3 className="text-xl font-bold text-yellow-400 mb-4">Организатор</h3>
  
  {organizer ? (
    <>
      <div className="flex items-center space-x-4 mb-4">
        <div className="w-16 h-16 bg-gradient-to-br from-yellow-600/20 to-yellow-500/10 rounded-2xl flex items-center justify-center text-2xl">
          {organizer.type === 'legal' ? (
            <Building className="text-yellow-400" size={24} />
          ) : (
            <User className="text-yellow-400" size={24} />
          )}
        </div>
        <div>
          <div className="font-bold text-lg">
            {organizer.name || organizer.companyName || 'Не указан'}
          </div>
          <div className="text-sm text-gray-400">
            {organizer.type === 'legal' ? 'Юридическое лицо' : 'Физическое лицо'}
          </div>
          {organizer.email && (
            <div className="text-xs text-gray-500 mt-1 truncate">
              {organizer.email}
            </div>
          )}
        </div>
      </div>
      
      <button 
        onClick={() => {
          // Упрощенный вариант - открываем профиль в новой вкладке
          const profileUrl = `/platform?userId=${organizer._id}&userType=${organizer.type}`;
          window.open(profileUrl, '_blank');
        }}
        className="w-full py-3 bg-zinc-900 hover:bg-zinc-800 border border-yellow-600/20 rounded-lg transition flex items-center justify-center gap-2"
      >
        <Users className="w-4 h-4" />
        Все мероприятия организатора
      </button>
    </>
  ) : (
    <div className="text-center py-4 text-gray-400">
      <Loader2 className="animate-spin w-8 h-8 mx-auto mb-2 text-yellow-400" />
      Загрузка информации об организаторе...
    </div>
  )}
</div>

            {/* Контакты */}
            <div className="bg-zinc-950 border border-yellow-600/20 rounded-2xl p-6">
              <h3 className="text-xl font-bold text-yellow-400 mb-4">Контакты</h3>
              <div className="space-y-4">
                {event.contactEmail && (
                  <div className="flex items-center space-x-3">
                    <Mail size={18} className="text-yellow-400 flex-shrink-0" />
                    <a href={`mailto:${event.contactEmail}`} className="hover:text-yellow-400 transition truncate">
                      {event.contactEmail}
                    </a>
                  </div>
                )}
                {event.contactPhone && (
                  <div className="flex items-center space-x-3">
                    <Phone size={18} className="text-yellow-400 flex-shrink-0" />
                    <a href={`tel:${event.contactPhone}`} className="hover:text-yellow-400 transition">
                      {event.contactPhone}
                    </a>
                  </div>
                )}
                {event.website && (
                  <div className="flex items-center space-x-3">
                    <Globe size={18} className="text-yellow-400 flex-shrink-0" />
                    <a href={event.website} target="_blank" rel="noopener noreferrer" className="hover:text-yellow-400 transition truncate">
                      Сайт мероприятия
                    </a>
                  </div>
                )}
                {event.onlineLink && (
                  <div className="flex items-center space-x-3">
                    <Play size={18} className="text-yellow-400 flex-shrink-0" />
                    <a href={event.onlineLink} target="_blank" rel="noopener noreferrer" className="hover:text-yellow-400 transition truncate">
                      Онлайн-трансляция
                    </a>
                  </div>
                )}
              </div>
            </div>

            {/* Партнеры */}
            {event.partners && event.partners.length > 0 && (
              <div className="bg-zinc-950 border border-yellow-600/20 rounded-2xl p-6">
                <h3 className="text-xl font-bold text-yellow-400 mb-4">Партнеры</h3>
                <div className="space-y-3">
                  {event.partners.map((partner, idx) => (
                    <div key={idx} className="flex items-center space-x-3 p-3 bg-zinc-900/50 rounded-lg">
                      <div className="w-8 h-8 bg-gradient-to-br from-yellow-600/20 to-yellow-500/10 rounded-lg flex items-center justify-center">
                        <Building size={14} className="text-yellow-400" />
                      </div>
                      <span className="font-medium">{partner}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Информация о данных */}
            <div className="bg-zinc-950 border border-yellow-600/20 rounded-2xl p-6">
              <h3 className="text-xl font-bold text-yellow-400 mb-4 flex items-center">
                <Database className="mr-2" size={20} />
                Информация о данных
              </h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 bg-zinc-900/50 rounded-lg">
                  <span className="text-gray-300">Источник данных</span>
                  <span className={`px-2 py-1 rounded text-xs font-bold ${isMockEvent 
                    ? 'bg-yellow-600/20 text-yellow-400' 
                    : 'bg-green-600/20 text-green-400'}`}>
                    {isMockEvent ? 'Демо' : 'База данных'}
                  </span>
                </div>
                <div className="flex items-center justify-between p-3 bg-zinc-900/50 rounded-lg">
                  <span className="text-gray-300">Статус</span>
                  <span className="text-yellow-400">{event.status || 'draft'}</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-zinc-900/50 rounded-lg">
                  <span className="text-gray-300">Видимость</span>
                  <span className="text-blue-400">{event.visibility || 'public'}</span>
                </div>
                {isMockEvent && (
                  <div className="p-3 bg-yellow-600/10 border border-yellow-600/20 rounded-lg">
                    <p className="text-sm text-yellow-400">
                      Это демонстрационное мероприятие. Для работы с реальными данными создайте своё мероприятие.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

{/* Статистика */}
<div className="mt-8 bg-zinc-950 border border-yellow-600/20 rounded-2xl p-8">
  <h2 className="text-2xl font-bold text-yellow-400 mb-6">Статистика мероприятия</h2>
  <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
    <div className="text-center p-6 bg-zinc-900/50 rounded-xl">
      <div className="text-3xl font-bold text-yellow-400 mb-2">
        {event.currentParticipants || 0} {/* Используем || 0 для защиты */}
      </div>
      <div className="text-gray-400">Зарегистрировано</div>
    </div>
    <div className="text-center p-6 bg-zinc-900/50 rounded-xl">
      <div className="text-3xl font-bold text-yellow-400 mb-2">
        {(() => {
          const max = event.maxParticipants || 0;
          const current = event.currentParticipants || 0;
          if (max <= 0) return '∞';
          const remaining = max - current;
          return remaining >= 0 ? remaining : 0;
        })()}
      </div>
      <div className="text-gray-400">Осталось мест</div>
    </div>


<div className="text-center p-6 bg-zinc-900/50 rounded-xl">
  <div className="text-3xl font-bold text-yellow-400 mb-2">
    {calculateDurationDays()}
  </div>
  <div className="text-gray-400">Дней длительность</div>
</div>
    <div className="text-center p-6 bg-zinc-900/50 rounded-xl">
      <div className="text-3xl font-bold text-yellow-400 mb-2">
        {event.tags?.length || 0}
      </div>
      <div className="text-gray-400">Категорий</div>
    </div>
  </div>
</div>
      </div>
    </div>
  );
};

export default EventDetailPage;