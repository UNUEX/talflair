// src/app/store/team/create/page.tsx
"use client";

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { 
  ArrowLeft, Users, Target, Briefcase, 
  MapPin, Tag, Zap, Mail, MessageCircle, 
  Send, Plus, X, Globe
} from 'lucide-react';
import Sidebar from "@/components/sidebar";

const CreateTeamPage = () => {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  
  // Проверка авторизации
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userName, setUserName] = useState('');
  const [userType, setUserType] = useState('');

  // Форма
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    fullDescription: '',
    category: 'technical',
    location: 'Удалённо',
    founded: new Date().getFullYear().toString(),
    tags: [] as string[],
    skills: [] as string[],
    contactEmail: '',
    discordLink: '',
    telegramLink: '',
    isRecruiting: true,
    openToProjects: true,
    lookingForRoles: [] as string[],
  });

  const [currentTag, setCurrentTag] = useState('');
  const [currentSkill, setCurrentSkill] = useState('');
  const [currentRole, setCurrentRole] = useState('');

  // Категории команды
  const categories = [
    { value: 'technical', label: 'Техническая', color: 'bg-blue-900/30 text-blue-400' },
    { value: 'creative', label: 'Креативная', color: 'bg-purple-900/30 text-purple-400' },
    { value: 'research', label: 'Исследовательская', color: 'bg-emerald-900/30 text-emerald-400' },
  ];

  // Локации
  const locations = [
    'Удалённо',
    'Гибрид',
    'Нур-Султан',
    'Алматы',
    'Шымкент',
    'Атырау',
    'Караганда',
    'Актобе'
  ];

  // Проверка авторизации при загрузке
  useEffect(() => {
    const checkAuth = () => {
      if (typeof window !== 'undefined') {
        const userName = localStorage.getItem('userName');
        const userType = localStorage.getItem('userType');
        
        if (userName) {
          setIsAuthenticated(true);
          setUserName(userName);
          setUserType(userType || 'user');
          
          // Устанавливаем email из localStorage если есть
          const userEmail = localStorage.getItem('userEmail') || '';
          setFormData(prev => ({
            ...prev,
            contactEmail: userEmail
          }));
        } else {
          // Не авторизован - редирект на страницу входа
          router.push(`/auth?returnUrl=/store/team/create`);
        }
      }
    };

    checkAuth();
  }, [router]);

  // Обработчики для массивов
  const handleAddTag = () => {
    if (currentTag.trim() && !formData.tags.includes(currentTag.trim())) {
      setFormData({
        ...formData,
        tags: [...formData.tags, currentTag.trim()]
      });
      setCurrentTag('');
    }
  };

  const handleRemoveTag = (tagToRemove: string) => {
    setFormData({
      ...formData,
      tags: formData.tags.filter(tag => tag !== tagToRemove)
    });
  };

  const handleAddSkill = () => {
    if (currentSkill.trim() && !formData.skills.includes(currentSkill.trim())) {
      setFormData({
        ...formData,
        skills: [...formData.skills, currentSkill.trim()]
      });
      setCurrentSkill('');
    }
  };

  const handleRemoveSkill = (skillToRemove: string) => {
    setFormData({
      ...formData,
      skills: formData.skills.filter(skill => skill !== skillToRemove)
    });
  };

  const handleAddRole = () => {
    if (currentRole.trim() && !formData.lookingForRoles.includes(currentRole.trim())) {
      setFormData({
        ...formData,
        lookingForRoles: [...formData.lookingForRoles, currentRole.trim()]
      });
      setCurrentRole('');
    }
  };

  const handleRemoveRole = (roleToRemove: string) => {
    setFormData({
      ...formData,
      lookingForRoles: formData.lookingForRoles.filter(role => role !== roleToRemove)
    });
  };

  // Обработка отправки формы
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setIsLoading(true);

    // Валидация
    if (!formData.name.trim()) {
      setError('Введите название команды');
      setIsLoading(false);
      return;
    }

    if (!formData.description.trim()) {
      setError('Введите описание команды');
      setIsLoading(false);
      return;
    }

    if (!formData.contactEmail.trim()) {
      setError('Введите email для связи');
      setIsLoading(false);
      return;
    }

    try {
      // Отправляем данные на сервер
      const response = await fetch('http://localhost:5000/api/teams', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        credentials: 'include',
        body: JSON.stringify(formData)
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Ошибка при создании команды');
      }

      setSuccess('Команда успешно создана!');
      
      // Через 2 секунды редирект на страницу команд
      setTimeout(() => {
        router.push('/store/team');
      }, 2000);

    } catch (err: any) {
      setError(err.message || 'Произошла ошибка при создании команды');
      console.error('Ошибка создания команды:', err);
    } finally {
      setIsLoading(false);
    }
  };

  // Если проверяем авторизацию, показываем загрузку
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-yellow-500"></div>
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
                onClick={() => router.push('/store/team')}
                className="p-2 hover:bg-zinc-900 rounded-lg transition group"
              >
                <ArrowLeft size={20} className="text-yellow-500 group-hover:text-yellow-400" />
              </button>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-yellow-400 via-yellow-500 to-yellow-600 bg-clip-text text-transparent">
                  Создать новую команду
                </h1>
                <p className="text-sm text-gray-400">Заполните информацию о вашей команде</p>
              </div>
            </div>

            <div className="text-sm text-gray-400">
              Создает: <span className="text-yellow-400">{userName}</span>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-6 py-8">
        <div className="max-w-4xl mx-auto">
          {/* Основная форма */}
          <div className="bg-gradient-to-r from-zinc-900 to-zinc-950 border border-yellow-600/20 rounded-2xl p-8 mb-8">
            <form onSubmit={handleSubmit} className="space-y-8">
              {/* Основная информация */}
              <div>
                <h2 className="text-xl font-bold text-yellow-400 mb-6 flex items-center">
                  <Briefcase className="mr-2" size={24} />
                  Основная информация
                </h2>
                
                <div className="space-y-6">
                  {/* Название команды */}
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Название команды *
                    </label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      className="w-full p-3 bg-zinc-900/50 border border-yellow-600/20 rounded-lg text-white placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-yellow-500/50"
                      placeholder="Например: Quantum Builders"
                      required
                    />
                  </div>

                  {/* Краткое описание */}
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Краткое описание *
                    </label>
                    <textarea
                      value={formData.description}
                      onChange={(e) => setFormData({...formData, description: e.target.value})}
                      className="w-full p-3 bg-zinc-900/50 border border-yellow-600/20 rounded-lg text-white placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-yellow-500/50"
                      placeholder="Опишите чем занимается ваша команда в 1-2 предложениях"
                      rows={3}
                      required
                    />
                    <p className="text-xs text-gray-500 mt-1">Это описание будет отображаться в карточке команды</p>
                  </div>

                  {/* Полное описание */}
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Полное описание команды
                      <span className="text-gray-500 text-sm ml-2">(опционально)</span>
                    </label>
                    <textarea
                      value={formData.fullDescription}
                      onChange={(e) => setFormData({...formData, fullDescription: e.target.value})}
                      className="w-full p-3 bg-zinc-900/50 border border-yellow-600/20 rounded-lg text-white placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-yellow-500/50"
                      placeholder="Расскажите подробнее о вашей команде: цели, миссия, проекты, достижения..."
                      rows={5}
                    />
                  </div>

                  {/* Категория и Локация */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Категория */}
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">
                        Категория команды *
                      </label>
                      <div className="grid grid-cols-3 gap-2">
                        {categories.map((cat) => (
                          <button
                            type="button"
                            key={cat.value}
                            onClick={() => setFormData({...formData, category: cat.value})}
                            className={`p-3 rounded-lg border transition ${formData.category === cat.value 
                              ? `${cat.color} border-yellow-500` 
                              : 'bg-zinc-900/50 border-yellow-600/20 hover:border-yellow-500/50'}`}
                          >
                            {cat.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Локация */}
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">
                        Локация *
                      </label>
                      <select
                        value={formData.location}
                        onChange={(e) => setFormData({...formData, location: e.target.value})}
                        className="w-full p-3 bg-zinc-900/50 border border-yellow-600/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-yellow-500/50"
                      >
                        {locations.map((loc) => (
                          <option key={loc} value={loc} className="bg-zinc-900">
                            {loc}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Год основания */}
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Год основания команды
                    </label>
                    <input
                      type="text"
                      value={formData.founded}
                      onChange={(e) => setFormData({...formData, founded: e.target.value})}
                      className="w-full md:w-48 p-3 bg-zinc-900/50 border border-yellow-600/20 rounded-lg text-white placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-yellow-500/50"
                      placeholder="2024"
                    />
                  </div>
                </div>
              </div>

              {/* Теги */}
              <div>
                <h2 className="text-xl font-bold text-yellow-400 mb-6 flex items-center">
                  <Tag className="mr-2" size={24} />
                  Теги команды
                </h2>
                
                <div className="mb-4">
                  <div className="flex gap-2 mb-3">
                    <input
                      type="text"
                      value={currentTag}
                      onChange={(e) => setCurrentTag(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), handleAddTag())}
                      className="flex-1 p-3 bg-zinc-900/50 border border-yellow-600/20 rounded-lg text-white placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-yellow-500/50"
                      placeholder="Добавить тег (нажмите Enter)"
                    />
                    <button
                      type="button"
                      onClick={handleAddTag}
                      className="px-4 py-3 bg-gradient-to-r from-yellow-600 to-yellow-500 hover:from-yellow-500 hover:to-yellow-400 text-black rounded-lg font-bold transition flex items-center"
                    >
                      <Plus size={20} />
                    </button>
                  </div>
                  
                  {/* Список тегов */}
                  <div className="flex flex-wrap gap-2">
                    {formData.tags.map((tag, index) => (
                      <div key={index} className="flex items-center gap-1 px-3 py-1.5 bg-zinc-900 text-gray-300 rounded-lg border border-yellow-600/20">
                        <span>{tag}</span>
                        <button
                          type="button"
                          onClick={() => handleRemoveTag(tag)}
                          className="ml-1 text-gray-400 hover:text-red-400"
                        >
                          <X size={14} />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Навыки и технологии */}
              <div>
                <h2 className="text-xl font-bold text-yellow-400 mb-6 flex items-center">
                  <Zap className="mr-2" size={24} />
                  Навыки и технологии
                </h2>
                
                <div className="mb-4">
                  <div className="flex gap-2 mb-3">
                    <input
                      type="text"
                      value={currentSkill}
                      onChange={(e) => setCurrentSkill(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), handleAddSkill())}
                      className="flex-1 p-3 bg-zinc-900/50 border border-yellow-600/20 rounded-lg text-white placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-yellow-500/50"
                      placeholder="Добавить навык (React, Python, UI/UX...)"
                    />
                    <button
                      type="button"
                      onClick={handleAddSkill}
                      className="px-4 py-3 bg-gradient-to-r from-yellow-600 to-yellow-500 hover:from-yellow-500 hover:to-yellow-400 text-black rounded-lg font-bold transition flex items-center"
                    >
                      <Plus size={20} />
                    </button>
                  </div>
                  
                  {/* Список навыков */}
                  <div className="flex flex-wrap gap-2">
                    {formData.skills.map((skill, index) => (
                      <div key={index} className="flex items-center gap-1 px-3 py-1.5 bg-zinc-900 text-gray-300 rounded-lg border border-yellow-600/20">
                        <span>{skill}</span>
                        <button
                          type="button"
                          onClick={() => handleRemoveSkill(skill)}
                          className="ml-1 text-gray-400 hover:text-red-400"
                        >
                          <X size={14} />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Контакты */}
              <div>
                <h2 className="text-xl font-bold text-yellow-400 mb-6 flex items-center">
                  <Mail className="mr-2" size={24} />
                  Контакты
                </h2>
                
                <div className="space-y-4">
                  {/* Email для связи */}
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Email для связи *
                    </label>
                    <input
                      type="email"
                      value={formData.contactEmail}
                      onChange={(e) => setFormData({...formData, contactEmail: e.target.value})}
                      className="w-full p-3 bg-zinc-900/50 border border-yellow-600/20 rounded-lg text-white placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-yellow-500/50"
                      placeholder="contact@team.com"
                      required
                    />
                  </div>

                  {/* Discord и Telegram */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2 flex items-center">
                        <MessageCircle className="mr-2" size={16} />
                        Discord ссылка
                      </label>
                      <input
                        type="url"
                        value={formData.discordLink}
                        onChange={(e) => setFormData({...formData, discordLink: e.target.value})}
                        className="w-full p-3 bg-zinc-900/50 border border-yellow-600/20 rounded-lg text-white placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-yellow-500/50"
                        placeholder="https://discord.gg/..."
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2 flex items-center">
                        <Send className="mr-2" size={16} />
                        Telegram ссылка
                      </label>
                      <input
                        type="url"
                        value={formData.telegramLink}
                        onChange={(e) => setFormData({...formData, telegramLink: e.target.value})}
                        className="w-full p-3 bg-zinc-900/50 border border-yellow-600/20 rounded-lg text-white placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-yellow-500/50"
                        placeholder="https://t.me/..."
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Настройки команды */}
              <div>
                <h2 className="text-xl font-bold text-yellow-400 mb-6 flex items-center">
                  <Target className="mr-2" size={24} />
                  Настройки команды
                </h2>
                
                <div className="space-y-4">
                  {/* Чекбоксы */}
                  <div className="space-y-3">
                    <label className="flex items-center space-x-3 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={formData.isRecruiting}
                        onChange={(e) => setFormData({...formData, isRecruiting: e.target.checked})}
                        className="w-4 h-4 text-yellow-600 bg-zinc-900 border-yellow-600/50 rounded focus:ring-yellow-500"
                      />
                      <span className="text-gray-300">Набор участников открыт</span>
                    </label>
                    
                    <label className="flex items-center space-x-3 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={formData.openToProjects}
                        onChange={(e) => setFormData({...formData, openToProjects: e.target.checked})}
                        className="w-4 h-4 text-yellow-600 bg-zinc-900 border-yellow-600/50 rounded focus:ring-yellow-500"
                      />
                      <span className="text-gray-300">Команда открыта к новым проектам</span>
                    </label>
                  </div>

                  {/* Кого ищут */}
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Кого ищет команда
                      <span className="text-gray-500 text-sm ml-2">(если набор открыт)</span>
                    </label>
                    
                    <div className="flex gap-2 mb-3">
                      <input
                        type="text"
                        value={currentRole}
                        onChange={(e) => setCurrentRole(e.target.value)}
                        onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), handleAddRole())}
                        className="flex-1 p-3 bg-zinc-900/50 border border-yellow-600/20 rounded-lg text-white placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-yellow-500/50"
                        placeholder="Добавить роль (Frontend Developer, DevOps...)"
                      />
                      <button
                        type="button"
                        onClick={handleAddRole}
                        className="px-4 py-3 bg-gradient-to-r from-yellow-600 to-yellow-500 hover:from-yellow-500 hover:to-yellow-400 text-black rounded-lg font-bold transition flex items-center"
                      >
                        <Plus size={20} />
                      </button>
                    </div>
                    
                    {/* Список ролей */}
                    <div className="flex flex-wrap gap-2">
                      {formData.lookingForRoles.map((role, index) => (
                        <div key={index} className="flex items-center gap-1 px-3 py-1.5 bg-yellow-600/10 text-yellow-300 rounded-full border border-yellow-600/20">
                          <span>{role}</span>
                          <button
                            type="button"
                            onClick={() => handleRemoveRole(role)}
                            className="ml-1 text-yellow-400 hover:text-red-400"
                          >
                            <X size={14} />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Сообщения об ошибке/успехе */}
              {error && (
                <div className="p-4 bg-red-500/20 text-red-200 rounded-lg border border-red-500/30">
                  {error}
                </div>
              )}
              
              {success && (
                <div className="p-4 bg-green-500/20 text-green-200 rounded-lg border border-green-500/30">
                  {success}
                </div>
              )}

              {/* Кнопки отправки */}
              <div className="flex justify-end space-x-4 pt-6 border-t border-yellow-600/20">
                <button
                  type="button"
                  onClick={() => router.push('/store/team')}
                  className="px-6 py-3 bg-zinc-900 hover:bg-zinc-800 border border-yellow-600/20 rounded-lg font-bold transition"
                >
                  Отмена
                </button>
                <button
                  type="submit"
                  disabled={isLoading}
                  className="px-6 py-3 bg-gradient-to-r from-yellow-600 to-yellow-500 hover:from-yellow-500 hover:to-yellow-400 text-black rounded-lg font-bold transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center"
                >
                  {isLoading ? (
                    <>
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-black mr-2"></div>
                      Создание...
                    </>
                  ) : (
                    'Создать команду'
                  )}
                </button>
              </div>
            </form>
          </div>

          {/* Подсказка */}
          <div className="bg-zinc-950 border border-yellow-600/20 rounded-2xl p-6">
            <h3 className="text-lg font-bold text-yellow-400 mb-3 flex items-center">
              <Globe className="mr-2" size={20} />
              Советы по созданию команды
            </h3>
            <ul className="text-gray-400 space-y-2">
              <li className="flex items-start">
                <span className="text-yellow-500 mr-2">•</span>
                Будьте конкретны в описании — это привлечет нужных участников
              </li>
              <li className="flex items-start">
                <span className="text-yellow-500 mr-2">•</span>
                Укажите актуальные контакты для связи
              </li>
              <li className="flex items-start">
                <span className="text-yellow-500 mr-2">•</span>
                После создания команды вы сможете добавлять участников и проекты
              </li>
              <li className="flex items-start">
                <span className="text-yellow-500 mr-2">•</span>
                Вы всегда сможете отредактировать информацию о команде позже
              </li>
            </ul>
          </div>
        </div>
      </main>
    </div>
  );
};

export default CreateTeamPage;