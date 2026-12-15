//business/startups/create/page.tsx
"use client";

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { 
  FaArrowLeft, FaSave, FaPlus, FaTrash, 
  FaLinkedin, FaVideo, FaLink, FaUpload
} from 'react-icons/fa';

interface TeamMember {
  name: string;
  role: string;
  linkedin?: string;
}

interface Metrics {
  growth: number;
  teamSize: number;
  mrr?: number;
  users?: number;
  revenue?: number;
  cac?: number;
  ltv?: number;
}

export default function CreateStartupPage() {
  const router = useRouter();
  
  // Основные поля
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [stage, setStage] = useState<'idea' | 'prototype' | 'launch' | 'scale'>('idea');
  const [industry, setIndustry] = useState<string[]>([]);
  const [funding, setFunding] = useState('');
  const [location, setLocation] = useState('');
  const [status, setStatus] = useState<'active' | 'fundraising' | 'acquired' | 'closed'>('active');
  const [website, setWebsite] = useState('');
  const [founded, setFounded] = useState('');
  const [fundingRound, setFundingRound] = useState('Pre-Seed');
  
  // Команда
  const [team, setTeam] = useState<TeamMember[]>([{ name: '', role: '' }]);
  
  // Метрики
  const [metrics, setMetrics] = useState<Metrics>({
    growth: 0,
    teamSize: 1
  });
  
  // Дополнительно
  const [investors, setInvestors] = useState<string[]>(['']);
  const [accelerators, setAccelerators] = useState<string[]>(['']);
  const [traction, setTraction] = useState<string[]>(['']);
  const [matchingInvestors, setMatchingInvestors] = useState<string[]>(['']);
  const [tags, setTags] = useState<string[]>(['']);
  const [pitchVideo, setPitchVideo] = useState('');
  
  // Логотип
  const [logo, setLogo] = useState<File | null>(null);
  const [logoPreview, setLogoPreview] = useState('');
  
  // Отрасли для выбора
  const availableIndustries = [
    'AI', 'FinTech', 'HealthTech', 'CleanTech', 'SaaS', 
    'Blockchain', 'E-commerce', 'EdTech', 'FoodTech', 'PropTech',
    'Biotech', 'IoT', 'AR/VR', 'Cybersecurity', 'Marketplace'
  ];

  // Обработка загрузки логотипа
  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setLogo(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setLogoPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  // Добавление/удаление элементов массива
  const addArrayItem = (array: string[], setArray: React.Dispatch<React.SetStateAction<string[]>>) => {
    setArray([...array, '']);
  };

  const updateArrayItem = (array: string[], setArray: React.Dispatch<React.SetStateAction<string[]>>, index: number, value: string) => {
    const newArray = [...array];
    newArray[index] = value;
    setArray(newArray);
  };

  const removeArrayItem = (array: string[], setArray: React.Dispatch<React.SetStateAction<string[]>>, index: number) => {
    setArray(array.filter((_, i) => i !== index));
  };

  // Работа с командой
  const addTeamMember = () => {
    setTeam([...team, { name: '', role: '' }]);
  };

  const updateTeamMember = (index: number, field: keyof TeamMember, value: string) => {
    const newTeam = [...team];
    newTeam[index] = { ...newTeam[index], [field]: value };
    setTeam(newTeam);
  };

  const removeTeamMember = (index: number) => {
    if (team.length > 1) {
      setTeam(team.filter((_, i) => i !== index));
    }
  };

  // Выбор отрасли
  const toggleIndustry = (ind: string) => {
    if (industry.includes(ind)) {
      setIndustry(industry.filter(i => i !== ind));
    } else {
      setIndustry([...industry, ind]);
    }
  };

  // Отправка формы
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Валидация
    if (!name.trim() || !description.trim() || !location.trim()) {
      alert('Пожалуйста, заполните обязательные поля: название, описание и локация');
      return;
    }

    if (industry.length === 0) {
      alert('Выберите хотя бы одну отрасль');
      return;
    }

    // Подготовка данных
    const formData = new FormData();
    formData.append('name', name);
    formData.append('description', description);
    formData.append('stage', stage);
    formData.append('industry', JSON.stringify(industry));
    formData.append('funding', funding || '0');
    formData.append('location', location);
    formData.append('status', status);
    formData.append('fundingRound', fundingRound);
    
    if (website) formData.append('website', website);
    if (founded) formData.append('founded', founded);
    if (pitchVideo) formData.append('pitchVideo', pitchVideo);
    
    // Добавляем массивы
    formData.append('team', JSON.stringify(team.filter(m => m.name.trim() && m.role.trim())));
    formData.append('metrics', JSON.stringify(metrics));
    formData.append('investors', JSON.stringify(investors.filter(i => i.trim())));
    formData.append('accelerators', JSON.stringify(accelerators.filter(a => a.trim())));
    formData.append('traction', JSON.stringify(traction.filter(t => t.trim())));
    formData.append('matchingInvestors', JSON.stringify(matchingInvestors.filter(m => m.trim())));
    formData.append('tags', JSON.stringify(tags.filter(t => t.trim())));
    
    // Добавляем логотип
    if (logo) {
      formData.append('logo', logo);
    }

     try {
    // Изменяем URL
    const response = await fetch('http://localhost:5000/api/startups', {
      method: 'POST',
      body: formData
    });

    if (response.ok) {
      const data = await response.json();
      alert('Стартап успешно создан!');
      router.push(`/business/startups/${data._id}`);
    } else {
      const error = await response.json();
      alert(`Ошибка: ${error.message}`);
    }
  } catch (error) {
    console.error('Error creating startup:', error);
    alert('Произошла ошибка при создании стартапа');
  }
};

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 to-black py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Заголовок */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <button
              onClick={() => router.push('/business/startups')}
              className="flex items-center text-gray-400 hover:text-white mb-4"
            >
              <FaArrowLeft className="mr-2" />
              Назад к каталогу
            </button>
            <h1 className="text-4xl font-bold text-white">Создать новый стартап</h1>
            <p className="text-gray-400 mt-2">Заполните информацию о вашем проекте</p>
          </div>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Левая колонка - основная информация */}
            <div className="lg:col-span-2 space-y-6">
              {/* Блок 1: Основная информация */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-gray-900/50 backdrop-blur-xl rounded-2xl p-6 border border-gray-700/50"
              >
                <h2 className="text-2xl font-bold text-white mb-6">Основная информация</h2>
                
                <div className="space-y-4">
                  <div>
                    <label className="block text-white mb-2">Название стартапа *</label>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full px-4 py-3 bg-gray-800/30 border border-gray-700/50 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500"
                      placeholder="Например: NeuroTech AI"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-white mb-2">Описание *</label>
                    <textarea
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      className="w-full px-4 py-3 bg-gray-800/30 border border-gray-700/50 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500"
                      placeholder="Кратко опишите ваш проект, проблему и решение..."
                      rows={4}
                      required
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-white mb-2">Локация *</label>
                      <input
                        type="text"
                        value={location}
                        onChange={(e) => setLocation(e.target.value)}
                        className="w-full px-4 py-3 bg-gray-800/30 border border-gray-700/50 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500"
                        placeholder="Например: Силиконовая Долина"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-white mb-2">Год основания</label>
                      <input
                        type="text"
                        value={founded}
                        onChange={(e) => setFounded(e.target.value)}
                        className="w-full px-4 py-3 bg-gray-800/30 border border-gray-700/50 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500"
                        placeholder="Например: 2022"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-white mb-2">Стадия</label>
                      <select
                        value={stage}
                        onChange={(e) => setStage(e.target.value as typeof stage)}
                        className="w-full px-4 py-3 bg-gray-800/30 border border-gray-700/50 rounded-xl text-white focus:outline-none focus:border-cyan-500"
                      >
                        <option value="idea">Идея</option>
                        <option value="prototype">Прототип</option>
                        <option value="launch">Запуск</option>
                        <option value="scale">Масштабирование</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-white mb-2">Статус</label>
                      <select
                        value={status}
                        onChange={(e) => setStatus(e.target.value as typeof status)}
                        className="w-full px-4 py-3 bg-gray-800/30 border border-gray-700/50 rounded-xl text-white focus:outline-none focus:border-cyan-500"
                      >
                        <option value="active">Активный</option>
                        <option value="fundraising">Ищет инвестиции</option>
                        <option value="acquired">Приобретен</option>
                        <option value="closed">Закрыт</option>
                      </select>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Блок 2: Команда */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="bg-gray-900/50 backdrop-blur-xl rounded-2xl p-6 border border-gray-700/50"
              >
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-2xl font-bold text-white">Команда</h2>
                  <button
                    type="button"
                    onClick={addTeamMember}
                    className="flex items-center px-4 py-2 bg-gray-800/30 border border-gray-700/50 rounded-xl text-white hover:bg-gray-700/30"
                  >
                    <FaPlus className="mr-2" />
                    Добавить участника
                  </button>
                </div>

                <div className="space-y-4">
                  {team.map((member, index) => (
                    <div key={index} className="bg-gray-800/30 rounded-xl p-4">
                      <div className="flex justify-between items-center mb-3">
                        <h3 className="font-semibold text-white">Участник {index + 1}</h3>
                        {team.length > 1 && (
                          <button
                            type="button"
                            onClick={() => removeTeamMember(index)}
                            className="text-red-400 hover:text-red-300"
                          >
                            <FaTrash />
                          </button>
                        )}
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-gray-400 text-sm mb-1">Имя *</label>
                          <input
                            type="text"
                            value={member.name}
                            onChange={(e) => updateTeamMember(index, 'name', e.target.value)}
                            className="w-full px-3 py-2 bg-gray-900/50 border border-gray-700/50 rounded-lg text-white focus:outline-none focus:border-cyan-500"
                            placeholder="Имя Фамилия"
                          />
                        </div>
                        <div>
                          <label className="block text-gray-400 text-sm mb-1">Роль *</label>
                          <input
                            type="text"
                            value={member.role}
                            onChange={(e) => updateTeamMember(index, 'role', e.target.value)}
                            className="w-full px-3 py-2 bg-gray-900/50 border border-gray-700/50 rounded-lg text-white focus:outline-none focus:border-cyan-500"
                            placeholder="Например: CEO, CTO"
                          />
                        </div>
                      </div>
                      <div className="mt-3">
                        <label className="block text-gray-400 text-sm mb-1">LinkedIn (опционально)</label>
                        <div className="flex items-center">
                          <FaLinkedin className="text-gray-500 mr-2" />
                          <input
                            type="url"
                            value={member.linkedin || ''}
                            onChange={(e) => updateTeamMember(index, 'linkedin', e.target.value)}
                            className="flex-1 px-3 py-2 bg-gray-900/50 border border-gray-700/50 rounded-lg text-white focus:outline-none focus:border-cyan-500"
                            placeholder="https://linkedin.com/in/username"
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* Блок 3: Финансы и метрики */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="bg-gray-900/50 backdrop-blur-xl rounded-2xl p-6 border border-gray-700/50"
              >
                <h2 className="text-2xl font-bold text-white mb-6">Финансы и метрики</h2>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-white mb-2">Привлеченное финансирование ($)</label>
                    <input
                      type="number"
                      value={funding}
                      onChange={(e) => setFunding(e.target.value)}
                      className="w-full px-4 py-3 bg-gray-800/30 border border-gray-700/50 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500"
                      placeholder="Например: 500000"
                      min="0"
                    />
                  </div>

                  <div>
                    <label className="block text-white mb-2">Раунд финансирования</label>
                    <select
                      value={fundingRound}
                      onChange={(e) => setFundingRound(e.target.value)}
                      className="w-full px-4 py-3 bg-gray-800/30 border border-gray-700/50 rounded-xl text-white focus:outline-none focus:border-cyan-500"
                    >
                      <option value="Pre-Seed">Pre-Seed</option>
                      <option value="Seed">Seed</option>
                      <option value="Series A">Series A</option>
                      <option value="Series B">Series B</option>
                      <option value="Series C">Series C</option>
                      <option value="Series D+">Series D+</option>
                    </select>
                  </div>
                </div>

                <div className="mt-6">
                  <h3 className="text-lg font-semibold text-white mb-4">Ключевые метрики</h3>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-gray-400 text-sm mb-1">Рост (% в месяц)</label>
                      <input
                        type="number"
                        value={metrics.growth}
                        onChange={(e) => setMetrics({...metrics, growth: parseInt(e.target.value) || 0})}
                        className="w-full px-3 py-2 bg-gray-900/50 border border-gray-700/50 rounded-lg text-white focus:outline-none focus:border-cyan-500"
                        min="0"
                        max="1000"
                      />
                    </div>
                    <div>
                      <label className="block text-gray-400 text-sm mb-1">Размер команды</label>
                      <input
                        type="number"
                        value={metrics.teamSize}
                        onChange={(e) => setMetrics({...metrics, teamSize: parseInt(e.target.value) || 1})}
                        className="w-full px-3 py-2 bg-gray-900/50 border border-gray-700/50 rounded-lg text-white focus:outline-none focus:border-cyan-500"
                        min="1"
                      />
                    </div>
                    <div>
                      <label className="block text-gray-400 text-sm mb-1">MRR ($)</label>
                      <input
                        type="number"
                        value={metrics.mrr || ''}
                        onChange={(e) => setMetrics({...metrics, mrr: parseInt(e.target.value) || undefined})}
                        className="w-full px-3 py-2 bg-gray-900/50 border border-gray-700/50 rounded-lg text-white focus:outline-none focus:border-cyan-500"
                        min="0"
                      />
                    </div>
                    <div>
                      <label className="block text-gray-400 text-sm mb-1">Пользователи</label>
                      <input
                        type="number"
                        value={metrics.users || ''}
                        onChange={(e) => setMetrics({...metrics, users: parseInt(e.target.value) || undefined})}
                        className="w-full px-3 py-2 bg-gray-900/50 border border-gray-700/50 rounded-lg text-white focus:outline-none focus:border-cyan-500"
                        min="0"
                      />
                    </div>
                    <div>
                      <label className="block text-gray-400 text-sm mb-1">Выручка ($)</label>
                      <input
                        type="number"
                        value={metrics.revenue || ''}
                        onChange={(e) => setMetrics({...metrics, revenue: parseInt(e.target.value) || undefined})}
                        className="w-full px-3 py-2 bg-gray-900/50 border border-gray-700/50 rounded-lg text-white focus:outline-none focus:border-cyan-500"
                        min="0"
                      />
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Правая колонка - дополнительные поля */}
            <div className="space-y-6">
              {/* Блок 4: Логотип */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="bg-gray-900/50 backdrop-blur-xl rounded-2xl p-6 border border-gray-700/50"
              >
                <h2 className="text-2xl font-bold text-white mb-6">Логотип</h2>
                
                <div className="text-center">
                  {logoPreview ? (
                    <div className="mb-4">
                      <img
                        src={logoPreview}
                        alt="Логотип"
                        className="w-48 h-48 rounded-2xl object-cover mx-auto"
                      />
                    </div>
                  ) : (
                    <div className="w-48 h-48 bg-gray-800/30 rounded-2xl flex items-center justify-center mx-auto mb-4">
                      <FaUpload className="text-4xl text-gray-500" />
                    </div>
                  )}
                  
                  <label className="block">
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleLogoUpload}
                      className="hidden"
                    />
                    <div className="px-6 py-3 bg-gray-800/30 border border-gray-700/50 rounded-xl text-white hover:bg-gray-700/30 cursor-pointer">
                      {logoPreview ? 'Изменить логотип' : 'Загрузить логотип'}
                    </div>
                  </label>
                  
                  <p className="text-gray-400 text-sm mt-2">
                    Рекомендуемый размер: 512×512 px
                  </p>
                </div>
              </motion.div>

              {/* Блок 5: Отрасли */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 }}
                className="bg-gray-900/50 backdrop-blur-xl rounded-2xl p-6 border border-gray-700/50"
              >
                <h2 className="text-2xl font-bold text-white mb-4">Отрасли *</h2>
                <p className="text-gray-400 text-sm mb-4">Выберите отрасли, к которым относится ваш проект</p>
                
                <div className="flex flex-wrap gap-2">
                  {availableIndustries.map((ind) => (
                    <button
                      type="button"
                      key={ind}
                      onClick={() => toggleIndustry(ind)}
                      className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                        industry.includes(ind)
                          ? 'bg-fuchsia-500 text-white'
                          : 'bg-gray-800/50 text-gray-400 hover:bg-gray-700/50'
                      }`}
                    >
                      {ind}
                    </button>
                  ))}
                </div>
                
                {industry.length > 0 && (
                  <div className="mt-4">
                    <p className="text-gray-400 text-sm mb-2">Выбрано:</p>
                    <div className="flex flex-wrap gap-2">
                      {industry.map((ind) => (
                        <span
                          key={ind}
                          className="px-3 py-1 bg-fuchsia-500/20 text-fuchsia-400 rounded-full text-sm"
                        >
                          {ind}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </motion.div>

              {/* Блок 6: Ссылки */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
                className="bg-gray-900/50 backdrop-blur-xl rounded-2xl p-6 border border-gray-700/50"
              >
                <h2 className="text-2xl font-bold text-white mb-4">Ссылки</h2>
                
                <div className="space-y-4">
                  <div>
                    <label className="block text-white mb-2">Вебсайт</label>
                    <div className="flex items-center">
                      <FaLink className="text-gray-500 mr-2" />
                      <input
                        type="url"
                        value={website}
                        onChange={(e) => setWebsite(e.target.value)}
                        className="flex-1 px-3 py-2 bg-gray-900/50 border border-gray-700/50 rounded-lg text-white focus:outline-none focus:border-cyan-500"
                        placeholder="https://yourstartup.com"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-white mb-2">Pitch Video</label>
                    <div className="flex items-center">
                      <FaVideo className="text-gray-500 mr-2" />
                      <input
                        type="url"
                        value={pitchVideo}
                        onChange={(e) => setPitchVideo(e.target.value)}
                        className="flex-1 px-3 py-2 bg-gray-900/50 border border-gray-700/50 rounded-lg text-white focus:outline-none focus:border-cyan-500"
                        placeholder="https://youtube.com/your-pitch"
                      />
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Кнопка сохранения */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 }}
                className="sticky top-6"
              >
                <button
                  type="submit"
                  className="w-full flex items-center justify-center px-6 py-4 bg-gradient-to-r from-fuchsia-500 to-cyan-500 text-white rounded-xl font-bold text-lg hover:opacity-90 transition-opacity"
                >
                  <FaSave className="mr-3" />
                  Создать стартап
                </button>
                
                <p className="text-gray-400 text-sm mt-3 text-center">
                  Поля отмеченные * обязательны для заполнения
                </p>
              </motion.div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}