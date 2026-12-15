//courses/edit/[id]
'use client';
import React, { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { FiArrowLeft, FiPlus, FiTrash2, FiSave, FiVideo, FiFileText } from 'react-icons/fi';
import { motion } from 'framer-motion';

interface Course {
  _id: string;
  title: string;
  slug: string;
  description: string;
  category: string;
  price: number;
  instructor: string;
  instructorExperience?: string;
  level?: string;
  duration?: string;
  image?: string;
  providerType?: string;
  university?: boolean;
  modules: Module[];
  technologies?: string[];
  includedItems?: string[];
  learningOutcomes?: string[];
  targetAudience?: string[];
  accessDuration?: string;
  certificate?: boolean;
  refundGuarantee?: number;
  discountPrice?: number;
  rating?: number;
  students?: number;
  isPublished?: boolean;
  createdAt?: string;
}

interface Module {
  _id?: string;
  title: string;
  order?: number;
  lessons: Lesson[];
  duration?: string;
  isPublished?: boolean;
}

interface Lesson {
  _id?: string;
  title: string;
  content: string;
  videoUrl: string;
  order?: number;
  duration: number;
  isPublished?: boolean;
}

export default function EditCoursePage() {
  const router = useRouter();
  const params = useParams();
  const courseId = params.id as string;
  
  const [course, setCourse] = useState<Course | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchCourse();
  }, [courseId]);

  const uploadVideo = async (file: File) => {
    try {
      const formData = new FormData();
      formData.append('video', file);
      
      const response = await fetch('http://localhost:5000/api/courses/upload/video', {
        method: 'POST',
        credentials: 'include',
        body: formData,
      });
      
      if (!response.ok) throw new Error('Ошибка загрузки видео');
      
      const data = await response.json();
      return data.url;
    } catch (error) {
      setError('Ошибка загрузки видео');
      throw error;
    }
  };

  const handleVideoUpload = async (moduleIndex: number, lessonIndex: number, file: File) => {
    try {
      const videoUrl = await uploadVideo(file);
      updateLesson(moduleIndex, lessonIndex, 'videoUrl', videoUrl);
    } catch (error) {
      console.error('Ошибка загрузки видео:', error);
    }
  };

  const fetchCourse = async () => {
    try {
      const response = await fetch(`http://localhost:5000/api/courses/admin/${courseId}`, {
        credentials: 'include',
      });
      
      console.log('Response status:', response.status);
      
      if (!response.ok) {
        const errorText = await response.text();
        console.error('Error response:', errorText);
        throw new Error('Ошибка загрузки курса: ' + response.status);
      }
      
      const data = await response.json();
      console.log('Course data received:', data);
      
      setCourse(data);
    } catch (err) {
      console.error('Fetch course error:', err);
      setError(err instanceof Error ? err.message : 'Ошибка загрузки');
    } finally {
      setLoading(false);
    }
  };

  const prepareCourseData = (courseData: Course): any => {
    // Создаем глубокую копию чтобы не мутировать исходный объект
    const prepared = JSON.parse(JSON.stringify(courseData));
    
    // Убеждаемся, что у всех модулей есть order и title
    prepared.modules = prepared.modules.map((module: Module, index: number) => ({
      ...module,
      order: module.order !== undefined ? module.order : index,
      title: module.title || `Модуль ${index + 1}`,
      // Убеждаемся, что у всех уроков есть обязательные поля
      lessons: module.lessons.map((lesson: Lesson, lessonIndex: number) => ({
        ...lesson,
        order: lesson.order !== undefined ? lesson.order : lessonIndex,
        title: lesson.title || `Урок ${lessonIndex + 1}`,
        duration: lesson.duration || 30,
        content: lesson.content || '',
        videoUrl: lesson.videoUrl || ''
      }))
    }));
    
    return prepared;
  };

  const updateCourse = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      // Подготавливаем данные перед отправкой
      const preparedData = prepareCourseData(course!);
      console.log('Prepared data for sending:', preparedData);
      
      const response = await fetch(`http://localhost:5000/api/courses/${courseId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        credentials: 'include',
        body: JSON.stringify(preparedData),
      });
      
      console.log('Response status:', response.status);
      if (!response.ok) {
        const errorText = await response.text();
        console.error('Error response:', errorText);
        throw new Error(`Ошибка сохранения: ${response.status} - ${errorText}`);
      }
      
      const result = await response.json();
      console.log('Success response:', result);
      router.push('/platform/admin');
    } catch (err) {
      console.error('Save error details:', err);
      setError(err instanceof Error ? err.message : 'Ошибка сохранения');
    } finally {
      setSaving(false);
    }
  };

  const addModule = () => {
    if (!course) return;
    
    const newModule: Module = {
      title: `Модуль ${course.modules.length + 1}`,
      order: course.modules.length,
      lessons: [],
      duration: '1 неделя'
    };
    
    setCourse({
      ...course,
      modules: [...course.modules, newModule],
    });
  };

  const updateModule = (index: number, field: string, value: string | number) => {
    if (!course) return;
    
    const updatedModules = [...course.modules];
    updatedModules[index] = {
      ...updatedModules[index],
      [field]: value,
    };
    
    setCourse({
      ...course,
      modules: updatedModules,
    });
  };

  const deleteModule = (index: number) => {
    if (!course) return;
    
    const updatedModules = course.modules.filter((_, i) => i !== index);
    setCourse({
      ...course,
      modules: updatedModules,
    });
  };

  const addLesson = (moduleIndex: number) => {
    if (!course) return;
    
    const updatedModules = [...course.modules];
    const module = updatedModules[moduleIndex];
    
    const newLesson: Lesson = {
      title: `Урок ${module.lessons.length + 1}`,
      content: '',
      videoUrl: '',
      order: module.lessons.length,
      duration: 30,
      isPublished: false
    };
    
    module.lessons = [...module.lessons, newLesson];
    
    setCourse({
      ...course,
      modules: updatedModules,
    });
  };

  const updateLesson = (moduleIndex: number, lessonIndex: number, field: string, value: string | number) => {
    if (!course) return;
    
    const updatedModules = [...course.modules];
    const updatedLessons = [...updatedModules[moduleIndex].lessons];
    
    updatedLessons[lessonIndex] = {
      ...updatedLessons[lessonIndex],
      [field]: value,
    };
    
    updatedModules[moduleIndex].lessons = updatedLessons;
    
    setCourse({
      ...course,
      modules: updatedModules,
    });
  };

const deleteLesson = (moduleIndex: number, lessonIndex: number) => {
  if (!course) return;
  
  const updatedModules = [...course.modules];
  updatedModules[moduleIndex].lessons = updatedModules[moduleIndex].lessons.filter((_, i) => i !== lessonIndex);
  
  setCourse({
    ...course,
    modules: updatedModules,
  });
};

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-gray-900 to-black flex items-center justify-center">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 1.5 }}
          className="h-32 w-32 border-4 border-t-transparent border-blue-500 rounded-full"
        ></motion.div>
      </div>
    );
  }

  if (!course) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-gray-900 to-black flex items-center justify-center">
        <div className="text-white text-xl">Курс не найден</div>
      </div>
    );
  }


  // Добавьте после существующих функций
const uploadImage = async (file: File): Promise<string> => {
  try {
    const formData = new FormData();
    formData.append('image', file);
    
    const response = await fetch('http://localhost:5000/api/courses/upload/image', {
      method: 'POST',
      credentials: 'include',
      body: formData,
    });
    
    if (!response.ok) throw new Error('Ошибка загрузки изображения');
    
    const data = await response.json();
    return data.url;
  } catch (error) {
    console.error('Ошибка загрузки изображения:', error);
    throw error;
  }
};

// Добавьте обработчик загрузки изображения
const handleImageUpload = async (file: File) => {
  try {
    const imageUrl = await uploadImage(file);
    setCourse(prev => prev ? { ...prev, image: imageUrl } : null);
  } catch (error) {
    setError('Ошибка загрузки изображения');
  }
};


  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-950 to-black text-white p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-between mb-8"
        >
          <div className="flex items-center space-x-4">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => router.push('/platform/admin')}
              className="p-2 rounded-full bg-gray-800/50 backdrop-blur-sm border border-blue-500/30 hover:bg-blue-600/50 transition-all duration-300"
            >
              <FiArrowLeft size={20} className="text-blue-400" />
            </motion.button>
            <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-600">
              Редактирование курса
            </h1>
          </div>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={updateCourse}
            disabled={saving}
            className="flex items-center space-x-2 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 px-6 py-3 rounded-lg shadow-lg transition-all duration-300 disabled:opacity-50"
          >
            <FiSave size={20} />
            <span>{saving ? 'Сохранение...' : 'Сохранить курс'}</span>
          </motion.button>
        </motion.div>

        {error && (
          <div className="bg-red-900/50 backdrop-blur-sm border border-red-500/50 p-4 rounded-lg mb-6">
            {error}
          </div>
        )}

        {/* Course Details */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-6 border border-blue-500/20 mb-8"
        >
          <h2 className="text-xl font-bold mb-4 text-blue-400">Основная информация</h2>

          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-2">Название курса</label>
              <input
                type="text"
                value={course.title}
                onChange={(e) => setCourse({ ...course, title: e.target.value })}
                className="w-full bg-gray-700/50 border border-blue-500/30 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium mb-2">Категория</label>
              <input
                type="text"
                value={course.category}
                onChange={(e) => setCourse({ ...course, category: e.target.value })}
                className="w-full bg-gray-700/50 border border-blue-500/30 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium mb-2">Цена</label>
              <input
                type="number"
                value={course.price}
                onChange={(e) => setCourse({ ...course, price: Number(e.target.value) })}
                className="w-full bg-gray-700/50 border border-blue-500/30 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium mb-2">Преподаватель</label>
              <input
                type="text"
                value={course.instructor}
                onChange={(e) => setCourse({ ...course, instructor: e.target.value })}
                className="w-full bg-gray-700/50 border border-blue-500/30 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>
          
          <div className="mt-4">
            <label className="block text-sm font-medium mb-2">Описание курса</label>
            <textarea
              value={course.description}
              onChange={(e) => setCourse({ ...course, description: e.target.value })}
              rows={4}
              className="w-full bg-gray-700/50 border border-blue-500/30 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          
          {/* В разделе "Основная информация" замените поле изображения: */}
<div className="mt-4">
  <label className="block text-sm font-medium mb-2">Изображение курса</label>
  
  {/* Превью изображения */}
  {course?.image && (
    <div className="mb-3">
      <img 
        src={course.image.startsWith('/uploads/') 
          ? `http://localhost:5000${course.image}`
          : course.image
        } 
        alt="Preview" 
        className="w-32 h-32 object-cover rounded-lg border border-blue-500/30"
      />
    </div>
  )}
  
  <div className="flex gap-2">
    <input
      type="file"
      accept="image/*"
      onChange={(e) => {
        if (e.target.files && e.target.files[0]) {
          handleImageUpload(e.target.files[0]);
        }
      }}
      className="flex-1 bg-gray-700/50 border border-blue-500/30 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
    />
    <input
      type="text"
      value={course?.image || ''}
      onChange={(e) => setCourse(prev => prev ? { ...prev, image: e.target.value } : null)}
      placeholder="URL изображения"
      className="flex-1 bg-gray-700/50 border border-blue-500/30 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
    />
  </div>
</div>

        </motion.div>

        {/* Modules */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-8"
        >
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold text-blue-400">Модули курса</h2>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={addModule}
              className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg transition-all duration-300"
            >
              <FiPlus size={18} />
              <span>Добавить модуль</span>
            </motion.button>
          </div>

          {course.modules.map((module, moduleIndex) => (
            <div key={moduleIndex} className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-6 border border-blue-500/20 mb-6">
              <div className="flex items-center justify-between mb-4">
                <input
                  type="text"
                  value={module.title || `Модуль ${moduleIndex + 1}`}
                  onChange={(e) => updateModule(moduleIndex, 'title', e.target.value)}
                  className="text-lg font-bold bg-transparent border-b border-blue-500/30 focus:outline-none focus:border-blue-500 pb-1"
                  placeholder="Название модуля"
                />
                <div className="flex items-center gap-2">
                  <input
                    type="number"
                    value={module.order !== undefined ? module.order : moduleIndex}
                    onChange={(e) => updateModule(moduleIndex, 'order', Number(e.target.value) || moduleIndex)}
                    className="w-16 px-2 py-1 bg-gray-700/50 border border-blue-500/30 rounded text-sm"
                    placeholder="Порядок"
                  />
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => deleteModule(moduleIndex)}
                    className="p-2 bg-red-900/50 hover:bg-red-900/70 rounded-lg transition-all duration-300"
                  >
                    <FiTrash2 size={18} className="text-red-400" />
                  </motion.button>
                </div>
              </div>

              {/* Lessons */}
              <div className="ml-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-md font-semibold text-purple-400">Уроки</h3>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => addLesson(moduleIndex)}
                    className="flex items-center space-x-1 bg-purple-600 hover:bg-purple-700 px-3 py-1 rounded-lg text-sm transition-all duration-300"
                  >
                    <FiPlus size={14} />
                    <span>Добавить урок</span>
                  </motion.button>
                </div>

                {module.lessons.map((lesson, lessonIndex) => (
                  <div key={lessonIndex} className="bg-gray-700/30 rounded-lg p-4 mb-4 border border-purple-500/20">
                    <div className="flex items-center justify-between mb-3">
                      <input
                        type="text"
                        value={lesson.title}
                        onChange={(e) => updateLesson(moduleIndex, lessonIndex, 'title', e.target.value)}
                        className="font-semibold bg-transparent border-b border-purple-500/30 focus:outline-none focus:border-purple-500 pb-1 flex-1 mr-2"
                      />
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={() => deleteLesson(moduleIndex, lessonIndex)}
                        className="p-1 bg-red-900/50 hover:bg-red-900/70 rounded transition-all duration-300"
                      >
                        <FiTrash2 size={16} className="text-red-400" />
                      </motion.button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-3">
                      <div>
                        <label className="block text-xs font-medium mb-1">Длительность (мин)</label>
                        <input
                          type="number"
                          value={lesson.duration || 30}
                          onChange={(e) => updateLesson(moduleIndex, lessonIndex, 'duration', Number(e.target.value) || 30)}
                          className="w-full bg-gray-600/30 border border-purple-500/30 rounded px-3 py-1 text-sm focus:outline-none focus:ring-1 focus:ring-purple-500"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium mb-1">Порядок</label>
                        <input
                          type="number"
                          value={lesson.order || lessonIndex}
                          onChange={(e) => updateLesson(moduleIndex, lessonIndex, 'order', Number(e.target.value) || lessonIndex)}
                          className="w-full bg-gray-600/30 border border-purple-500/30 rounded px-3 py-1 text-sm focus:outline-none focus:ring-1 focus:ring-purple-500"
                        />
                      </div>
                    </div>

                    <div className="mb-3">
                      <label className="block text-xs font-medium mb-1 flex items-center">
                        <FiVideo className="mr-1" size={12} /> Видео файл
                      </label>
                      <input
                        type="file"
                        accept="video/*"
                        onChange={(e) => {
                          if (e.target.files && e.target.files[0]) {
                            handleVideoUpload(moduleIndex, lessonIndex, e.target.files[0]);
                          }
                        }}
                        className="w-full bg-gray-600/30 border border-purple-500/30 rounded px-3 py-1 text-sm focus:outline-none focus:ring-1 focus:ring-purple-500"
                      />
                      {lesson.videoUrl && (
                        <a 
                          href={lesson.videoUrl} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="text-blue-400 text-xs hover:underline"
                        >
                          Просмотреть загруженное видео
                        </a>
                      )}
                    </div>

                    <div className="mb-3">
                      <label className="block text-xs font-medium mb-1 flex items-center">
                        <FiVideo className="mr-1" size={12} /> URL видео
                      </label>
                      <input
                        type="text"
                        value={lesson.videoUrl}
                        onChange={(e) => updateLesson(moduleIndex, lessonIndex, 'videoUrl', e.target.value)}
                        className="w-full bg-gray-600/30 border border-purple-500/30 rounded px-3 py-1 text-sm focus:outline-none focus:ring-1 focus:ring-purple-500"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-medium mb-1 flex items-center">
                        <FiFileText className="mr-1" size={12} /> Содержание урока
                      </label>
                      <textarea
                        value={lesson.content}
                        onChange={(e) => updateLesson(moduleIndex, lessonIndex, 'content', e.target.value)}
                        rows={3}
                        className="w-full bg-gray-600/30 border border-purple-500/30 rounded px-3 py-1 text-sm focus:outline-none focus:ring-1 focus:ring-purple-500"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}