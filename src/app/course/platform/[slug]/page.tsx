//D:\Diplom Project\my-project\src\app\course\platform\[slug]
'use client';
import React, { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Head from 'next/head';
import { FaStar, FaRegStar, FaUserGraduate, FaClock, FaChartLine, FaCertificate, FaMoneyBillWave, FaChevronDown } from 'react-icons/fa';
import { motion, AnimatePresence } from 'framer-motion';

interface Lesson {
  _id?: string;
  title: string;
  order: number;
  duration: number;
  contents: any[];
}

interface Module {
  _id: string;
  title: string;
  order: number;
  duration: string;
  lessons: Lesson[]; // ИЗМЕНЕНИЕ: lessons вместо contents
  contents?: any[]; // оставьте для обратной совместимости
  isPublished: boolean;
  createdAt: string;
  updatedAt: string;
}

interface Course {
  _id: string;
  title: string;
  category: string;
  description: string;
  price: number;
  discountPrice?: number;
  level: string;
  duration: string;
  image: string;
  instructor: string;
  instructorExperience: string;
  providerType: string;
  university: boolean;
  modules: Module[]; // ИЗМЕНЕНИЕ: используем новый интерфейс Module
  technologies: string[];
  includedItems: string[];
  learningOutcomes: string[];
  targetAudience: string[];
  accessDuration: string;
  certificate: boolean;
  refundGuarantee: number;
  rating?: number;
  students?: number;
  slug: string;
}

export default function CoursePage() {
  const params = useParams();
  const slug = params.slug as string;
  const router = useRouter();

  const [course, setCourse] = useState<Course | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState('about');
  const [expandedModule, setExpandedModule] = useState<number | null>(null);

  useEffect(() => {
    const fetchCourse = async () => {
      try {
        const response = await fetch(`http://localhost:5000/api/courses/${slug}`);
        if (!response.ok) {
          throw new Error('Курс не найден');
        }
        const courseData = await response.json();
        setCourse(courseData);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Ошибка загрузки курса');
      } finally {
        setLoading(false);
      }
    };

    fetchCourse();
  }, [slug]);

  const renderStars = (rating: number = 0) => {
    return Array(5)
      .fill(0)
      .map((_, i) => (
        i < Math.floor(rating) ? (
          <FaStar key={i} className="text-yellow-400 inline" />
        ) : (
          <FaRegStar key={i} className="text-yellow-400 inline" />
        )
      ));
  };

  // Функция для получения количества уроков из содержимого модуля
 const getLessonsCount = (module: Course['modules'][0]) => {
  return module.lessons?.length || 0;
};

  // Функция для получения названий уроков
const getLessonTitles = (module: Course['modules'][0]) => {
  return module.lessons?.map((lesson: any) => lesson.title || 'Урок') || ['Содержание будет добавлено'];
};

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-green-600"></div>
      </div>
    );
  }

  if (error || !course) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Курс не найден</h1>
          <p className="text-gray-600">{error}</p>
          <button
            onClick={() => router.back()}
            className="mt-4 px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
          >
            Назад
          </button>
        </div>
      </div>
    );
  }

  return (
    <>
      <Head>
        <title>{course.title} | О курсе</title>
        <meta name="description" content={course.description.substring(0, 160)} />
        <meta property="og:title" content={course.title} />
        <meta property="og:description" content={course.description.substring(0, 160)} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={`https://yourdomain.com/course/platform/${course.slug}`} />
        <meta property="og:image" content={course.image} />
      </Head>
      <div className="bg-gray-50 min-h-screen">
        {/* Hero Section */}
        <div className="relative bg-gradient-to-r from-green-800 to-blue-700 py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <motion.h1
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                  className="text-4xl md:text-5xl font-bold text-white mb-4"
                >
                  {course.title}
                </motion.h1>
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                  className="text-xl mb-6 text-gray-100"
                >
                  {course.description.substring(0, 150)}...
                </motion.p>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.4 }}
                  className="flex flex-wrap gap-4 mb-6"
                >
                  <span className="px-3 py-1 bg-white/20 rounded-full text-sm text-gray-100">{course.duration}</span>
                  <span className="px-3 py-1 bg-white/20 rounded-full text-sm text-gray-100">{course.level}</span>
                  {course.certificate && (
                    <span className="px-3 py-1 bg-white/20 rounded-full text-sm text-gray-100">Сертификат</span>
                  )}
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.6 }}
                  className="flex items-center gap-4"
                >
                  <div className="flex items-center">
                    {renderStars(course.rating || 0)}
                    <span className="ml-2 text-gray-100">{course.rating || 0} ({course.students || 0} отзывов)</span>
                  </div>
                  <div className="flex items-center">
                    <FaUserGraduate className="mr-2 text-gray-100" />
                    <span className="text-gray-100">{course.students || 0} студентов</span>
                  </div>
                </motion.div>
              </div>
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20"
              >
                <div className="flex justify-between items-center mb-6">
                  <span className="text-3xl font-bold text-white">{course.price.toLocaleString()}₸</span>
                  {course.discountPrice && (
                    <span className="text-sm line-through text-gray-300">
                      {course.discountPrice.toLocaleString()}₸
                    </span>
                  )}
                </div>
                <button
                  onClick={() => router.push(`/course/platform/learn/${course.slug}`)}
                  className="w-full bg-green-600 text-white py-3 rounded-lg font-bold hover:bg-green-700 transition-colors"
                >
                  Записаться на курс
                </button>
                <div className="space-y-3 text-sm text-gray-100 mt-4">
                  <div className="flex items-center gap-3">
                    <FaClock className="text-gray-100" />
                    <span>Доступ к курсу: {course.accessDuration}</span>
                  </div>
                  {course.certificate && (
                    <div className="flex items-center gap-3">
                      <FaCertificate className="text-gray-100" />
                      <span>Сертификат по окончании</span>
                    </div>
                  )}
                  <div className="flex items-center gap-3">
                    <FaChartLine className="text-gray-100" />
                    <span>Уровень: {course.level}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <FaMoneyBillWave className="text-gray-100" />
                    <span>Гарантия возврата: {course.refundGuarantee} дней</span>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>

        {/* Course Content */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {/* Tabs */}
          <div className="border-b border-gray-200 mb-8">
            <nav className="flex space-x-8">
              {['about', 'program', 'instructor', 'reviews'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`py-4 px-1 font-medium text-sm border-b-2 transition-colors ${
                    activeTab === tab ? 'border-green-600 text-green-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  {tab === 'about' && 'О курсе'}
                  {tab === 'program' && 'Программа'}
                  {tab === 'instructor' && 'Преподаватель'}
                  {tab === 'reviews' && 'Отзывы'}
                </button>
              ))}
            </nav>
          </div>

          {/* Tab Content */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <AnimatePresence mode="wait">
                {activeTab === 'about' && (
                  <motion.div
                    key="about"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.3 }}
                  >
                    <h2 className="text-2xl font-bold mb-4 text-gray-900">О чем этот курс?</h2>
                    <p className="mb-6 text-gray-700">{course.description}</p>
                    <h3 className="text-xl font-bold mb-3 mt-8 text-gray-900">Чему вы научитесь</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                      {course.learningOutcomes.map((outcome, i) => (
                        <div key={i} className="flex items-start gap-3">
                          <div className="mt-1 w-5 h-5 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                            <svg className="w-3 h-3 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                            </svg>
                          </div>
                          <span className="text-gray-700">{outcome}</span>
                        </div>
                      ))}
                    </div>
                    <h3 className="text-xl font-bold mb-3 text-gray-900">Для кого этот курс</h3>
                    <ul className="space-y-2 mb-8 list-disc pl-5 text-gray-700">
                      {course.targetAudience.map((audience, i) => (
                        <li key={i}>{audience}</li>
                      ))}
                    </ul>
                  </motion.div>
                )}

                {activeTab === 'program' && (
                  <motion.div
                    key="program"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.3 }}
                  >
                    <h2 className="text-2xl font-bold mb-6 text-gray-900">Программа курса</h2>
                    <div className="space-y-4">
                      {course.modules.map((module, i) => (
                        <div key={module._id} className="border border-gray-200 rounded-lg overflow-hidden shadow-sm">
                          <button
                            onClick={() => setExpandedModule(expandedModule === i ? null : i)}
                            className="w-full flex justify-between items-center p-4 bg-gray-50 hover:bg-gray-100 transition-colors"
                          >
                            <div>
                              <h3 className="font-bold text-left text-gray-900">{module.title}</h3>
                              <p className="text-sm text-gray-500 mt-1">
                                {module.duration} • {getLessonsCount(module)} уроков
                              </p>
                            </div>
                            <FaChevronDown
                              className={`transition-transform ${expandedModule === i ? 'transform rotate-180' : ''} text-gray-400`}
                            />
                          </button>
                          <AnimatePresence>
                            {expandedModule === i && (
                              <motion.div
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: 'auto' }}
                                exit={{ opacity: 0, height: 0 }}
                                className="px-4 overflow-hidden"
                              >
                                <ul className="py-3 space-y-3">
                                  {getLessonTitles(module).map((lesson, j) => (
                                    <li key={j} className="flex items-center gap-3">
                                      <svg className="w-4 h-4 text-gray-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                      </svg>
                                      <span className="text-gray-700">{lesson}</span>
                                    </li>
                                  ))}
                                </ul>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}

                {activeTab === 'instructor' && (
                  <motion.div
                    key="instructor"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.3 }}
                  >
                    <h2 className="text-2xl font-bold mb-6 text-gray-900">Преподаватель</h2>
                    <div className="flex flex-col md:flex-row gap-6">
                      <div className="w-32 h-32 rounded-full bg-gray-300 flex items-center justify-center border-4 border-white shadow-md">
                        <span className="text-4xl text-gray-600">{course.instructor.charAt(0)}</span>
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-gray-900">{course.instructor}</h3>
                        <p className="text-gray-600 mb-4">Опытный преподаватель</p>
                        <div className="flex items-center gap-4 mb-4">
                          <div className="flex items-center">
                            {renderStars(4.7)}
                            <span className="ml-2 text-gray-700">4.7/5.0</span>
                          </div>
                          <div className="flex items-center">
                            <FaUserGraduate className="mr-2 text-gray-600" />
                            <span className="text-gray-700">3,200 студентов</span>
                          </div>
                        </div>
                        <p className="text-gray-700">{course.instructorExperience}</p>
                      </div>
                    </div>
                  </motion.div>
                )}

                {activeTab === 'reviews' && (
                  <motion.div
                    key="reviews"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.3 }}
                  >
                    <h2 className="text-2xl font-bold mb-6 text-gray-900">Отзывы студентов</h2>
                    <div className="space-y-6">
                      <div className="text-center py-12">
                        <p className="text-gray-500">Отзывы пока отсутствуют</p>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              <div className="bg-white rounded-xl shadow-md p-6 border border-gray-200">
                <h3 className="font-bold text-lg mb-4 text-gray-900">Что включено в курс</h3>
                <ul className="space-y-3">
                  {course.includedItems.map((item, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <svg className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span className="text-gray-700">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="bg-white rounded-xl shadow-md p-6 border border-gray-200">
                <h3 className="font-bold text-lg mb-4 text-gray-900">Технологии, которые вы освоите</h3>
                <div className="flex flex-wrap gap-3">
                  {course.technologies.map((tech, i) => (
                    <span key={i} className="px-3 py-1 bg-gray-100 rounded-full text-sm text-gray-700 hover:bg-gray-200 transition-colors">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
              <button
                onClick={() => router.push(`/course/platform/learn/${course.slug}`)}
                className="w-full bg-green-600 text-white py-3 rounded-lg font-bold hover:bg-green-700 transition-colors"
              >
                Начать обучение
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}