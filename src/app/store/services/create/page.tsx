//store/services/create/page.tsx
"use client";
import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowLeft, Plus, X } from 'lucide-react';
import Sidebar from "@/components/sidebar";

interface SkillTag {
  id: number;
  text: string;
}

const CreateProjectPage = () => {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  
  // Состояние формы
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    type: 'project',
    teamSize: { needed: 1 },
    timeline: '',
    compensation: '',
    skills: [] as string[],
    location: 'remote',
    urgency: 'medium'
  });
  
  const [skillsInput, setSkillsInput] = useState('');
  const [skillsTags, setSkillsTags] = useState<SkillTag[]>([]);
  
  // Проверка авторизации при загрузке
  useEffect(() => {
    checkAuth();
  }, []);
  
  const checkAuth = async () => {
    try {
      const res = await fetch('http://localhost:5000/api/auth/check', {
        credentials: 'include'
      });
      
      if (!res.ok) {
        // Не авторизован - редирект на страницу авторизации
        router.push(`/auth?returnUrl=${encodeURIComponent('/store/services/create')}`);
      }
    } catch (err) {
      console.error('Ошибка проверки авторизации:', err);
      router.push(`/auth?returnUrl=${encodeURIComponent('/store/services/create')}`);
    }
  };
  
  // Обработчик добавления навыка
  const handleAddSkill = () => {
    const skill = skillsInput.trim();
    if (skill && !skillsTags.find(tag => tag.text.toLowerCase() === skill.toLowerCase())) {
      const newTag = { id: Date.now(), text: skill };
      setSkillsTags([...skillsTags, newTag]);
      setFormData({
        ...formData,
        skills: [...formData.skills, skill]
      });
      setSkillsInput('');
    }
  };
  
  // Удаление навыка
  const handleRemoveSkill = (id: number) => {
    const tagToRemove = skillsTags.find(tag => tag.id === id);
    if (tagToRemove) {
      const newTags = skillsTags.filter(tag => tag.id !== id);
      setSkillsTags(newTags);
      setFormData({
        ...formData,
        skills: newTags.map(tag => tag.text)
      });
    }
  };
  
  // Обработчик нажатия Enter для добавления навыка
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleAddSkill();
    }
  };
  
  // Обработчик отправки формы
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);
    
    // Валидация
    if (!formData.title.trim()) {
      setError('Введите название проекта');
      setIsLoading(false);
      return;
    }
    
    if (!formData.description.trim()) {
      setError('Введите описание проекта');
      setIsLoading(false);
      return;
    }
    
    if (!formData.timeline.trim()) {
      setError('Укажите сроки проекта');
      setIsLoading(false);
      return;
    }
    
    if (!formData.compensation.trim()) {
      setError('Укажите условия компенсации');
      setIsLoading(false);
      return;
    }
    
    try {
      const response = await fetch('http://localhost:5000/api/projects', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        credentials: 'include',
        body: JSON.stringify({
          ...formData,
          skills: formData.skills,
          teamSize: {
            needed: parseInt(formData.teamSize.needed.toString()) || 1
          }
        })
      });
      
      const data = await response.json();
      
      if (!response.ok) {
        throw new Error(data.message || 'Ошибка при создании проекта');
      }
      
      // Успешно создано - редирект на страницу услуг
      router.push('/store/services');
      
    } catch (err: any) {
      console.error('Ошибка создания проекта:', err);
      setError(err.message || 'Произошла ошибка при создании проекта');
    } finally {
      setIsLoading(false);
    }
  };
  
  return (
    <div className="min-h-screen bg-black text-white">
      <Sidebar />
      
      <header className="bg-zinc-950 border-b border-yellow-600/20 sticky top-0 z-40">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <button 
                onClick={() => router.push('/store/services')}
                className="p-2 hover:bg-zinc-900 rounded-lg transition"
              >
                <ArrowLeft size={20} />
              </button>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-yellow-400 via-yellow-500 to-yellow-600 bg-clip-text text-transparent">
                  Создание проекта
                </h1>
                <p className="text-sm text-gray-400">Заполните информацию о вашем проекте</p>
              </div>
            </div>
          </div>
        </div>
      </header>
      
      <div className="container mx-auto px-6 py-8 max-w-3xl">
        <form onSubmit={handleSubmit} className="space-y-6">
          {error && (
            <div className="bg-red-500/20 text-red-300 p-4 rounded-lg border border-red-500/30">
              {error}
            </div>
          )}
          
          {/* Основная информация */}
          <div className="bg-zinc-950 border border-yellow-600/20 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4 text-yellow-400">Основная информация</h2>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">
                  Название проекта *
                </label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => setFormData({...formData, title: e.target.value})}
                  className="w-full bg-zinc-900 border border-yellow-600/30 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-yellow-500"
                  placeholder="Например: Разработка MVP для EdTech платформы"
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-2">
                  Тип проекта *
                </label>
                <select
                  value={formData.type}
                  onChange={(e) => setFormData({...formData, type: e.target.value})}
                  className="w-full bg-zinc-900 border border-yellow-600/30 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-yellow-500"
                >
                  <option value="project">Проект</option>
                  <option value="startup">Стартап</option>
                  <option value="event">Мероприятие</option>
                  <option value="research">Исследование</option>
                  <option value="freelance">Фриланс</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-2">
                  Описание проекта *
                </label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({...formData, description: e.target.value})}
                  className="w-full bg-zinc-900 border border-yellow-600/30 rounded-lg px-4 py-3 h-32 focus:outline-none focus:ring-2 focus:ring-yellow-500"
                  placeholder="Опишите ваш проект подробно: цели, задачи, особенности..."
                  required
                />
              </div>
            </div>
          </div>
          
          {/* Команда и сроки */}
          <div className="bg-zinc-950 border border-yellow-600/20 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4 text-yellow-400">Команда и сроки</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-2">
                  Требуется участников *
                </label>
                <input
                  type="number"
                  min="1"
                  value={formData.teamSize.needed}
                  onChange={(e) => setFormData({
                    ...formData, 
                    teamSize: { needed: parseInt(e.target.value) || 1 }
                  })}
                  className="w-full bg-zinc-900 border border-yellow-600/30 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-yellow-500"
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-2">
                  Сроки проекта *
                </label>
                <input
                  type="text"
                  value={formData.timeline}
                  onChange={(e) => setFormData({...formData, timeline: e.target.value})}
                  className="w-full bg-zinc-900 border border-yellow-600/30 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-yellow-500"
                  placeholder="Например: 3-4 месяца"
                  required
                />
              </div>
            </div>
          </div>
          
          {/* Навыки и компенсация */}
          <div className="bg-zinc-950 border border-yellow-600/20 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4 text-yellow-400">Навыки и компенсация</h2>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">
                  Необходимые навыки
                </label>
                <div className="flex gap-2 mb-2">
                  <input
                    type="text"
                    value={skillsInput}
                    onChange={(e) => setSkillsInput(e.target.value)}
                    onKeyDown={handleKeyDown}
                    className="flex-1 bg-zinc-900 border border-yellow-600/30 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-yellow-500"
                    placeholder="Введите навык и нажмите Enter"
                  />
                  <button
                    type="button"
                    onClick={handleAddSkill}
                    className="px-4 py-3 bg-yellow-600 hover:bg-yellow-500 text-black rounded-lg font-medium transition"
                  >
                    <Plus size={20} />
                  </button>
                </div>
                
                {skillsTags.length > 0 && (
                  <div className="flex flex-wrap gap-2 mt-2">
                    {skillsTags.map((tag) => (
                      <div
                        key={tag.id}
                        className="flex items-center gap-2 px-3 py-1 bg-zinc-900 border border-yellow-600/20 rounded-full"
                      >
                        <span>{tag.text}</span>
                        <button
                          type="button"
                          onClick={() => handleRemoveSkill(tag.id)}
                          className="text-gray-400 hover:text-white"
                        >
                          <X size={14} />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-2">
                  Компенсация *
                </label>
                <input
                  type="text"
                  value={formData.compensation}
                  onChange={(e) => setFormData({...formData, compensation: e.target.value})}
                  className="w-full bg-zinc-900 border border-yellow-600/30 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-yellow-500"
                  placeholder="Например: Оплата + equity 5-10% или 800 000 ₸/месяц"
                  required
                />
              </div>
            </div>
          </div>
          
          {/* Дополнительные настройки */}
          <div className="bg-zinc-950 border border-yellow-600/20 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4 text-yellow-400">Дополнительные настройки</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-2">
                  Формат работы
                </label>
                <select
                  value={formData.location}
                  onChange={(e) => setFormData({...formData, location: e.target.value})}
                  className="w-full bg-zinc-900 border border-yellow-600/30 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-yellow-500"
                >
                  <option value="remote">Удалённо</option>
                  <option value="hybrid">Гибрид</option>
                  <option value="onsite">В офисе</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-2">
                  Уровень срочности
                </label>
                <select
                  value={formData.urgency}
                  onChange={(e) => setFormData({...formData, urgency: e.target.value})}
                  className="w-full bg-zinc-900 border border-yellow-600/30 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-yellow-500"
                >
                  <option value="low">Низкая</option>
                  <option value="medium">Средняя</option>
                  <option value="high">Высокая</option>
                </select>
              </div>
            </div>
          </div>
          
          {/* Кнопки действий */}
          <div className="flex justify-end gap-4">
            <button
              type="button"
              onClick={() => router.push('/store/services')}
              className="px-6 py-3 bg-zinc-900 hover:bg-zinc-800 border border-yellow-600/20 rounded-lg transition"
            >
              Отмена
            </button>
            <button
              type="submit"
              disabled={isLoading}
              className="px-8 py-3 bg-gradient-to-r from-yellow-600 to-yellow-500 hover:from-yellow-500 hover:to-yellow-400 text-black rounded-lg font-bold transition disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? 'Создание...' : 'Опубликовать проект'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateProjectPage;