//C:\Users\Alemh\OneDrive\Документы\Diplom Project\my-project\src\app\platform\admin
'use client';
import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { FiPlus, FiBook, FiTrash2, FiEdit, FiPlay, FiArrowLeft } from 'react-icons/fi';
import { motion, AnimatePresence } from 'framer-motion';

interface Course {
  _id: string;
  title: string;
  slug: string;
  instructor: string;
  category: string;
  students: number;
  rating: number;
  isPublished: boolean;
  createdAt: string;
}

export default function CourseAdminPage() {
  const router = useRouter();
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchCourses();
  }, []);

  const fetchCourses = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/courses/admin/courses ', {
        credentials: 'include',
      });
      if (!response.ok) throw new Error('Ошибка загрузки курсов');
      const data = await response.json();
      setCourses(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Ошибка загрузки');
    } finally {
      setLoading(false);
    }
  };

  const deleteCourse = async (courseId: string) => {
    if (!confirm('Вы уверены, что хотите удалить этот курс?')) return;
    try {
      const response = await fetch(`http://localhost:5000/api/courses/${courseId}`, {
        method: 'DELETE',
        credentials: 'include',
      });
      if (!response.ok) throw new Error('Ошибка удаления');
      setCourses(courses.filter((course) => course._id !== courseId));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Ошибка удаления');
    }
  };

  const togglePublish = async (courseId: string, currentStatus: boolean) => {
    try {
      const response = await fetch(`http://localhost:5000/api/courses/${courseId}/publish`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ isPublished: !currentStatus }),
      });
      if (!response.ok) throw new Error('Ошибка обновления');
      setCourses(
        courses.map((course) =>
          course._id === courseId ? { ...course, isPublished: !currentStatus } : course
        )
      );
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Ошибка обновления');
    }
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

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-950 to-black text-white p-8 overflow-hidden relative">
      {/* Animated Background Particles */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute w-full h-full bg-[url('/circuit-pattern.png')] opacity-10 animate-pulse"></div>
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute bg-blue-500/30 rounded-full"
            style={{
              width: Math.random() * 10 + 5,
              height: Math.random() * 10 + 5,
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -50, 0],
              opacity: [0.2, 0.8, 0.2],
              scale: [1, 1.5, 1],
            }}
            transition={{ duration: 3 + Math.random() * 2, repeat: Infinity }}
          />
        ))}
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="flex items-center justify-between mb-12"
        >
          <div className="flex items-center space-x-4">
            <motion.button
              whileHover={{ scale: 1.1, rotate: 5 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => router.push('/platform')}
              className="p-3 rounded-full bg-gray-800/50 backdrop-blur-sm border border-blue-500/30 hover:bg-blue-600/50 transition-all duration-300"
            >
              <FiArrowLeft size={24} className="text-blue-400" />
            </motion.button>
            <h1 className="text-4xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-600">
              Панель управления курсами
            </h1>
          </div>

         <div className="flex space-x-4">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => router.push('/courses/create')}
              className="flex items-center space-x-2 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 px-6 py-3 rounded-lg shadow-lg transition-all duration-300"
            >
              <FiPlus size={24} />
              <span className="font-semibold">Создать курс</span>
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => router.push('/course/platform/learn')}
              className="flex items-center space-x-2 bg-gradient-to-r from-green-600 to-teal-600 hover:from-green-700 hover:to-teal-700 px-6 py-3 rounded-lg shadow-lg transition-all duration-300"
            >
              <FiPlay size={24} />
              <span className="font-semibold">Обучение</span>
            </motion.button>
          </div>
        </motion.div>


        {/* Error Message */}
        <AnimatePresence>
          {error && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="bg-red-900/50 backdrop-blur-sm border border-red-500/50 p-4 rounded-lg mb-6 shadow-lg"
            >
              {error}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Courses Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          {courses.map((course, index) => (
            <motion.div
              key={course._id}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-6 border border-blue-500/20 hover:border-blue-500/50 shadow-lg hover:shadow-blue-500/30 transition-all duration-300"
            >
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-xl font-bold truncate bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-600">
                  {course.title}
                </h3>
                <span
                  className={`px-3 py-1 text-xs rounded-full font-semibold ${
                    course.isPublished
                      ? 'bg-green-900/50 text-green-400'
                      : 'bg-gray-700/50 text-gray-400'
                  }`}
                >
                  {course.isPublished ? 'Опубликован' : 'Черновик'}
                </span>
              </div>

              <div className="space-y-2 text-sm text-gray-300 mb-4">
                <p>Категория: <span className="text-blue-400">{course.category}</span></p>
                <p>Преподаватель: <span className="text-blue-400">{course.instructor}</span></p>
                <p>Студентов: <span className="text-blue-400">{course.students}</span></p>
                <p>Рейтинг: <span className="text-blue-400">{course.rating}/5</span></p>
                <p>
                  Создан:{' '}
                  <span className="text-blue-400">
                    {new Date(course.createdAt).toLocaleDateString('ru-RU')}
                  </span>
                </p>
              </div>

              <div className="flex space-x-2 pt-4 border-t border-blue-500/20">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => router.push(`/course/platform/learn/${course.slug}`)}
                  className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 px-3 py-2 rounded-lg text-sm transition-all duration-300 flex items-center justify-center space-x-1 shadow-md"
                >
                  <FiPlay size={16} />
                  <span>Изучать</span>
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => router.push(`/courses/edit/${course._id}`)}
                  className="p-2 bg-gray-700/50 hover:bg-gray-600/50 rounded-lg transition-all duration-300"
                >
                  <FiEdit size={16} className="text-blue-400" />
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => deleteCourse(course._id)}
                  className="p-2 bg-red-900/50 hover:bg-red-900/70 rounded-lg transition-all duration-300"
                >
                  <FiTrash2 size={16} className="text-red-400" />
                </motion.button>
              </div>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => togglePublish(course._id, course.isPublished)}
                className={`w-full py-2 mt-3 rounded-lg text-sm font-semibold transition-all duration-300 shadow-md ${
                  course.isPublished
                    ? 'bg-gray-700/50 hover:bg-gray-600/50'
                    : 'bg-gradient-to-r from-green-600 to-teal-600 hover:from-green-700 hover:to-teal-700'
                }`}
              >
                {course.isPublished ? 'Снять с публикации' : 'Опубликовать'}
              </motion.button>
            </motion.div>
          ))}
        </motion.div>

        {courses.length === 0 && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="text-center py-12"
          >
            <FiBook className="mx-auto text-blue-400 mb-4" size={64} />
            <h3 className="text-2xl font-bold text-gray-200 mb-2">
              Курсы не найдены
            </h3>
            <p className="text-gray-300 mb-6">
              Создайте свой первый курс, чтобы начать обучение
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => router.push('/courses/create')}
              className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 px-8 py-4 rounded-lg font-semibold transition-all duration-300 shadow-lg"
            >
              Создать первый курс
            </motion.button>
          </motion.div>
        )}
      </div>
    </div>
  );
}

