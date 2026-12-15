// src/app/store/events/create/page.tsx
"use client";
import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import {
  ArrowLeft, Calendar, MapPin, Users, Tag, DollarSign,
  Trophy, Globe, Lock, Upload, CheckCircle, AlertCircle,
  Save, Eye, FileText, BarChart, Settings, BookOpen,
  Plus, Trash2, X, Clock
} from 'lucide-react';
import Sidebar from "@/components/sidebar";

// Интерфейс для дня расписания
interface ScheduleDay {
  id: string;
  day: string;
  date: string;
  events: ScheduleEvent[];
}

// Интерфейс для события в расписании
interface ScheduleEvent {
  id: string;
  time: string;
  title: string;
  description: string;
}

const CreateEventPage = () => {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(1);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [userEmail, setUserEmail] = useState('');
  
  // Состояние для расписания
  const [scheduleDays, setScheduleDays] = useState<ScheduleDay[]>([
    {
      id: 'day1',
      day: 'День 1',
      date: new Date().toLocaleDateString('ru-RU'),
      events: [
        { id: 'event1', time: '09:00', title: 'Регистрация', description: 'Регистрация участников' },
        { id: 'event2', time: '10:00', title: 'Открытие', description: 'Приветственное слово организаторов' }
      ]
    }
  ]);

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    fullDescription: '',
    category: 'hackathon',
    tags: '',
    startDate: '',
    endDate: '',
    format: 'offline',
    location: '',
    address: '',
    city: '',
    onlineLink: '',
    maxParticipants: '',
    requirements: '',
    ageLimit: '18+',
    contactEmail: '',
    contactPhone: '',
    website: '',
    isFree: 'true',
    price: '0',
    currency: '₸',
    prizeFund: '',
    prizesDescription: '',
    difficulty: 'any',
    languages: 'русский',
    coverImage: '',
    gallery: '',
    presentation: '',
    promoVideo: '',
    partners: '',
    visibility: 'public',
    registrationStatus: 'open',
    registrationCode: ''
  });

  // Преобразуем расписание в JSON для отправки
  useEffect(() => {
    const scheduleJSON = JSON.stringify(
      scheduleDays.map(day => ({
        day: `${day.day} (${day.date})`,
        events: day.events.map(event => `${event.time} - ${event.title}${event.description ? ` - ${event.description}` : ''}`)
      }))
    );
    
    setFormData(prev => ({ ...prev, schedule: scheduleJSON }));
  }, [scheduleDays]);

  // Проверка авторизации и получение email пользователя
  useEffect(() => {
    const checkAuth = async () => {
      try {
        const response = await fetch('http://localhost:5000/api/auth/check', {
          credentials: 'include'
        });
        
        if (response.ok) {
          const data = await response.json();
          setUserEmail(data.user.email);
          setFormData(prev => ({
            ...prev,
            contactEmail: data.user.email || ''
          }));
        } else {
          router.push(`/auth?returnUrl=${encodeURIComponent('/store/events/create')}`);
        }
      } catch (error) {
        console.error('Auth error:', error);
        router.push(`/auth?returnUrl=${encodeURIComponent('/store/events/create')}`);
      } finally {
        setIsLoading(false);
      }
    };

    checkAuth();
  }, [router]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (error) setError('');
  };

  // Функции для работы с расписанием
  const addDay = () => {
    const newDayId = `day${Date.now()}`;
    setScheduleDays([
      ...scheduleDays,
      {
        id: newDayId,
        day: `День ${scheduleDays.length + 1}`,
        date: new Date().toLocaleDateString('ru-RU'),
        events: [
          { id: `event${Date.now()}_1`, time: '09:00', title: 'Новое событие', description: '' }
        ]
      }
    ]);
  };

  const removeDay = (dayId: string) => {
    if (scheduleDays.length > 1) {
      setScheduleDays(scheduleDays.filter(day => day.id !== dayId));
    }
  };

  const updateDay = (dayId: string, field: keyof ScheduleDay, value: string) => {
    setScheduleDays(scheduleDays.map(day => 
      day.id === dayId ? { ...day, [field]: value } : day
    ));
  };

  const addEvent = (dayId: string) => {
    setScheduleDays(scheduleDays.map(day => 
      day.id === dayId 
        ? { 
            ...day, 
            events: [
              ...day.events, 
              { 
                id: `event${Date.now()}`, 
                time: '10:00', 
                title: 'Новое событие', 
                description: '' 
              }
            ] 
          } 
        : day
    ));
  };

  const removeEvent = (dayId: string, eventId: string) => {
    setScheduleDays(scheduleDays.map(day => 
      day.id === dayId 
        ? { 
            ...day, 
            events: day.events.filter(event => event.id !== eventId) 
          } 
        : day
    ));
  };

  const updateEvent = (dayId: string, eventId: string, field: keyof ScheduleEvent, value: string) => {
    setScheduleDays(scheduleDays.map(day => 
      day.id === dayId 
        ? { 
            ...day, 
            events: day.events.map(event => 
              event.id === eventId ? { ...event, [field]: value } : event
            ) 
          } 
        : day
    ));
  };

  const validateStep = (step: number) => {
    switch (step) {
      case 1:
        if (!formData.title.trim()) return 'Введите название мероприятия';
        if (formData.title.length < 5) return 'Название должно быть не менее 5 символов';
        if (!formData.description.trim()) return 'Введите краткое описание';
        if (formData.description.length < 10) return 'Краткое описание должно быть не менее 10 символов';
        if (formData.description.length > 30) return 'Краткое описание должно быть не более 30 символов';
        return '';
      case 2:
        if (!formData.startDate) return 'Выберите дату начала';
        if (!formData.endDate) return 'Выберите дату окончания';
        if (new Date(formData.startDate) > new Date(formData.endDate)) {
          return 'Дата начала не может быть позже даты окончания';
        }
        if (!formData.format) return 'Выберите формат проведения';
        if (formData.format !== 'online' && !formData.location.trim()) {
          return 'Укажите место проведения';
        }
        if (formData.format === 'online' && !formData.onlineLink.trim()) {
          return 'Укажите ссылку для онлайн-участия';
        }
        return '';
      case 3:
        if (!formData.maxParticipants) return 'Укажите максимальное количество участников';
        if (parseInt(formData.maxParticipants) < 1) return 'Количество участников должно быть больше 0';
        if (!formData.requirements.trim()) return 'Укажите требования к участникам';
        return '';
      case 4:
        if (formData.isFree === 'false' && (!formData.price || parseFloat(formData.price) <= 0)) {
          return 'Укажите корректную цену для платного мероприятия';
        }
        return '';
      case 5:
        if (!formData.fullDescription.trim()) return 'Введите полное описание мероприятия';
        if (formData.fullDescription.length < 50) return 'Полное описание должно быть не менее 50 символов';
        return '';
      default:
        return '';
    }
  };

  const nextStep = () => {
    const error = validateStep(currentStep);
    if (error) {
      setError(error);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    setCurrentStep(prev => Math.min(prev + 1, 5));
    setError('');
  };

  const prevStep = () => {
    setCurrentStep(prev => Math.max(prev - 1, 1));
    setError('');
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    setError('');
    setSuccess('');

    // Финальная валидация всех шагов
    for (let step = 1; step <= 5; step++) {
      const stepError = validateStep(step);
      if (stepError) {
        setError(`Ошибка в шаге ${step}: ${stepError}`);
        setCurrentStep(step);
        window.scrollTo({ top: 0, behavior: 'smooth' });
        setIsSubmitting(false);
        return;
      }
    }

    try {
      const response = await fetch('http://localhost:5000/api/events', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Ошибка создания мероприятия');
      }

      setSuccess('Мероприятие успешно создано! Перенаправляем...');
      
      // Редирект на страницу созданного мероприятия
      setTimeout(() => {
        router.push(`/store/events/${data.event._id}`);
      }, 1500);

    } catch (err: any) {
      setError(err.message || 'Неизвестная ошибка при создании мероприятия');
    } finally {
      setIsSubmitting(false);
    }
  };

  const steps = [
    { number: 1, title: 'Основное', icon: <FileText size={20} /> },
    { number: 2, title: 'Дата и место', icon: <Calendar size={20} /> },
    { number: 3, title: 'Участники', icon: <Users size={20} /> },
    { number: 4, title: 'Финансы', icon: <DollarSign size={20} /> },
    { number: 5, title: 'Детали', icon: <BookOpen size={20} /> }
  ];

  // Создаем предпросмотр мероприятия
  const previewEvent = {
    _id: 'preview',
    title: formData.title || 'Название мероприятия',
    description: formData.description || 'Краткое описание мероприятия...',
    fullDescription: formData.fullDescription || 'Полное описание мероприятия...',
    category: formData.category,
    startDate: formData.startDate || new Date().toISOString(),
    endDate: formData.endDate || new Date(Date.now() + 86400000).toISOString(),
    format: formData.format as 'online' | 'offline' | 'hybrid',
    location: formData.location || 'Место проведения',
    currentParticipants: 0,
    maxParticipants: parseInt(formData.maxParticipants) || 0,
    isFree: formData.isFree === 'true',
    price: formData.isFree === 'false' ? parseFloat(formData.price) : 0,
    currency: formData.currency,
    tags: formData.tags ? formData.tags.split(',').map(t => t.trim()).filter(t => t) : [],
    registrationStatus: formData.registrationStatus,
    schedule: scheduleDays,
    organizerId: {
      name: 'Вы',
      email: userEmail
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-yellow-500"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white">
      <Sidebar />
      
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
                <h1 className="text-2xl font-bold bg-gradient-to-r from-yellow-400 to-yellow-600 bg-clip-text text-transparent">
                  Создание мероприятия
                </h1>
                <p className="text-sm text-gray-400">Заполните информацию о вашем событии</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-6 py-8">
        {/* Шаги */}
        <div className="mb-8">
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-6">
            {steps.map((step) => (
              <div key={step.number} className="relative">
                <div 
                  className={`flex items-center p-4 rounded-xl transition cursor-pointer ${currentStep >= step.number 
                    ? 'bg-gradient-to-r from-yellow-600 to-yellow-500 text-black' 
                    : 'bg-zinc-900 border border-yellow-600/20'}`}
                  onClick={() => {
                    if (currentStep > step.number) {
                      setCurrentStep(step.number);
                    }
                  }}
                >
                  <div className="flex items-center justify-center w-10 h-10 rounded-full bg-black/20 mr-3">
                    {step.icon}
                  </div>
                  <div>
                    <div className="text-sm font-medium">Шаг {step.number}</div>
                    <div className="font-bold">{step.title}</div>
                  </div>
                </div>
                {step.number < steps.length && (
                  <div className="hidden md:block absolute top-1/2 right-0 w-4 h-0.5 bg-yellow-600/20 -translate-y-1/2 translate-x-full"></div>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Форма */}
          <div className="lg:col-span-2">
            
              {error && (
                <div className="p-4 bg-red-500/20 border border-red-500/30 rounded-lg text-red-300">
                  <AlertCircle className="inline mr-2" size={20} />
                  {error}
                </div>
              )}

              {success && (
                <div className="p-4 bg-green-500/20 border border-green-500/30 rounded-lg text-green-300">
                  <CheckCircle className="inline mr-2" size={20} />
                  {success}
                </div>
              )}

              {/* Шаг 1: Основное */}
              {currentStep === 1 && (
                <div className="space-y-6 animate-fadeIn">
                  <div className="bg-zinc-900/50 border border-yellow-600/20 rounded-xl p-6">
                    <h3 className="text-xl font-bold text-yellow-400 mb-4">
                      <FileText className="inline mr-2" size={20} />
                      Основная информация
                    </h3>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">
                          Название мероприятия *
                        </label>
                        <input
                          type="text"
                          name="title"
                          value={formData.title}
                          onChange={handleChange}
                          className="w-full p-3 bg-zinc-800 border border-yellow-600/30 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-yellow-500/50"
                          placeholder="AI Hackathon 2024"
                          required
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">
                          Краткое описание *
                        </label>
                        <textarea
                          name="description"
                          value={formData.description}
                          onChange={handleChange}
                          maxLength={30}
                          className="w-full p-3 bg-zinc-800 border border-yellow-600/30 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-yellow-500/50 h-32"
                          placeholder="48-часовой хакатон по искусственному интеллекту..."
                          required
                        />
                        <div className="text-xs text-gray-400 text-right mt-1">
                           {formData.description.length}/30 символов
                         </div>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">
                          Категория *
                        </label>
                        <select
                          name="category"
                          value={formData.category}
                          onChange={handleChange}
                          className="w-full p-3 bg-zinc-800 border border-yellow-600/30 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-yellow-500/50"
                        >
                          <option value="hackathon">Хакатон</option>
                          <option value="meetup">Митап</option>
                          <option value="conference">Конференция</option>
                          <option value="workshop">Воркшоп</option>
                          <option value="contest">Контест</option>
                          <option value="other">Другое</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">
                          Теги (через запятую)
                        </label>
                        <input
                          type="text"
                          name="tags"
                          value={formData.tags}
                          onChange={handleChange}
                          className="w-full p-3 bg-zinc-800 border border-yellow-600/30 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-yellow-500/50"
                          placeholder="AI, Machine Learning, Hackathon, Python"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Шаг 2: Дата и место */}
              {currentStep === 2 && (
                <div className="space-y-6 animate-fadeIn">
                  <div className="bg-zinc-900/50 border border-yellow-600/20 rounded-xl p-6">
                    <h3 className="text-xl font-bold text-yellow-400 mb-4">
                      <Calendar className="inline mr-2" size={20} />
                      Дата и время
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">
                          Дата начала *
                        </label>
                        <input
                          type="datetime-local"
                          name="startDate"
                          value={formData.startDate}
                          onChange={handleChange}
                          className="w-full p-3 bg-zinc-800 border border-yellow-600/30 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-yellow-500/50"
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">
                          Дата окончания *
                        </label>
                        <input
                          type="datetime-local"
                          name="endDate"
                          value={formData.endDate}
                          onChange={handleChange}
                          className="w-full p-3 bg-zinc-800 border border-yellow-600/30 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-yellow-500/50"
                          required
                        />
                      </div>
                    </div>
                  </div>

                  <div className="bg-zinc-900/50 border border-yellow-600/20 rounded-xl p-6">
                    <h3 className="text-xl font-bold text-yellow-400 mb-4">
                      <MapPin className="inline mr-2" size={20} />
                      Место проведения
                    </h3>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">
                          Формат проведения *
                        </label>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                          {[
                            { value: 'offline', label: 'Офлайн', icon: <MapPin size={18} /> },
                            { value: 'online', label: 'Онлайн', icon: <Globe size={18} /> },
                            { value: 'hybrid', label: 'Гибрид', icon: <MapPin size={18} /> }
                          ].map((format) => (
                            <button
                              key={format.value}
                              type="button"
                              onClick={() => setFormData(prev => ({ ...prev, format: format.value }))}
                              className={`p-4 rounded-lg border transition flex flex-col items-center justify-center ${formData.format === format.value
                                  ? 'bg-yellow-600/20 border-yellow-600 text-yellow-400'
                                  : 'bg-zinc-800 border-yellow-600/20 hover:border-yellow-600/40'
                                }`}
                            >
                              <span className="mb-2">{format.icon}</span>
                              <span>{format.label}</span>
                            </button>
                          ))}
                        </div>
                      </div>

                      {formData.format !== 'online' && (
                        <div>
                          <label className="block text-sm font-medium text-gray-300 mb-2">
                            Место проведения *
                          </label>
                          <input
                            type="text"
                            name="location"
                            value={formData.location}
                            onChange={handleChange}
                            className="w-full p-3 bg-zinc-800 border border-yellow-600/30 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-yellow-500/50"
                            placeholder="Astana Hub, Нур-Султан"
                            required={formData.format !== 'online'}
                          />
                        </div>
                      )}

                      {formData.format !== 'offline' && (
                        <div>
                          <label className="block text-sm font-medium text-gray-300 mb-2">
                            Ссылка для онлайн-участия
                          </label>
                          <input
                            type="url"
                            name="onlineLink"
                            value={formData.onlineLink}
                            onChange={handleChange}
                            className="w-full p-3 bg-zinc-800 border border-yellow-600/30 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-yellow-500/50"
                            placeholder="https://zoom.us/j/..."
                            required={formData.format === 'online'}
                          />
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )}

              {/* Шаг 3: Участники */}
              {currentStep === 3 && (
                <div className="space-y-6 animate-fadeIn">
                  <div className="bg-zinc-900/50 border border-yellow-600/20 rounded-xl p-6">
                    <h3 className="text-xl font-bold text-yellow-400 mb-4">
                      <Users className="inline mr-2" size={20} />
                      Участники и требования
                    </h3>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">
                          Максимальное количество участников *
                        </label>
                        <input
                          type="number"
                          name="maxParticipants"
                          value={formData.maxParticipants}
                          onChange={handleChange}
                          className="w-full p-3 bg-zinc-800 border border-yellow-600/30 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-yellow-500/50"
                          placeholder="0 - без ограничений"
                          min="0"
                          required
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">
                          Требования к участникам *
                        </label>
                        <textarea
                          name="requirements"
                          value={formData.requirements}
                          onChange={handleChange}
                          className="w-full p-3 bg-zinc-800 border border-yellow-600/30 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-yellow-500/50 h-32"
                          placeholder="Базовые знания Python\nОпыт работы с ML\nНоутбук с установленным ПО"
                          required
                        />
                        <p className="text-xs text-gray-400 mt-1">Каждое требование с новой строки</p>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">
                          Возрастное ограничение
                        </label>
                        <select
                          name="ageLimit"
                          value={formData.ageLimit}
                          onChange={handleChange}
                          className="w-full p-3 bg-zinc-800 border border-yellow-600/30 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-yellow-500/50"
                        >
                          <option value="16+">16+</option>
                          <option value="18+">18+</option>
                          <option value="21+">21+</option>
                          <option value="none">Без ограничений</option>
                        </select>
                      </div>
                    </div>
                  </div>

                  <div className="bg-zinc-900/50 border border-yellow-600/20 rounded-xl p-6">
                    <h3 className="text-xl font-bold text-yellow-400 mb-4">
                      <Settings className="inline mr-2" size={20} />
                      Дополнительные настройки
                    </h3>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">
                          Статус регистрации
                        </label>
                        <select
                          name="registrationStatus"
                          value={formData.registrationStatus}
                          onChange={handleChange}
                          className="w-full p-3 bg-zinc-800 border border-yellow-600/30 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-yellow-500/50"
                        >
                          <option value="open">Открыта</option>
                          <option value="closed">Закрыта</option>
                          <option value="by_code">По коду</option>
                        </select>
                      </div>

                      {formData.registrationStatus === 'by_code' && (
                        <div>
                          <label className="block text-sm font-medium text-gray-300 mb-2">
                            Код регистрации
                          </label>
                          <input
                            type="text"
                            name="registrationCode"
                            value={formData.registrationCode}
                            onChange={handleChange}
                            className="w-full p-3 bg-zinc-800 border border-yellow-600/30 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-yellow-500/50"
                            placeholder="Введите код для регистрации"
                          />
                        </div>
                      )}

                      <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">
                          Языки мероприятия
                        </label>
                        <input
                          type="text"
                          name="languages"
                          value={formData.languages}
                          onChange={handleChange}
                          className="w-full p-3 bg-zinc-800 border border-yellow-600/30 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-yellow-500/50"
                          placeholder="русский, английский"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Шаг 4: Финансы */}
              {currentStep === 4 && (
                <div className="space-y-6 animate-fadeIn">
                  <div className="bg-zinc-900/50 border border-yellow-600/20 rounded-xl p-6">
                    <h3 className="text-xl font-bold text-yellow-400 mb-4">
                      <DollarSign className="inline mr-2" size={20} />
                      Стоимость участия
                    </h3>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">
                          Тип мероприятия
                        </label>
                        <div className="grid grid-cols-2 gap-4 mb-4">
                          {[
                            { value: 'true', label: 'Бесплатное' },
                            { value: 'false', label: 'Платное' }
                          ].map((option) => (
                            <button
                              key={option.value}
                              type="button"
                              onClick={() => setFormData(prev => ({ 
                                ...prev, 
                                isFree: option.value,
                                price: option.value === 'true' ? '0' : '1000'
                              }))}
                              className={`p-4 rounded-lg border transition flex items-center justify-center ${formData.isFree === option.value
                                  ? 'bg-yellow-600/20 border-yellow-600 text-yellow-400'
                                  : 'bg-zinc-800 border-yellow-600/20 hover:border-yellow-600/40'
                                }`}
                            >
                              {option.label}
                            </button>
                          ))}
                        </div>

                        {formData.isFree === 'false' && (
                          <div className="flex gap-4">
                            <input
                              type="number"
                              name="price"
                              value={formData.price}
                              onChange={handleChange}
                              className="flex-1 p-3 bg-zinc-800 border border-yellow-600/30 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-yellow-500/50"
                              placeholder="Сумма"
                              min="0"
                              step="100"
                            />
                            <select
                              name="currency"
                              value={formData.currency}
                              onChange={handleChange}
                              className="w-24 p-3 bg-zinc-800 border border-yellow-600/30 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-yellow-500/50"
                            >
                              <option value="₸">₸</option>
                              <option value="$">$</option>
                              <option value="€">€</option>
                              <option value="₽">₽</option>
                            </select>
                          </div>
                        )}
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">
                          Призовой фонд (опционально)
                        </label>
                        <input
                          type="number"
                          name="prizeFund"
                          value={formData.prizeFund}
                          onChange={handleChange}
                          className="w-full p-3 bg-zinc-800 border border-yellow-600/30 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-yellow-500/50"
                          placeholder="3000000"
                          min="0"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">
                          Описание призов
                        </label>
                        <textarea
                          name="prizesDescription"
                          value={formData.prizesDescription}
                          onChange={handleChange}
                          className="w-full p-3 bg-zinc-800 border border-yellow-600/30 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-yellow-500/50 h-32"
                          placeholder="🥇 1 место - 1 500 000 ₸\n🥈 2 место - 1 000 000 ₸\n🥉 3 место - 500 000 ₸"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="bg-zinc-900/50 border border-yellow-600/20 rounded-xl p-6">
                    <h3 className="text-xl font-bold text-yellow-400 mb-4">
                      <BarChart className="inline mr-2" size={20} />
                      Дополнительные настройки
                    </h3>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">
                          Видимость мероприятия
                        </label>
                        <select
                          name="visibility"
                          value={formData.visibility}
                          onChange={handleChange}
                          className="w-full p-3 bg-zinc-800 border border-yellow-600/30 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-yellow-500/50"
                        >
                          <option value="public">Публичное</option>
                          <option value="private">Приватное</option>
                          <option value="invite_only">По приглашению</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">
                          Контактная информация
                        </label>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <input
                            type="email"
                            name="contactEmail"
                            value={formData.contactEmail}
                            onChange={handleChange}
                            className="p-3 bg-zinc-800 border border-yellow-600/30 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-yellow-500/50"
                            placeholder="Email для связи"
                          />
                          <input
                            type="tel"
                            name="contactPhone"
                            value={formData.contactPhone}
                            onChange={handleChange}
                            className="p-3 bg-zinc-800 border border-yellow-600/30 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-yellow-500/50"
                            placeholder="Телефон"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">
                          Сайт мероприятия (опционально)
                        </label>
                        <input
                          type="url"
                          name="website"
                          value={formData.website}
                          onChange={handleChange}
                          className="w-full p-3 bg-zinc-800 border border-yellow-600/30 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-yellow-500/50"
                          placeholder="https://ваш-сайт.kz"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Шаг 5: Детали и расписание */}
              {currentStep === 5 && (
                <div className="space-y-6 animate-fadeIn">
                  <div className="bg-zinc-900/50 border border-yellow-600/20 rounded-xl p-6">
                    <h3 className="text-xl font-bold text-yellow-400 mb-4">
                      <BookOpen className="inline mr-2" size={20} />
                      Полное описание
                    </h3>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">
                          Детальное описание мероприятия *
                        </label>
                        <textarea
                          name="fullDescription"
                          value={formData.fullDescription}
                          onChange={handleChange}
                          className="w-full p-3 bg-zinc-800 border border-yellow-600/30 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-yellow-500/50 h-64"
                          placeholder="Опишите мероприятие подробно:
                          
                          • Цели и задачи
                          • Программа мероприятия
                          • Что получат участники
                          • Кто будет выступать
                          • Как будет проходить мероприятие
                          
                          Используйте пустые строки для разделения абзацев."
                          required
                        />
                        <div className="text-xs text-gray-400 mt-1">
                          Поддерживается markdown-разметка. Для нового абзаца оставьте пустую строку.
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">
                          Партнеры мероприятия (через запятую)
                        </label>
                        <input
                          type="text"
                          name="partners"
                          value={formData.partners}
                          onChange={handleChange}
                          className="w-full p-3 bg-zinc-800 border border-yellow-600/30 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-yellow-500/50"
                          placeholder="Microsoft, Google, NVIDIA, Kaspi.kz"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Редактор расписания */}
                  <div className="bg-zinc-900/50 border border-yellow-600/20 rounded-xl p-6">
                    <div className="flex items-center justify-between mb-6">
                      <h3 className="text-xl font-bold text-yellow-400">
                        <Calendar className="inline mr-2" size={20} />
                        Расписание мероприятия
                      </h3>
                      <button
                        type="button"
                        onClick={addDay}
                        className="px-4 py-2 bg-gradient-to-r from-yellow-600 to-yellow-500 hover:from-yellow-500 hover:to-yellow-400 text-black rounded-lg font-bold transition flex items-center"
                      >
                        <Plus size={18} className="mr-2" />
                        Добавить день
                      </button>
                    </div>

                    <div className="space-y-6">
                      {scheduleDays.map((day, dayIndex) => (
                        <div key={day.id} className="border border-yellow-600/20 rounded-lg p-5 bg-zinc-900/30">
                          {/* Заголовок дня */}
                          <div className="flex items-center justify-between mb-4">
                            <div className="flex items-center space-x-3">
                              <div className="w-10 h-10 bg-yellow-600/20 rounded-lg flex items-center justify-center">
                                <span className="text-yellow-400 font-bold">{dayIndex + 1}</span>
                              </div>
                              <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-3">
                                <input
                                  type="text"
                                  value={day.day}
                                  onChange={(e) => updateDay(day.id, 'day', e.target.value)}
                                  className="p-2 bg-zinc-800 border border-yellow-600/30 rounded text-white"
                                  placeholder="Название дня (например: День 1)"
                                />
                                <input
                                  type="text"
                                  value={day.date}
                                  onChange={(e) => updateDay(day.id, 'date', e.target.value)}
                                  className="p-2 bg-zinc-800 border border-yellow-600/30 rounded text-white"
                                  placeholder="Дата (например: 15 декабря)"
                                />
                              </div>
                            </div>
                            {scheduleDays.length > 1 && (
                              <button
                                type="button"
                                onClick={() => removeDay(day.id)}
                                className="p-2 bg-red-600/20 text-red-400 hover:bg-red-600/30 rounded-lg transition"
                              >
                                <Trash2 size={18} />
                              </button>
                            )}
                          </div>

                          {/* События дня */}
                          <div className="space-y-3">
                            <div className="flex items-center justify-between mb-2">
                              <h4 className="font-medium text-gray-300">События дня:</h4>
                              <button
                                type="button"
                                onClick={() => addEvent(day.id)}
                                className="px-3 py-1 bg-zinc-800 hover:bg-zinc-700 border border-yellow-600/20 rounded text-sm transition flex items-center"
                              >
                                <Plus size={14} className="mr-1" />
                                Добавить событие
                              </button>
                            </div>

                            {day.events.map((event, eventIndex) => (
                              <div key={event.id} className="flex items-start space-x-3 p-3 bg-zinc-800/50 rounded-lg">
                                <div className="flex-1 grid grid-cols-1 md:grid-cols-3 gap-3">
                                  <div className="flex items-center space-x-2">
                                    <Clock size={16} className="text-yellow-400 flex-shrink-0" />
                                    <input
                                      type="text"
                                      value={event.time}
                                      onChange={(e) => updateEvent(day.id, event.id, 'time', e.target.value)}
                                      className="w-full p-2 bg-zinc-900 border border-yellow-600/30 rounded text-white text-sm"
                                      placeholder="Время (например: 10:00)"
                                    />
                                  </div>
                                  <input
                                    type="text"
                                    value={event.title}
                                    onChange={(e) => updateEvent(day.id, event.id, 'title', e.target.value)}
                                    className="p-2 bg-zinc-900 border border-yellow-600/30 rounded text-white text-sm"
                                    placeholder="Название события"
                                  />
                                  <div className="flex items-center space-x-2">
                                    <input
                                      type="text"
                                      value={event.description}
                                      onChange={(e) => updateEvent(day.id, event.id, 'description', e.target.value)}
                                      className="flex-1 p-2 bg-zinc-900 border border-yellow-600/30 rounded text-white text-sm"
                                      placeholder="Описание (опционально)"
                                    />
                                    {day.events.length > 1 && (
                                      <button
                                        type="button"
                                        onClick={() => removeEvent(day.id, event.id)}
                                        className="p-1.5 bg-red-600/20 text-red-400 hover:bg-red-600/30 rounded transition"
                                      >
                                        <X size={14} />
                                      </button>
                                    )}
                                  </div>
                                </div>
                              </div>
                            ))}
                          </div>

                          {/* Предпросмотр дня */}
                          <div className="mt-4 pt-4 border-t border-yellow-600/20">
                            <div className="text-xs text-gray-400 mb-2">Предпросмотр:</div>
                            <div className="text-sm text-gray-300 space-y-1">
                              <div className="font-medium text-yellow-400">{day.day} ({day.date})</div>
                              {day.events.map((event, idx) => (
                                <div key={idx} className="ml-4">
                                  <span className="text-yellow-500">• {event.time}</span> - {event.title}
                                  {event.description && (
                                    <span className="text-gray-400 ml-2">({event.description})</span>
                                  )}
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="mt-6 p-4 bg-zinc-900/50 border border-yellow-600/20 rounded-lg">
                      <div className="text-sm text-gray-400">
                        <div className="font-medium mb-2">Как будет отображаться на странице мероприятия:</div>
                        <div className="space-y-2">
                          {scheduleDays.map((day, idx) => (
                            <div key={idx} className="ml-4">
                              <div className="font-medium text-yellow-300">{day.day} ({day.date})</div>
                              {day.events.map((event, eventIdx) => (
                                <div key={eventIdx} className="ml-4 text-gray-300">
                                  • {event.time} - {event.title}
                                  {event.description && ` (${event.description})`}
                                </div>
                              ))}
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

{/* Кнопки навигации */}
<div className="flex justify-between pt-6 border-t border-yellow-600/20">
  <button
    type="button"
    onClick={prevStep}
    disabled={currentStep === 1}
    className="px-6 py-3 bg-zinc-900 hover:bg-zinc-800 border border-yellow-600/20 rounded-lg transition disabled:opacity-50 disabled:cursor-not-allowed"
  >
    Назад
  </button>

  {currentStep < steps.length ? (
    <button
      type="button"
      onClick={nextStep}
      className="px-6 py-3 bg-gradient-to-r from-yellow-600 to-yellow-500 hover:from-yellow-500 hover:to-yellow-400 text-black rounded-lg font-bold transition"
    >
      Далее
    </button>
  ) : (
    <button
      type="button"
      onClick={handleSubmit}
      disabled={isSubmitting}
      className="px-8 py-3 bg-gradient-to-r from-yellow-600 to-yellow-500 hover:from-yellow-500 hover:to-yellow-400 text-black rounded-lg font-bold transition disabled:opacity-50 disabled:cursor-not-allowed"
    >
      {isSubmitting ? (
        <>
          <span className="animate-spin inline-block mr-2">⟳</span>
          Создание...
        </>
      ) : (
        <>
          <CheckCircle className="inline mr-2" size={20} />
          Создать мероприятие
        </>
      )}
    </button>
  )}
</div>
     
          </div>

          {/* Предпросмотр */}
          <div className="lg:col-span-1">
            <div className="bg-zinc-950 border border-yellow-600/20 rounded-xl p-6 sticky top-24">
              <h3 className="text-xl font-bold text-yellow-400 mb-4 flex items-center">
                <Eye className="mr-2" size={20} />
                Предпросмотр мероприятия
              </h3>
              
              <div className="space-y-4">
                <div className="aspect-video bg-gradient-to-br from-yellow-600/20 to-yellow-500/10 rounded-lg flex items-center justify-center">
                  {formData.title ? (
                    <div className="text-2xl font-bold text-center p-4">
                      {formData.title}
                    </div>
                  ) : (
                    <FileText className="text-yellow-600/40" size={48} />
                  )}
                </div>
                
                <div>
                  <h4 className="text-lg font-bold mb-2 truncate">
                    {previewEvent.title}
                  </h4>
                  <p className="text-gray-400 text-sm mb-2 line-clamp-3">
                    {previewEvent.description}
                  </p>
                  {previewEvent.fullDescription && (
                    <p className="text-gray-500 text-xs mb-4 line-clamp-2">
                      {previewEvent.fullDescription.substring(0, 100)}...
                    </p>
                  )}
                  
                  <div className="space-y-3 text-sm">
                    <div className="flex items-center space-x-2">
                      <Calendar size={14} className="text-yellow-400 flex-shrink-0" />
                      <span>
                        {previewEvent.startDate 
                          ? new Date(previewEvent.startDate).toLocaleDateString('ru-RU', {
                              day: 'numeric',
                              month: 'long',
                              hour: '2-digit',
                              minute: '2-digit'
                            })
                          : 'Дата не указана'}
                      </span>
                    </div>
                    
                    <div className="flex items-center space-x-2">
                      <MapPin size={14} className="text-yellow-400 flex-shrink-0" />
                      <span className="truncate">
                        {previewEvent.format === 'online' ? 'Онлайн' : previewEvent.location}
                      </span>
                    </div>
                    
                    <div className="flex items-center space-x-2">
                      <Users size={14} className="text-yellow-400 flex-shrink-0" />
                      <span>
                        0/{previewEvent.maxParticipants || '∞'} участников
                      </span>
                    </div>
                    
                    <div className="flex items-center space-x-2">
                      <Tag size={14} className="text-yellow-400 flex-shrink-0" />
                      <span className="capitalize">
                        {previewEvent.category === 'hackathon' ? 'Хакатон' :
                         previewEvent.category === 'meetup' ? 'Митап' :
                         previewEvent.category === 'conference' ? 'Конференция' :
                         previewEvent.category === 'workshop' ? 'Воркшоп' : 'Контест'}
                      </span>
                      <span className="font-bold text-yellow-400">
                        {previewEvent.isFree ? 'Бесплатно' : `${previewEvent.price} ${previewEvent.currency}`}
                      </span>
                    </div>

                    {previewEvent.schedule && previewEvent.schedule.length > 0 && (
                      <div className="flex items-center space-x-2 text-xs text-gray-400">
                        <Calendar size={12} className="text-yellow-400 flex-shrink-0" />
                        <span>{previewEvent.schedule.length} дня расписания</span>
                      </div>
                    )}
                  </div>
                </div>
                
                <div className="pt-4 border-t border-yellow-600/20">
                  <div className="text-sm text-gray-400 mb-2">Прогресс заполнения:</div>
                  <div className="w-full bg-zinc-800 rounded-full h-2 mb-1">
                    <div 
                      className="bg-gradient-to-r from-yellow-600 to-yellow-500 h-2 rounded-full transition-all duration-300"
                      style={{ width: `${(currentStep / 5) * 100}%` }}
                    ></div>
                  </div>
                  <div className="text-xs text-gray-400 flex justify-between">
                    <span>Шаг {currentStep} из 5</span>
                    <span>{Math.round((currentStep / 5) * 100)}%</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn {
          animation: fadeIn 0.3s ease-out;
        }
        .line-clamp-3 {
          display: -webkit-box;
          -webkit-line-clamp: 3;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
        .line-clamp-2 {
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
      `}</style>
    </div>
  );
};

export default CreateEventPage;