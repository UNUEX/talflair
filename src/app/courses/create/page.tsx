// D:\Diplom Project\my-project\src\app\courses\create\page.tsx
'use client';
import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { FaSave, FaPlay, FaList, FaCog, FaUsers, FaGraduationCap, FaCheck, FaVideo, FaImage } from 'react-icons/fa';
import LessonContentManager from '@/components/LessonContentManager';
import { LessonContent, ContentData } from '@/types/lesson.types';

interface Module {
  title: string;  
  order: number;
  lessons: Lesson[];
  duration: string;
}

interface Lesson {
  title: string;
  order: number;
  duration: number;
  contents: LessonContent[];
}

interface FormData {
  title: string;
  category: string;
  description: string;
  price: number;
  level: string;
  duration: string;
  image: string;
  instructor: string;
  instructorExperience: string;
  providerType: string;
  university: boolean;
  modules: Module[];
  technologies: string[];
  includedItems: string[];
  learningOutcomes: string[];
  targetAudience: string[];
  accessDuration: string;
  certificate: boolean;
  refundGuarantee: number;
  discountPrice?: number;
}

interface FieldConfig {
  label: string;
  name: string;
  type: string;
  required?: boolean;
  rows?: number;
  options?: string[];
  min?: number;
  max?: number;
  step?: number;
  placeholder?: string;
}

type ActiveSection = 'basic' | 'content' | 'modules' | 'outcomes' | 'audience' | 'settings';

export default function CreateCoursePage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [activeSection, setActiveSection] = useState<ActiveSection>('basic');
  const [formData, setFormData] = useState<FormData>({
    title: '',
    category: 'IT',
    description: '',
    price: 0,
    level: 'Начинающий',
    duration: '',
    image: '',
    instructor: '',
    instructorExperience: '',
    providerType: 'Компании',
    university: false,
    modules: [
      {
        title: '',
        order: 0,
        lessons: [
          {
            title: '',
            order: 0,
            duration: 30,
            contents: []
          }
        ],
        duration: ''
      }
    ],
    technologies: [''],
    includedItems: [''],
    learningOutcomes: [''],
    targetAudience: [''],
    accessDuration: '12 месяцев',
    certificate: true,
    refundGuarantee: 14
  });

  useEffect(() => {
  console.log('Form data updated:', formData);
}, [formData]);

// Добавьте обработчик для отслеживания случайных отправок
useEffect(() => {
  const handleBeforeUnload = (e: BeforeUnloadEvent) => {
    if (loading) {
      e.preventDefault();
      e.returnValue = 'Идет создание курса, вы уверены что хотите уйти?';
    }
  };

  window.addEventListener('beforeunload', handleBeforeUnload);
  return () => window.removeEventListener('beforeunload', handleBeforeUnload);
}, [loading]);


  const navigationItems = [
    { id: 'basic' as ActiveSection, label: 'Основная информация', icon: FaCog },
    { id: 'content' as ActiveSection, label: 'Содержание', icon: FaList },
    { id: 'modules' as ActiveSection, label: 'Модули и уроки', icon: FaVideo },
    { id: 'outcomes' as ActiveSection, label: 'Результаты', icon: FaGraduationCap },
    { id: 'audience' as ActiveSection, label: 'Аудитория', icon: FaUsers },
    { id: 'settings' as ActiveSection, label: 'Настройки', icon: FaCheck }
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    const checked = (e.target as HTMLInputElement).checked;
    
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : 
              type === 'number' ? parseFloat(value) || 0 : 
              value
    }));
    setError(null);
  };

  const handleArrayInputChange = (field: keyof FormData, index: number, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: (prev[field] as string[]).map((item, i) => i === index ? value : item)
    }));
  };

  const addArrayItem = (field: keyof FormData) => {
    setFormData(prev => ({
      ...prev,
      [field]: [...(prev[field] as string[]), '']
    }));
  };

  const removeArrayItem = (field: keyof FormData, index: number) => {
    setFormData(prev => ({
      ...prev,
      [field]: (prev[field] as string[]).filter((_, i) => i !== index)
    }));
  };

  const handleModuleChange = (index: number, field: string, value: string | number | string[]) => {
    setFormData(prev => ({
      ...prev,
      modules: prev.modules.map((module, i) => 
        i === index ? { ...module, [field]: value } : module
      )
    }));
  };


const addModule = () => {
  setFormData(prev => ({
    ...prev,
    modules: [...prev.modules, { 
      title: '', 
      order: prev.modules.length,
      lessons: [{
        title: '',
        order: 0,
        duration: 30,
        contents: [] // ВМЕСТО content и videoUrl
      }],
      duration: '' 
    }]
  }));
};

  const removeModule = (index: number) => {
    setFormData(prev => ({
      ...prev,
      modules: prev.modules.filter((_, i) => i !== index)
    }));
  };

const addLesson = (moduleIndex: number) => {
  setFormData(prev => ({
    ...prev,
    modules: prev.modules.map((module, i) => 
      i === moduleIndex ? { 
        ...module, 
        lessons: [...module.lessons, {
          title: '',
          order: module.lessons.length,
          duration: 30,
          contents: [] // ВМЕСТО content и videoUrl
        }] 
      } : module
    )
  }));
};

  const handleLessonChange = (moduleIndex: number, lessonIndex: number, field: string, value: string | number) => {
    setFormData(prev => ({
      ...prev,
      modules: prev.modules.map((module, i) => 
        i === moduleIndex ? {
          ...module,
          lessons: module.lessons.map((lesson, j) =>
            j === lessonIndex ? { ...lesson, [field]: value } : lesson
          )
        } : module
      )
    }));
  };

  const removeLesson = (moduleIndex: number, lessonIndex: number) => {
    setFormData(prev => ({
      ...prev,
      modules: prev.modules.map((module, i) => 
        i === moduleIndex ? { ...module, lessons: module.lessons.filter((_, j) => j !== lessonIndex) } : module
      )
    }));
  };

  const validateForm = () => {
    if (!formData.title.trim()) return 'Название курса обязательно';
    if (!formData.category) return 'Категория обязательна';
    if (!formData.description.trim()) return 'Описание курса обязательно';
    if (isNaN(formData.price) || formData.price < 0) return 'Цена должна быть неотрицательным числом';
    if (!formData.level) return 'Уровень обязателен';
    if (!formData.duration.trim()) return 'Продолжительность обязательна';
    if (!formData.image.trim()) return 'URL изображения обязателен';
    if (!formData.instructor.trim()) return 'Преподаватель обязателен';
    return null;
  };

const handleSubmit = async () => {
  // Явная проверка обязательных полей
  if (!formData.title.trim()) {
    setError('Название курса обязательно');
    return;
  }
  
  if (!formData.description.trim()) {
    setError('Описание курса обязательно');
    return;
  }

  setLoading(true);
  setError(null);

  try {
    console.log('=== ДАННЫЕ ДЛЯ ОТПРАВКИ ===');
    console.log('Все модули:', formData.modules);
    
    // Детальная проверка контентов
    formData.modules.forEach((module, moduleIndex) => {
      module.lessons.forEach((lesson, lessonIndex) => {
        console.log(`Модуль ${moduleIndex}, Урок ${lessonIndex}:`, {
          title: lesson.title,
          contentsCount: lesson.contents?.length || 0,
          contents: lesson.contents
        });
      });
    });
    
    // Проверяем данные перед отправкой
    const submitData = {
      ...formData,
      price: Number(formData.price),
      modules: formData.modules
        .filter(module => module.title.trim() && module.duration.trim())
        .map((module, index) => ({
          ...module,
          order: module.order !== undefined ? module.order : index,
          lessons: module.lessons
            .filter(lesson => lesson.title.trim())
            .map((lesson, lessonIndex) => ({
              ...lesson,
              order: lesson.order !== undefined ? lesson.order : lessonIndex,
              duration: lesson.duration || 30,
              contents: lesson.contents || []
            }))
        })),
      technologies: formData.technologies.filter(tech => tech.trim()),
      includedItems: formData.includedItems.filter(item => item.trim()),
      learningOutcomes: formData.learningOutcomes.filter(outcome => outcome.trim()),
      targetAudience: formData.targetAudience.filter(audience => audience.trim())
    };

     console.log('Данные для отправки на сервер:', JSON.stringify(submitData, null, 2));

    const response = await fetch('http://localhost:5000/api/courses', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      credentials: 'include',
      body: JSON.stringify(submitData)
    });

    console.log('Response status:', response.status);
    const text = await response.text();
    console.log('Raw response:', text);

    if (!response.ok) {
      let errorData;
      try {
        errorData = JSON.parse(text);
      } catch {
        throw new Error('Сервер вернул некорректный ответ');
      }
      setError(errorData.message || 'Ошибка при создании курса');
      setLoading(false);
      return;
    }

    const createdCourse = JSON.parse(text);
    router.push(`/course/platform/${createdCourse.slug}`);
  } catch (error) {
    console.error('Ошибка:', error);
    setError('Не удалось подключиться к серверу');
  } finally {
    setLoading(false);
  }
};

// В функции CreateCoursePage замените функцию uploadImage:

const uploadImage = async (file: File): Promise<string> => {
  try {
    const formData = new FormData();
    formData.append('image', file);
    
    const response = await fetch('http://localhost:5000/api/upload/image', { // ИСПРАВЛЕННЫЙ ЭНДПОИНТ
      method: 'POST',
      credentials: 'include',
      body: formData,
    });
    
    if (!response.ok) throw new Error('Ошибка загрузки изображения');
    
    const data = await response.json();
    return data.filePath || data.url; // Используем filePath или url
  } catch (error) {
    console.error('Ошибка загрузки изображения:', error);
    throw error;
  }
};

// Также обновите handleImageChange для лучшей обработки ошибок:
const handleImageChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
  if (e.target.files && e.target.files[0]) {
    const file = e.target.files[0];
    
    // Проверка типа файла
    if (!file.type.startsWith('image/')) {
      setError('Пожалуйста, выберите файл изображения');
      return;
    }

    // Проверка размера файла (5MB)
    if (file.size > 5 * 1024 * 1024) {
      setError('Размер файла не должен превышать 5MB');
      return;
    }
    
    try {
      setLoading(true);
      setError(null);
      const imageUrl = await uploadImage(file);
      setFormData(prev => ({
        ...prev,
        image: imageUrl
      }));
    } catch (error) {
      console.error('Upload error:', error);
      setError('Ошибка загрузки изображения. Проверьте консоль для деталей.');
    } finally {
      setLoading(false);
    }
  }
};

  const renderBasicInfo = () => (
    <div className="space-y-6">
      <h3 className="text-xl font-bold text-white mb-6">Основная информация</h3>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">Название курса *</label>
          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleInputChange}
            required
            className="w-full px-4 py-3 bg-black/50 border border-indigo-500/30 rounded-xl focus:ring-2 focus:ring-indigo-400 focus:border-transparent transition-all duration-300 text-gray-200"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">Преподаватель *</label>
          <input
            type="text"
            name="instructor"
            value={formData.instructor}
            onChange={handleInputChange}
            required
            className="w-full px-4 py-3 bg-black/50 border border-indigo-500/30 rounded-xl focus:ring-2 focus:ring-indigo-400 focus:border-transparent transition-all duration-300 text-gray-200"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">Категория *</label>
          <select
            name="category"
            value={formData.category}
            onChange={handleInputChange}
            required
            className="w-full px-4 py-3 bg-black/50 border border-indigo-500/30 rounded-xl focus:ring-2 focus:ring-indigo-400 focus:border-transparent transition-all duration-300 text-gray-200"
          >
            <option value="IT">IT</option>
            <option value="Маркетинг">Маркетинг</option>
            <option value="Дизайн">Дизайн</option>
            <option value="Data Science">Data Science</option>
            <option value="Soft Skills">Soft Skills</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">Уровень *</label>
          <select
            name="level"
            value={formData.level}
            onChange={handleInputChange}
            required
            className="w-full px-4 py-3 bg-black/50 border border-indigo-500/30 rounded-xl focus:ring-2 focus:ring-indigo-400 focus:border-transparent transition-all duration-300 text-gray-200"
          >
            <option value="Начинающий">Начинающий</option>
            <option value="Средний">Средний</option>
            <option value="Продвинутый">Продвинутый</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">Цена (₸) *</label>
          <input
            type="number"
            name="price"
            value={formData.price}
            onChange={handleInputChange}
            required
            min={0}
            className="w-full px-4 py-3 bg-black/50 border border-indigo-500/30 rounded-xl focus:ring-2 focus:ring-indigo-400 focus:border-transparent transition-all duration-300 text-gray-200"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">Цена со скидкой (₸)</label>
          <input
            type="number"
            name="discountPrice"
            value={formData.discountPrice || ''}
            onChange={handleInputChange}
            min={0}
            className="w-full px-4 py-3 bg-black/50 border border-indigo-500/30 rounded-xl focus:ring-2 focus:ring-indigo-400 focus:border-transparent transition-all duration-300 text-gray-200"
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-300 mb-2">Описание курса *</label>
        <textarea
          name="description"
          value={formData.description}
          onChange={handleInputChange}
          rows={4}
          required
          className="w-full px-4 py-3 bg-black/50 border border-indigo-500/30 rounded-xl focus:ring-2 focus:ring-indigo-400 focus:border-transparent transition-all duration-300 text-gray-200"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-300 mb-2">Изображение курса *</label>
        {formData.image && (
          <div className="mb-3">
            <img 
              src={formData.image.startsWith('/uploads/') 
                ? `http://localhost:5000${formData.image}`
                : formData.image
              } 
              alt="Preview" 
              className="w-32 h-32 object-cover rounded-lg border border-indigo-500/30"
            />
          </div>
        )}
        
        <div className="flex gap-2">
          <input
            type="file"
            accept="image/*"
            onChange={handleImageChange}
            className="flex-1 px-4 py-3 bg-black/50 border border-indigo-500/30 rounded-xl focus:ring-2 focus:ring-indigo-400 focus:border-transparent transition-all duration-300 text-gray-200"
          />
          <input
            type="text"
            name="image"
            value={formData.image}
            onChange={handleInputChange}
            placeholder="Или введите URL изображения"
            required
            className="flex-1 px-4 py-3 bg-black/50 border border-indigo-500/30 rounded-xl focus:ring-2 focus:ring-indigo-400 focus:border-transparent transition-all duration-300 text-gray-200"
          />
        </div>
      </div>
    </div>
  );

  const renderContent = () => (
    <div className="space-y-6">
      <h3 className="text-xl font-bold text-white mb-6">Содержание курса</h3>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">Продолжительность *</label>
          <input
            type="text"
            name="duration"
            value={formData.duration}
            onChange={handleInputChange}
            required
            placeholder="Например, 4 недели"
            className="w-full px-4 py-3 bg-black/50 border border-indigo-500/30 rounded-xl focus:ring-2 focus:ring-indigo-400 focus:border-transparent transition-all duration-300 text-gray-200"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">Тип провайдера</label>
          <select
            name="providerType"
            value={formData.providerType}
            onChange={handleInputChange}
            className="w-full px-4 py-3 bg-black/50 border border-indigo-500/30 rounded-xl focus:ring-2 focus:ring-indigo-400 focus:border-transparent transition-all duration-300 text-gray-200"
          >
            <option value="Компании">Компании</option>
            <option value="Университеты">Университеты</option>
            <option value="ИП">ИП</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">Опыт преподавателя</label>
          <textarea
            name="instructorExperience"
            value={formData.instructorExperience}
            onChange={handleInputChange}
            rows={3}
            className="w-full px-4 py-3 bg-black/50 border border-indigo-500/30 rounded-xl focus:ring-2 focus:ring-indigo-400 focus:border-transparent transition-all duration-300 text-gray-200"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">Доступ к курсу</label>
          <input
            type="text"
            name="accessDuration"
            value={formData.accessDuration}
            onChange={handleInputChange}
            placeholder="Например, 12 месяцев"
            className="w-full px-4 py-3 bg-black/50 border border-indigo-500/30 rounded-xl focus:ring-2 focus:ring-indigo-400 focus:border-transparent transition-all duration-300 text-gray-200"
          />
        </div>
      </div>
    </div>
  );

const renderModules = () => (
  <div className="space-y-6">
    <div className="flex justify-between items-center">
      <h3 className="text-xl font-bold text-white">Модули и уроки</h3>
      <button
        type="button"
        onClick={addModule}
        className="px-4 py-2 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition-all duration-300"
      >
        + Добавить модуль
      </button>
    </div>

    {formData.modules.map((module, moduleIndex) => (
      <motion.div
        key={moduleIndex}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="p-6 bg-black/30 backdrop-blur-md rounded-2xl border border-indigo-500/20"
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Название модуля</label>
            <input
              type="text"
              value={module.title}
              onChange={(e) => handleModuleChange(moduleIndex, 'title', e.target.value)}
              placeholder="Название модуля"
              className="w-full px-4 py-3 bg-black/50 border border-indigo-500/30 rounded-xl focus:ring-2 focus:ring-indigo-400 focus:border-transparent transition-all duration-300 text-gray-200"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Порядок модуля</label>
            <input
              type="number"
              value={module.order}
              onChange={(e) => handleModuleChange(moduleIndex, 'order', Number(e.target.value))}
              className="w-full px-4 py-3 bg-black/50 border border-indigo-500/30 rounded-xl focus:ring-2 focus:ring-indigo-400 focus:border-transparent transition-all duration-300 text-gray-200"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Продолжительность</label>
            <input
              type="text"
              value={module.duration}
              onChange={(e) => handleModuleChange(moduleIndex, 'duration', e.target.value)}
              placeholder="Например, 1 неделя"
              className="w-full px-4 py-3 bg-black/50 border border-indigo-500/30 rounded-xl focus:ring-2 focus:ring-indigo-400 focus:border-transparent transition-all duration-300 text-gray-200"
            />
          </div>
        </div>

        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-300 mb-2">Уроки модуля</label>
          {module.lessons.map((lesson, lessonIndex) => (
            <div key={lessonIndex} className="mb-4 p-4 bg-black/20 rounded-lg border border-indigo-500/20">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-3">
                <div>
                  <label className="block text-xs font-medium text-gray-300 mb-1">Название урока</label>
                  <input
                    type="text"
                    value={lesson.title}
                    onChange={(e) => handleLessonChange(moduleIndex, lessonIndex, 'title', e.target.value)}
                    placeholder="Название урока"
                    className="w-full px-3 py-2 bg-black/50 border border-indigo-500/30 rounded-lg focus:ring-2 focus:ring-indigo-400 focus:border-transparent transition-all duration-300 text-gray-200 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-300 mb-1">Порядок</label>
                  <input
                    type="number"
                    value={lesson.order}
                    onChange={(e) => handleLessonChange(moduleIndex, lessonIndex, 'order', Number(e.target.value))}
                    className="w-full px-3 py-2 bg-black/50 border border-indigo-500/30 rounded-lg focus:ring-2 focus:ring-indigo-400 focus:border-transparent transition-all duration-300 text-gray-200 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-300 mb-1">Длительность (мин)</label>
                  <input
                    type="number"
                    value={lesson.duration}
                    onChange={(e) => handleLessonChange(moduleIndex, lessonIndex, 'duration', Number(e.target.value))}
                    className="w-full px-3 py-2 bg-black/50 border border-indigo-500/30 rounded-lg focus:ring-2 focus:ring-indigo-400 focus:border-transparent transition-all duration-300 text-gray-200 text-sm"
                  />
                </div>
                <div className="flex items-end">
                  <button
                    type="button"
                    onClick={() => removeLesson(moduleIndex, lessonIndex)}
                    className="w-full px-3 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-all duration-300 text-sm"
                  >
                    Удалить урок
                  </button>
                </div>
              </div>
              
              {/* ЗАМЕНА: Вместо старых полей используем LessonContentManager */}
              <div className="mt-4">
                <label className="block text-xs font-medium text-gray-300 mb-2">Контент урока</label>
<LessonContentManager
  contents={lesson.contents || []}
  onChange={(contents) => {
    console.log('🔄 LessonContentManager onChange вызван:', {
      moduleIndex,
      lessonIndex, 
      contents
    });
    
    // НЕМЕДЛЕННОЕ обновление состояния
    const updatedModules = [...formData.modules];
    updatedModules[moduleIndex].lessons[lessonIndex].contents = contents;
    
    console.log('📝 Обновленные модули:', updatedModules);
    setFormData(prev => ({ ...prev, modules: updatedModules }));
  }}
                  moduleIndex={moduleIndex}
                  lessonIndex={lessonIndex}
                />
              </div>
            </div>
          ))}
          <button
            type="button"
            onClick={() => addLesson(moduleIndex)}
            className="mt-2 px-4 py-2 bg-green-600 text-white rounded-xl hover:bg-green-700 transition-all duration-300"
          >
            + Добавить урок
          </button>
        </div>

        <button
          type="button"
          onClick={() => removeModule(moduleIndex)}
          className="px-4 py-2 bg-red-600 text-white rounded-xl hover:bg-red-700 transition-all duration-300"
        >
          Удалить модуль
        </button>
      </motion.div>
    ))}
  </div>
);

  const renderOutcomes = () => (
    <div className="space-y-6">
      <h3 className="text-xl font-bold text-white mb-6">Результаты обучения</h3>
      
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-4">Технологии</label>
          {formData.technologies.map((tech, index) => (
            <div key={index} className="flex gap-2 mb-2">
              <input
                type="text"
                value={tech}
                onChange={(e) => handleArrayInputChange('technologies', index, e.target.value)}
                placeholder="Технология"
                className="flex-1 px-4 py-3 bg-black/50 border border-indigo-500/30 rounded-xl focus:ring-2 focus:ring-indigo-400 focus:border-transparent transition-all duration-300 text-gray-200"
              />
              <button
                type="button"
                onClick={() => removeArrayItem('technologies', index)}
                className="px-4 py-3 bg-red-600 text-white rounded-xl hover:bg-red-700 transition-all duration-300"
              >
                Удалить
              </button>
            </div>
          ))}
          <button
            type="button"
            onClick={() => addArrayItem('technologies')}
            className="mt-2 px-4 py-2 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition-all duration-300"
          >
            + Добавить технологию
          </button>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-300 mb-4">Что включено в курс</label>
          {formData.includedItems.map((item, index) => (
            <div key={index} className="flex gap-2 mb-2">
              <input
                type="text"
                value={item}
                onChange={(e) => handleArrayInputChange('includedItems', index, e.target.value)}
                placeholder="Элемент курса"
                className="flex-1 px-4 py-3 bg-black/50 border border-indigo-500/30 rounded-xl focus:ring-2 focus:ring-indigo-400 focus:border-transparent transition-all duration-300 text-gray-200"
              />
              <button
                type="button"
                onClick={() => removeArrayItem('includedItems', index)}
                className="px-4 py-3 bg-red-600 text-white rounded-xl hover:bg-red-700 transition-all duration-300"
              >
                Удалить
              </button>
            </div>
          ))}
          <button
            type="button"
            onClick={() => addArrayItem('includedItems')}
            className="mt-2 px-4 py-2 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition-all duration-300"
          >
            + Добавить элемент
          </button>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-300 mb-4">Чему научатся студенты</label>
          {formData.learningOutcomes.map((outcome, index) => (
            <div key={index} className="flex gap-2 mb-2">
              <input
                type="text"
                value={outcome}
                onChange={(e) => handleArrayInputChange('learningOutcomes', index, e.target.value)}
                placeholder="Результат обучения"
                className="flex-1 px-4 py-3 bg-black/50 border border-indigo-500/30 rounded-xl focus:ring-2 focus:ring-indigo-400 focus:border-transparent transition-all duration-300 text-gray-200"
              />
              <button
                type="button"
                onClick={() => removeArrayItem('learningOutcomes', index)}
                className="px-4 py-3 bg-red-600 text-white rounded-xl hover:bg-red-700 transition-all duration-300"
              >
                Удалить
              </button>
            </div>
          ))}
          <button
            type="button"
            onClick={() => addArrayItem('learningOutcomes')}
            className="mt-2 px-4 py-2 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition-all duration-300"
          >
            + Добавить результат
          </button>
        </div>
      </div>
    </div>
  );

  const renderAudience = () => (
    <div className="space-y-6">
      <h3 className="text-xl font-bold text-white mb-6">Целевая аудитория</h3>
      
      <div>
        <label className="block text-sm font-medium text-gray-300 mb-4">Для кого этот курс</label>
        {formData.targetAudience.map((audience, index) => (
          <div key={index} className="flex gap-2 mb-2">
            <input
              type="text"
              value={audience}
              onChange={(e) => handleArrayInputChange('targetAudience', index, e.target.value)}
              placeholder="Целевая аудитория"
              className="flex-1 px-4 py-3 bg-black/50 border border-indigo-500/30 rounded-xl focus:ring-2 focus:ring-indigo-400 focus:border-transparent transition-all duration-300 text-gray-200"
            />
            <button
              type="button"
              onClick={() => removeArrayItem('targetAudience', index)}
              className="px-4 py-3 bg-red-600 text-white rounded-xl hover:bg-red-700 transition-all duration-300"
            >
              Удалить
            </button>
          </div>
        ))}
        <button
          type="button"
          onClick={() => addArrayItem('targetAudience')}
          className="mt-2 px-4 py-2 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition-all duration-300"
        >
          + Добавить аудиторию
        </button>
      </div>
    </div>
  );

  const renderSettings = () => (
    <div className="space-y-6">
      <h3 className="text-xl font-bold text-white mb-6">Настройки курса</h3>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="flex items-center">
          <input
            type="checkbox"
            name="certificate"
            checked={formData.certificate}
            onChange={handleInputChange}
            className="h-5 w-5 text-indigo-400 focus:ring-indigo-500 border-gray-700 rounded bg-black/50"
          />
          <label className="ml-3 text-sm font-medium text-gray-300">Сертификат по окончании</label>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">Гарантия возврата (дни)</label>
          <input
            type="number"
            name="refundGuarantee"
            value={formData.refundGuarantee}
            onChange={handleInputChange}
            min={0}
            className="w-full px-4 py-3 bg-black/50 border border-indigo-500/30 rounded-xl focus:ring-2 focus:ring-indigo-400 focus:border-transparent transition-all duration-300 text-gray-200"
          />
        </div>
      </div>
    </div>
  );

  const renderSection = () => {
    switch (activeSection) {
      case 'basic': return renderBasicInfo();
      case 'content': return renderContent();
      case 'modules': return renderModules();
      case 'outcomes': return renderOutcomes();
      case 'audience': return renderAudience();
      case 'settings': return renderSettings();
      default: return renderBasicInfo();
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-950 via-indigo-950 to-black py-8 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-900/20 via-transparent to-transparent"></div>
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-white mb-4">Создание нового курса</h1>
          <p className="text-gray-400 text-lg">Заполните информацию о вашем курсе шаг за шагом</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Левая панель навигации */}
          <div className="lg:col-span-1">
            <div className="bg-black/30 backdrop-blur-md rounded-2xl border border-indigo-500/20 p-6 sticky top-8">
              <nav className="space-y-2">
                {navigationItems.map((item) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.id}
                      onClick={() => setActiveSection(item.id)}
                      className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-300 text-left ${
                        activeSection === item.id
                          ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/25'
                          : 'text-gray-400 hover:text-white hover:bg-white/10'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                      <span className="font-medium">{item.label}</span>
                    </button>
                  );
                })}
              </nav>

<div className="mt-8 pt-6 border-t border-gray-700">
  <div className="flex gap-3">
    <button
      type="button" // Важно: type="button" а не "submit"
      onClick={handleSubmit}
      disabled={loading}
      className="flex-1 bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-6 py-3 rounded-xl font-semibold hover:from-indigo-700 hover:to-purple-700 transition-all duration-300 disabled:opacity-50 flex items-center justify-center gap-2"
    >
      {loading ? (
        <>
          <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
          Создание...
        </>
      ) : (
        <>
          <FaSave className="w-4 h-4" />
          Создать курс
        </>
      )}
    </button>
  </div>
</div>
            </div>
          </div>

          {/* Основное содержимое */}
{/* Основное содержимое */}
<div className="lg:col-span-3">
  {/* УБЕРИТЕ form ID и переместите кнопку отправки наружу */}
  <div className="bg-black/30 backdrop-blur-md rounded-2xl border border-indigo-500/20 p-8">
    <AnimatePresence mode="wait">
      <motion.div
        key={activeSection}
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -20 }}
        transition={{ duration: 0.3 }}
      >
        {renderSection()}
      </motion.div>
    </AnimatePresence>

    {error && (
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="mt-6 p-4 bg-red-500/20 border border-red-500/50 rounded-xl text-red-200"
      >
        {error}
      </motion.div>
    )}
  </div>
</div>
        </div>
      </div>
    </div>
  );
}