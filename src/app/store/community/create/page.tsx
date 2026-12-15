// src/app/store/community/create/page.tsx
"use client";
import React, { useState, useEffect } from 'react';
import { 
  ArrowLeft, Hash, Globe, Lock, Users, 
  Check, X, AlertCircle, Loader2 
} from 'lucide-react';
import { useRouter } from 'next/navigation';
import Sidebar from "@/components/sidebar";
import Link from 'next/link';

// Предопределенные теги для выбора
const PREDEFINED_TAGS = [
  'IT', 'Разработка', 'Дизайн', 'Стартапы', 'Бизнес',
  'Наука', 'Исследования', 'Карьера', 'Образование',
  'Web3', 'AI', 'React', 'JavaScript', 'Python',
  'Нетворкинг', 'Хакатон', 'Митап', 'Проекты', 'Фриланс'
];

// Категории
const CATEGORIES = [
  { value: 'it', label: 'IT & Разработка' },
  { value: 'design', label: 'Дизайн & Креатив' },
  { value: 'startups', label: 'Стартапы & Бизнес' },
  { value: 'science', label: 'Наука & Исследования' },
  { value: 'career', label: 'Карьера & HR' },
  { value: 'education', label: 'Образование' },
  { value: 'other', label: 'Другое' }
];

// Типы сообществ
const COMMUNITY_TYPES = [
  { 
    value: 'public', 
    label: 'Публичное', 
    description: 'Любой может просматривать и присоединяться',
    icon: <Globe size={20} />
  },
  { 
    value: 'closed', 
    label: 'Закрытое', 
    description: 'Просмотр для всех, присоединение по заявке',
    icon: <Users size={20} />
  },
  { 
    value: 'private', 
    label: 'Частное', 
    description: 'Только по приглашению или ссылке',
    icon: <Lock size={20} />
  }
];

const CreateCommunityPage = () => {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [slugAvailable, setSlugAvailable] = useState<boolean | null>(null);
  const [slugChecking, setSlugChecking] = useState(false);
  
  // Форма данных
  const [formData, setFormData] = useState({
    name: '',
    slug: '',
    description: '',
    shortDescription: '',
    type: 'public',
    category: '',
    tags: [] as string[],
    city: '',
    country: 'Казахстан',
    format: '',
    rules: '',
    contactEmail: ''
  });
  
  // Ошибки валидации
  const [errors, setErrors] = useState<Record<string, string>>({});
  
  // Проверка авторизации при загрузке
  useEffect(() => {
    checkAuth();
  }, []);
  
  const checkAuth = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/auth/check', {
        credentials: 'include'
      });
      
      if (!response.ok) {
        // Перенаправляем на страницу авторизации с returnUrl
        router.push(`/auth?returnUrl=${encodeURIComponent('/store/community/create')}`);
      }
    } catch (error) {
      console.error('Ошибка проверки авторизации:', error);
      router.push(`/auth?returnUrl=${encodeURIComponent('/store/community/create')}`);
    }
  };
  
  // Генерация slug из названия
  const generateSlug = (name: string) => {
    return name
      .toLowerCase()
      .replace(/[^\w\s-]/g, '')
      .replace(/\s+/g, '-')
      .replace(/--+/g, '-')
      .trim();
  };
  
  // Проверка доступности slug
  const checkSlugAvailability = async (slug: string) => {
    if (!slug || slug.length < 3) {
      setSlugAvailable(null);
      return;
    }
    
    setSlugChecking(true);
    try {
      const response = await fetch(`http://localhost:5000/api/communities/${slug}`);
      
      if (response.status === 404) {
        setSlugAvailable(true);
      } else {
        setSlugAvailable(false);
      }
    } catch (error) {
      console.error('Ошибка проверки slug:', error);
      setSlugAvailable(null);
    } finally {
      setSlugChecking(false);
    }
  };
  
  // Обработчик изменения названия
  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const name = e.target.value;
    setFormData(prev => ({ ...prev, name }));
    
    // Автоматически генерируем slug если он пустой или совпадает с предыдущим
    if (!formData.slug || formData.slug === generateSlug(formData.name)) {
      const newSlug = generateSlug(name);
      setFormData(prev => ({ ...prev, slug: newSlug }));
      if (newSlug.length >= 3) {
        checkSlugAvailability(newSlug);
      }
    }
  };
  
  // Обработчик изменения slug
  const handleSlugChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const slug = e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, '');
    setFormData(prev => ({ ...prev, slug }));
    
    if (slug.length >= 3) {
      const debounceTimer = setTimeout(() => {
        checkSlugAvailability(slug);
      }, 500);
      
      return () => clearTimeout(debounceTimer);
    } else {
      setSlugAvailable(null);
    }
  };
  
  // Обработчик изменения описания
  const handleDescriptionChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const description = e.target.value;
    setFormData(prev => ({ ...prev, description }));
    
    // Автоматически генерируем краткое описание если оно пустое
    if (!formData.shortDescription && description.length > 0) {
      const shortDesc = description.length > 150 
        ? description.substring(0, 147) + '...' 
        : description;
      setFormData(prev => ({ ...prev, shortDescription: shortDesc }));
    }
  };
  
  // Добавление/удаление тега
  const toggleTag = (tag: string) => {
    setFormData(prev => {
      if (prev.tags.includes(tag)) {
        return { ...prev, tags: prev.tags.filter(t => t !== tag) };
      } else {
        return { ...prev, tags: [...prev.tags, tag] };
      }
    });
  };
  
  // Валидация формы
  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    
    if (!formData.name.trim()) {
      newErrors.name = 'Название обязательно';
    } else if (formData.name.length < 3) {
      newErrors.name = 'Минимум 3 символа';
    } else if (formData.name.length > 50) {
      newErrors.name = 'Максимум 50 символов';
    }
    
    if (!formData.slug.trim()) {
      newErrors.slug = 'URL обязательно';
    } else if (!/^[a-z0-9-]+$/.test(formData.slug)) {
      newErrors.slug = 'Только латинские буквы, цифры и дефисы';
    } else if (slugAvailable === false) {
      newErrors.slug = 'Этот URL уже занят';
    }
    
    if (!formData.description.trim()) {
      newErrors.description = 'Описание обязательно';
    } else if (formData.description.length < 100) {
      newErrors.description = 'Минимум 100 символов';
    } else if (formData.description.length > 500) {
      newErrors.description = 'Максимум 500 символов';
    }
    
    if (formData.tags.length === 0) {
      newErrors.tags = 'Выберите хотя бы один тег';
    }
    
    if (formData.contactEmail && !/^\S+@\S+\.\S+$/.test(formData.contactEmail)) {
      newErrors.contactEmail = 'Некорректный email';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };
  
  // Отправка формы
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }
    
    setIsLoading(true);
    
    try {
      const response = await fetch('http://localhost:5000/api/communities', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        credentials: 'include',
        body: JSON.stringify(formData)
      });
      
      const data = await response.json();
      
      if (!response.ok) {
        throw new Error(data.message || 'Ошибка создания сообщества');
      }
      
      // Успешно создано - перенаправляем на страницу сообщества
      router.push(`/store/community/${formData.slug}`);
      
    } catch (error: any) {
      console.error('Ошибка создания сообщества:', error);
      setErrors(prev => ({
        ...prev,
        submit: error.message || 'Не удалось создать сообщество'
      }));
    } finally {
      setIsLoading(false);
    }
  };
  
  // Счетчики символов
  const descriptionCount = formData.description.length;
  const shortDescriptionCount = formData.shortDescription.length;
  
  return (
    <div className="min-h-screen bg-black text-white">
      <Sidebar />
      
      {/* Header */}
      <header className="bg-zinc-950/95 backdrop-blur-sm border-b border-yellow-600/20 sticky top-0 z-50">
        <div className="container mx-auto px-6 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <button 
                onClick={() => router.push('/store/community')}
                className="p-2 hover:bg-zinc-900 rounded-lg transition-all hover:scale-105"
              >
                <ArrowLeft size={20} />
              </button>
              <div>
                <h1 className="text-xl font-bold bg-gradient-to-r from-yellow-400 via-yellow-500 to-yellow-600 bg-clip-text text-transparent">
                  Создать сообщество
                </h1>
                <p className="text-sm text-gray-400">
                  Объединяйте людей вокруг общих интересов
                </p>
              </div>
            </div>
          </div>
        </div>
      </header>
      
      <div className="container mx-auto px-6 py-8">
        <div className="max-w-2xl mx-auto">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Основная информация */}
            <div className="bg-zinc-950/95 backdrop-blur-sm border border-yellow-600/20 rounded-xl p-6">
              <h2 className="text-lg font-bold text-yellow-400 mb-4 flex items-center">
                <Hash size={18} className="mr-2" />
                Основная информация
              </h2>
              
              {/* Название */}
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Название сообщества *
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={handleNameChange}
                  placeholder="Например: Tech Hub Almaty"
                  className={`w-full bg-zinc-900 border ${
                    errors.name ? 'border-red-500' : 'border-yellow-600/30'
                  } rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-yellow-500/50 transition`}
                  maxLength={50}
                />
                {errors.name && (
                  <p className="mt-1 text-sm text-red-400 flex items-center">
                    <AlertCircle size={14} className="mr-1" /> {errors.name}
                  </p>
                )}
                <div className="mt-1 text-xs text-gray-400 text-right">
                  {formData.name.length}/50
                </div>
              </div>
              
              {/* URL */}
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  URL адрес *
                  <span className="text-gray-400 text-xs ml-2">
                    (будет использоваться для ссылки на сообщество)
                  </span>
                </label>
                <div className="flex items-center">
                  <span className="bg-zinc-900 border border-yellow-600/30 border-r-0 rounded-l-lg px-3 py-3 text-gray-400">
                    collwave.ru/store/community/
                  </span>
                  <div className="relative flex-1">
                    <input
                      type="text"
                      value={formData.slug}
                      onChange={handleSlugChange}
                      placeholder="tech-hub-almaty"
                      className={`w-full bg-zinc-900 border ${
                        errors.slug ? 'border-red-500' : 'border-yellow-600/30'
                      } rounded-r-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-yellow-500/50 transition`}
                    />
                    {slugChecking ? (
                      <div className="absolute right-3 top-1/2 -translate-y-1/2">
                        <Loader2 size={16} className="animate-spin text-yellow-400" />
                      </div>
                    ) : slugAvailable !== null && (
                      <div className="absolute right-3 top-1/2 -translate-y-1/2">
                        {slugAvailable ? (
                          <Check size={16} className="text-green-400" />
                        ) : (
                          <X size={16} className="text-red-400" />
                        )}
                      </div>
                    )}
                  </div>
                </div>
                {errors.slug && (
                  <p className="mt-1 text-sm text-red-400 flex items-center">
                    <AlertCircle size={14} className="mr-1" /> {errors.slug}
                  </p>
                )}
                <p className="mt-1 text-xs text-gray-400">
                  Только латинские буквы, цифры и дефисы. Минимум 3 символа.
                </p>
              </div>
              
              {/* Описание */}
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Описание *
                  <span className="text-gray-400 text-xs ml-2">
                    (расскажите о цели и тематике сообщества)
                  </span>
                </label>
                <textarea
                  value={formData.description}
                  onChange={handleDescriptionChange}
                  placeholder="Опишите ваше сообщество: чем занимаетесь, для кого оно, какие цели преследуете..."
                  rows={4}
                  className={`w-full bg-zinc-900 border ${
                    errors.description ? 'border-red-500' : 'border-yellow-600/30'
                  } rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-yellow-500/50 transition resize-none`}
                  maxLength={500}
                />
                {errors.description && (
                  <p className="mt-1 text-sm text-red-400 flex items-center">
                    <AlertCircle size={14} className="mr-1" /> {errors.description}
                  </p>
                )}
                <div className="mt-1 text-xs text-gray-400 flex justify-between">
                  <span>
                    {descriptionCount < 100 ? (
                      <span className="text-red-400">
                        Минимум 100 символов. Осталось: {100 - descriptionCount}
                      </span>
                    ) : (
                      <span className="text-green-400">✓ Достаточно символов</span>
                    )}
                  </span>
                  <span>{descriptionCount}/500</span>
                </div>
              </div>
              
              {/* Краткое описание */}
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Краткое описание
                  <span className="text-gray-400 text-xs ml-2">
                    (отображается в карточке сообщества, необязательно)
                  </span>
                </label>
                <textarea
                  value={formData.shortDescription}
                  onChange={(e) => setFormData(prev => ({ 
                    ...prev, 
                    shortDescription: e.target.value 
                  }))}
                  placeholder="Краткое описание для карточки в списке сообществ..."
                  rows={2}
                  className="w-full bg-zinc-900 border border-yellow-600/30 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-yellow-500/50 transition resize-none"
                  maxLength={150}
                />
                <div className="mt-1 text-xs text-gray-400 text-right">
                  {shortDescriptionCount}/150
                </div>
              </div>
            </div>
            
            {/* Тип и категория */}
            <div className="bg-zinc-950/95 backdrop-blur-sm border border-yellow-600/20 rounded-xl p-6">
              <h2 className="text-lg font-bold text-yellow-400 mb-4">
                Тип и категория
              </h2>
              
              {/* Тип сообщества */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-300 mb-3">
                  Тип сообщества *
                </label>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  {COMMUNITY_TYPES.map((type) => (
                    <button
                      key={type.value}
                      type="button"
                      onClick={() => setFormData(prev => ({ ...prev, type: type.value }))}
                      className={`p-4 rounded-lg border-2 transition-all text-left ${
                        formData.type === type.value
                          ? 'border-yellow-500 bg-yellow-500/10'
                          : 'border-yellow-600/20 hover:border-yellow-500/50 bg-zinc-900/50'
                      }`}
                    >
                      <div className="flex items-center mb-2">
                        <div className={`p-2 rounded-lg ${
                          formData.type === type.value
                            ? 'bg-yellow-500/20'
                            : 'bg-zinc-800'
                        }`}>
                          {type.icon}
                        </div>
                        <span className="ml-2 font-medium">{type.label}</span>
                      </div>
                      <p className="text-xs text-gray-400">{type.description}</p>
                    </button>
                  ))}
                </div>
              </div>
              
              {/* Категория */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Категория
                  <span className="text-gray-400 text-xs ml-2">(необязательно)</span>
                </label>
                <select
                  value={formData.category}
                  onChange={(e) => setFormData(prev => ({ ...prev, category: e.target.value }))}
                  className="w-full bg-zinc-900 border border-yellow-600/30 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-yellow-500/50 transition"
                >
                  <option value="">Выберите категорию</option>
                  {CATEGORIES.map((cat) => (
                    <option key={cat.value} value={cat.value}>
                      {cat.label}
                    </option>
                  ))}
                </select>
              </div>
              
              {/* Теги */}
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-3">
                  Теги *
                  <span className="text-gray-400 text-xs ml-2">
                    (выберите минимум один тег, максимум 10)
                  </span>
                </label>
                <div className="flex flex-wrap gap-2 mb-2">
                  {formData.tags.map((tag) => (
                    <button
                      key={tag}
                      type="button"
                      onClick={() => toggleTag(tag)}
                      className="px-3 py-1.5 bg-yellow-500/20 border border-yellow-500/40 rounded-lg text-sm font-medium flex items-center space-x-2 hover:bg-yellow-500/30 transition"
                    >
                      <span>#{tag}</span>
                      <X size={12} />
                    </button>
                  ))}
                </div>
                {errors.tags && (
                  <p className="mt-1 mb-3 text-sm text-red-400 flex items-center">
                    <AlertCircle size={14} className="mr-1" /> {errors.tags}
                  </p>
                )}
                <div className="flex flex-wrap gap-2">
                  {PREDEFINED_TAGS.map((tag) => (
                    <button
                      key={tag}
                      type="button"
                      onClick={() => toggleTag(tag)}
                      className={`px-3 py-1.5 rounded-lg text-sm border transition ${
                        formData.tags.includes(tag)
                          ? 'bg-yellow-500/20 border-yellow-500/40'
                          : 'bg-zinc-900 border-yellow-600/20 hover:border-yellow-500/50'
                      }`}
                    >
                      #{tag}
                    </button>
                  ))}
                </div>
              </div>
            </div>
            
            {/* Дополнительная информация */}
            <div className="bg-zinc-950/95 backdrop-blur-sm border border-yellow-600/20 rounded-xl p-6">
              <h2 className="text-lg font-bold text-yellow-400 mb-4">
                Дополнительная информация
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                {/* Город */}
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Город
                  </label>
                  <input
                    type="text"
                    value={formData.city}
                    onChange={(e) => setFormData(prev => ({ ...prev, city: e.target.value }))}
                    placeholder="Например: Алматы"
                    className="w-full bg-zinc-900 border border-yellow-600/30 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-yellow-500/50 transition"
                  />
                </div>
                
                {/* Страна */}
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Страна
                  </label>
                  <input
                    type="text"
                    value={formData.country}
                    onChange={(e) => setFormData(prev => ({ ...prev, country: e.target.value }))}
                    placeholder="Например: Казахстан"
                    className="w-full bg-zinc-900 border border-yellow-600/30 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-yellow-500/50 transition"
                  />
                </div>
              </div>
              
              {/* Email для связи */}
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Email для связи
                  <span className="text-gray-400 text-xs ml-2">(необязательно)</span>
                </label>
                <input
                  type="email"
                  value={formData.contactEmail}
                  onChange={(e) => setFormData(prev => ({ ...prev, contactEmail: e.target.value }))}
                  placeholder="contact@example.com"
                  className={`w-full bg-zinc-900 border ${
                    errors.contactEmail ? 'border-red-500' : 'border-yellow-600/30'
                  } rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-yellow-500/50 transition`}
                />
                {errors.contactEmail && (
                  <p className="mt-1 text-sm text-red-400 flex items-center">
                    <AlertCircle size={14} className="mr-1" /> {errors.contactEmail}
                  </p>
                )}
              </div>
              
              {/* Правила сообщества */}
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Правила сообщества
                  <span className="text-gray-400 text-xs ml-2">
                    (можно добавить позже в настройках)
                  </span>
                </label>
                <textarea
                  value={formData.rules}
                  onChange={(e) => setFormData(prev => ({ ...prev, rules: e.target.value }))}
                  placeholder="Основные правила поведения в сообществе..."
                  rows={3}
                  className="w-full bg-zinc-900 border border-yellow-600/30 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-yellow-500/50 transition resize-none"
                />
              </div>
            </div>
            
            {/* Ошибка отправки */}
            {errors.submit && (
              <div className="p-4 bg-red-500/10 border border-red-500/30 rounded-lg">
                <p className="text-red-400 flex items-center">
                  <AlertCircle size={16} className="mr-2" />
                  {errors.submit}
                </p>
              </div>
            )}
            
            {/* Кнопки */}
            <div className="flex justify-between items-center">
              <button
                type="button"
                onClick={() => router.push('/store/community')}
                className="px-6 py-3 border border-yellow-600/30 hover:border-yellow-500/50 rounded-lg font-medium transition hover:bg-zinc-900"
              >
                Отмена
              </button>
              
              <button
                type="submit"
                disabled={isLoading || slugChecking || slugAvailable === false}
                className={`px-6 py-3 rounded-lg font-bold transition-all flex items-center space-x-2 ${
                  isLoading || slugChecking || slugAvailable === false
                    ? 'bg-zinc-800 text-gray-500 cursor-not-allowed'
                    : 'bg-gradient-to-r from-yellow-600 to-yellow-500 hover:from-yellow-500 hover:to-yellow-400 text-black hover:scale-105'
                }`}
              >
                {isLoading ? (
                  <>
                    <Loader2 size={18} className="animate-spin" />
                    <span>Создание...</span>
                  </>
                ) : (
                  <span>Создать сообщество</span>
                )}
              </button>
            </div>
            
            {/* Подсказка */}
            <div className="text-center text-sm text-gray-400">
              <p>
                После создания вы сможете настроить дополнительные параметры, 
                добавить администраторов и кастомизировать сообщество.
              </p>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default CreateCommunityPage;