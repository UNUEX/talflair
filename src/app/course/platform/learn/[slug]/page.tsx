// app/courses/learn/[slug]/page.tsx
'use client';
import React, { useState, useEffect, useMemo, useRef } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { 
  FaPlay, 
  FaChevronLeft, 
  FaChevronRight, 
  FaSearch, 
  FaBookOpen, 
  FaCheck, 
  FaHome, 
  FaFolder, 
  FaImage, 
  FaCog, 
  FaHeadset, 
  FaUsers, 
  FaStar, 
  FaEllipsisV,
  FaClock,
  FaUser,
  FaGlobe,
  FaLayerGroup,
  FaPalette,
  FaFont,
  FaTrash,
  FaFileDownload,
  FaPlus,
  FaComment,
  FaMagic,
  FaBars,
  FaTimes,
  FaCertificate,
  FaUserFriends,
  FaRobot,
  FaPaperPlane,
  FaThumbsUp,
  FaThumbsDown,
  FaRegCopy,
  FaRegStar,
  FaRegLightbulb,
  FaHeart,
  FaDownload,
  FaEye,
  FaShare
} from 'react-icons/fa';
import { motion, AnimatePresence } from 'framer-motion';
import { jsPDF } from 'jspdf';


// Типы
interface VideoContentData {
  url: string;
  type: 'youtube' | 'uploaded' | 'external';
  title?: string;
}

interface ImageContentData {
  url: string;
  alt?: string;
  caption?: string;
  textContent?: string;
  displayMode: 'image-only' | 'text-only' | 'image-with-text';
}

interface PresentationContentData {
  url: string;
  title?: string;
  fileType?: string;
  fileName?: string;
}

interface DocumentContentData {
  url: string;
  title?: string;
  fileName?: string;
  fileType?: 'pdf' | 'doc' | 'docx' | 'other';
  fileSize?: string;
}

interface LessonContent {
  type: 'video' | 'presentation' | 'image' | 'document';
  data: VideoContentData | ImageContentData | PresentationContentData | DocumentContentData;
  order: number;
  _id?: string;
}

interface Lesson {
  title: string;
  order: number;
  duration: number;
  contents?: LessonContent[];
}

interface Module {
  title: string;
  order: number;
  lessons: Lesson[];
  duration: string;
}

interface Course {
  _id: string;
  title: string;
  description: string;
  modules: Module[];
  slug: string;
  instructor: string;
  level: string;
  category: string;
}

type ViewMode = 'overview' | 'module';

// Типы для чата
interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
  likes?: number;
}

// Типы для дополнительных функций
interface RecentCourse {
  id: string;
  title: string;
  progress: number;
  lastAccessed: Date;
  thumbnail?: string;
}

interface FavoriteCourse {
  id: string;
  title: string;
  category: string;
  addedDate: Date;
  instructor: string;
}

interface SharedCourse {
  id: string;
  title: string;
  members: string[];
  progress: number;
  lastActivity: Date;
}

interface Recommendation {
  id: string;
  title: string;
  category: string;
  similarity: number;
  instructor: string;
}

interface Template {
  id: string;
  name: string;
  category: string;
  description: string;
}

interface Theme {
  id: string;
  name: string;
  colors: {
    primary: string;
    secondary: string;
    background: string;
  };
}

interface Resource {
  id: string;
  title: string;
  url: string;
  type: 'article' | 'video' | 'document' | 'website';
  source: string;
}

interface TrashItem {
  id: string;
  title: string;
  type: 'course' | 'module' | 'lesson';
  deletedDate: Date;
}

// Добавляем эту функцию для генерации сертификата (перед основным компонентом)
const generateBeautifulCertificate = (course: Course, userName: string = 'Студент') => {
  const doc = new jsPDF({
    orientation: 'landscape',
    unit: 'mm',
    format: 'a4'
  });

  // Фон - градиент
  const gradient = doc.context2d.createLinearGradient(0, 0, 297, 210);
  gradient.addColorStop(0, '#f0f9ff');
  gradient.addColorStop(1, '#e0f2fe');
  doc.setFillColor(240, 249, 255);
  doc.rect(0, 0, 297, 210, 'F');

  // Декоративные элементы
  doc.setDrawColor(100, 149, 237);
  doc.setLineWidth(0.5);
  
  // Угловые узоры
  const drawCornerPattern = (x: number, y: number, size: number) => {
    doc.setFillColor(59, 130, 246);
    doc.circle(x, y, size, 'F');
    doc.setFillColor(37, 99, 235);
    doc.circle(x + size * 0.7, y, size * 0.6, 'F');
    doc.circle(x, y + size * 0.7, size * 0.6, 'F');
  };

  // Угловые узоры
  drawCornerPattern(15, 15, 8);
  drawCornerPattern(282, 15, 8);
  drawCornerPattern(15, 195, 8);
  drawCornerPattern(282, 195, 8);

  // Бордюр
  doc.setDrawColor(59, 130, 246);
  doc.setLineWidth(1);
  doc.rect(10, 10, 277, 190);

  // Заголовок сертификата
  doc.setFontSize(36);
  doc.setTextColor(15, 23, 42);
  doc.setFont('helvetica', 'bold');
  doc.text('СЕРТИФИКАТ', 148.5, 50, { align: 'center' });

  // Подзаголовок
  doc.setFontSize(18);
  doc.setTextColor(100, 116, 139);
  doc.setFont('helvetica', 'normal');
  doc.text('удостоверяет, что', 148.5, 70, { align: 'center' });

  // Имя студента
  doc.setFontSize(24);
  doc.setTextColor(30, 58, 138);
  doc.setFont('helvetica', 'bold');
  doc.text(userName, 148.5, 95, { align: 'center' });

  // Основной текст
  doc.setFontSize(16);
  doc.setTextColor(71, 85, 105);
  doc.setFont('helvetica', 'normal');
  doc.text('успешно завершил(а) курс', 148.5, 115, { align: 'center' });

  // Название курса
  doc.setFontSize(20);
  doc.setTextColor(59, 130, 246);
  doc.setFont('helvetica', 'bold');
  const courseTitle = doc.splitTextToSize(course.title, 200);
  doc.text(courseTitle, 148.5, 135, { align: 'center' });

  // Детали курса
  doc.setFontSize(12);
  doc.setTextColor(100, 116, 139);
  doc.setFont('helvetica', 'normal');
  
  const details = [
    `Инструктор: ${course.instructor}`,
    `Уровень: ${course.level}`,
    `Категория: ${course.category}`
  ];

  details.forEach((detail, index) => {
    doc.text(detail, 148.5, 155 + index * 8, { align: 'center' });
  });

  // Дата завершения
  doc.setFontSize(14);
  doc.setTextColor(30, 58, 138);
  doc.text(`Дата завершения: ${new Date().toLocaleDateString('ru-RU')}`, 148.5, 180, { align: 'center' });

  // Номер сертификата
  doc.setFontSize(10);
  doc.setTextColor(148, 163, 184);
  doc.text(`ID: ${course._id.slice(-8).toUpperCase()}`, 148.5, 195, { align: 'center' });

  // Печать/подпись
  doc.setFontSize(12);
  doc.setTextColor(100, 116, 139);
  doc.text('Learning Platform', 250, 195, { align: 'right' });

  return doc;
};



export default function LearnCoursePage() {
  const params = useParams();
  const router = useRouter();
  const slug = params.slug as string;
  
  const [course, setCourse] = useState<Course | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedModule, setSelectedModule] = useState(0);
  const [selectedLesson, setSelectedLesson] = useState(0);
  const [completedLessons, setCompletedLessons] = useState<{ [key: string]: boolean }>({});
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState<ViewMode>('overview');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [activeTab, setActiveTab] = useState('all');
  const [videoError, setVideoError] = useState<string | null>(null);
  const [contentErrors, setContentErrors] = useState<{ [key: string]: string }>({});

  // Состояния для чата
  const [isChatOpen, setIsChatOpen] = useState(true);
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([]);
  const [chatInput, setChatInput] = useState('');
  const [isAiThinking, setIsAiThinking] = useState(false);
  const chatMessagesEndRef = useRef<HTMLDivElement>(null);

  // Состояния для дополнительных функций
  const [recentCourses, setRecentCourses] = useState<RecentCourse[]>([]);
  const [favoriteCourses, setFavoriteCourses] = useState<FavoriteCourse[]>([]);
  const [sharedCourses, setSharedCourses] = useState<SharedCourse[]>([]);
  const [recommendations, setRecommendations] = useState<Recommendation[]>([]);
  const [templates, setTemplates] = useState<Template[]>([]);
  const [themes, setThemes] = useState<Theme[]>([]);
  const [resources, setResources] = useState<Resource[]>([]);
  const [trashItems, setTrashItems] = useState<TrashItem[]>([]);
  const [currentTheme, setCurrentTheme] = useState('default');


    // Добавьте эту функцию в начало компонента
const getLessonTitle = (lesson: any, fallback: string = 'Урок'): string => {
  if (typeof lesson === 'string') return lesson;
  if (typeof lesson === 'object' && lesson !== null) {
    if (typeof lesson.title === 'string') return lesson.title;
    if (lesson._id) return `${fallback} ${lesson.order || ''}`.trim();
  }
  return fallback;
};
    // Добавляем состояние для сертификата
  const [userName, setUserName] = useState('Студент');
  const [showCertificateModal, setShowCertificateModal] = useState(false);

   // Функция для скачивания сертификата
  const downloadCertificate = () => {
    if (progress === 100 && course) {
      const doc = generateBeautifulCertificate(course, userName);
      doc.save(`Сертификат_${course.title}_${new Date().toISOString().split('T')[0]}.pdf`);
    }
  };


  // Функция для предпросмотра сертификата
  const previewCertificate = () => {
    if (progress === 100 && course) {
      setShowCertificateModal(true);
    }
  };

  // Модальное окно предпросмотра сертификата
  const renderCertificateModal = () => (
    <AnimatePresence>
      {showCertificateModal && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
          onClick={() => setShowCertificateModal(false)}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="bg-white rounded-2xl p-6 max-w-2xl w-full max-h-[90vh] overflow-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900">Предпросмотр сертификата</h2>
              <button
                onClick={() => setShowCertificateModal(false)}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <FaTimes className="w-5 h-5 text-gray-500" />
              </button>
            </div>

            {/* Предпросмотр сертификата */}
            <div className="border-2 border-blue-200 rounded-xl p-8 bg-gradient-to-br from-blue-50 to-indigo-50 mb-6">
              <div className="text-center space-y-4">
                <div className="text-3xl font-bold text-gray-900 mb-2">СЕРТИФИКАТ</div>
                <div className="text-gray-600">удостоверяет, что</div>
                <div className="text-2xl font-bold text-blue-700 border-b-2 border-blue-200 pb-2 inline-block">
                  {userName}
                </div>
                <div className="text-gray-600">успешно завершил(а) курс</div>
                <div className="text-xl font-bold text-blue-600">{course?.title}</div>
                <div className="text-sm text-gray-500 space-y-1 mt-4">
                  <div>Инструктор: {course?.instructor}</div>
                  <div>Уровень: {course?.level}</div>
                  <div>Категория: {course?.category}</div>
                </div>
                <div className="text-blue-800 font-medium mt-4">
                  Дата завершения: {new Date().toLocaleDateString('ru-RU')}
                </div>
              </div>
            </div>

            <div className="flex gap-3">
              <button
                onClick={downloadCertificate}
                className="flex-1 bg-green-500 text-white py-3 rounded-xl hover:bg-green-600 transition-colors font-medium flex items-center justify-center gap-2"
              >
                <FaDownload className="w-4 h-4" />
                Скачать сертификат
              </button>
              <button
                onClick={() => setShowCertificateModal(false)}
                className="px-6 py-3 border border-gray-300 text-gray-700 rounded-xl hover:bg-gray-50 transition-colors"
              >
                Закрыть
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );



  // Инициализация демо-данных
  useEffect(() => {
    // Демо данные для недавних курсов
    setRecentCourses([
      {
        id: '1',
        title: 'Введение в React',
        progress: 75,
        lastAccessed: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000)
      },
      {
        id: '2',
        title: 'JavaScript для начинающих',
        progress: 100,
        lastAccessed: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000)
      }
    ]);

    // Демо данные для избранных курсов
    setFavoriteCourses([
      {
        id: '3',
        title: 'Продвинутый TypeScript',
        category: 'Программирование',
        addedDate: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
        instructor: 'Алексей Петров'
      },
      {
        id: '4',
        title: 'Дизайн интерфейсов',
        category: 'Дизайн',
        addedDate: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
        instructor: 'Мария Иванова'
      }
    ]);

    // Демо данные для общих курсов
    setSharedCourses([
      {
        id: '5',
        title: 'Командная разработка',
        members: ['Вы', 'Анна', 'Михаил', 'Екатерина'],
        progress: 60,
        lastActivity: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000)
      },
      {
        id: '6',
        title: 'Проект по веб-разработке',
        members: ['Вы', 'Дмитрий', 'Ольга'],
        progress: 30,
        lastActivity: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000)
      }
    ]);

    // Демо данные для рекомендаций
    setRecommendations([
      {
        id: '7',
        title: 'React Hooks глубокое погружение',
        category: 'Программирование',
        similarity: 85,
        instructor: 'Иван Сидоров'
      },
      {
        id: '8',
        title: 'Next.js для производства',
        category: 'Программирование',
        similarity: 78,
        instructor: 'Петр Васильев'
      }
    ]);

    // Демо данные для шаблонов
    setTemplates([
      {
        id: '1',
        name: 'Интерактивный курс',
        category: 'Обучение',
        description: 'Шаблон для создания интерактивных учебных курсов'
      },
      {
        id: '2',
        name: 'Техническая документация',
        category: 'Документация',
        description: 'Структура для технической документации'
      }
    ]);

    // Демо данные для тем
    setThemes([
      {
        id: '1',
        name: 'Светлая',
        colors: {
          primary: '#3B82F6',
          secondary: '#10B981',
          background: '#FFFFFF'
        }
      },
      {
        id: '2',
        name: 'Темная',
        colors: {
          primary: '#8B5CF6',
          secondary: '#06B6D4',
          background: '#1F2937'
        }
      },
      {
        id: '3',
        name: 'Синяя',
        colors: {
          primary: '#1D4ED8',
          secondary: '#0EA5E9',
          background: '#F0F9FF'
        }
      }
    ]);

    // Демо данные для ресурсов
    setResources([
      {
        id: '1',
        title: 'Документация React',
        url: 'https://reactjs.org',
        type: 'website',
        source: 'Официальная документация'
      },
      {
        id: '2',
        title: 'TypeScript Handbook',
        url: 'https://www.typescriptlang.org',
        type: 'document',
        source: 'Официальное руководство'
      }
    ]);

    // Демо данные для корзины
    setTrashItems([
      {
        id: '1',
        title: 'Старый курс по HTML',
        type: 'course',
        deletedDate: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000)
      },
      {
        id: '2',
        title: 'Модуль по CSS Grid',
        type: 'module',
        deletedDate: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000)
      }
    ]);
  }, []);

  // Функции для работы с темами
  const applyTheme = (theme: Theme) => {
    setCurrentTheme(theme.name);
    // Здесь будет логика применения темы к интерфейсу
    console.log(`Применена тема: ${theme.name}`);
  };

  const restoreFromTrash = (itemId: string) => {
    setTrashItems(prev => prev.filter(item => item.id !== itemId));
    // Логика восстановления элемента
  };

  const deletePermanently = (itemId: string) => {
    setTrashItems(prev => prev.filter(item => item.id !== itemId));
    // Логика полного удаления
  };

  const addToFavorites = (courseId: string) => {
    // Логика добавления в избранное
    console.log(`Курс ${courseId} добавлен в избранное`);
  };

  // Получение YouTube ID из URL
  const getYouTubeId = (url: string): string => {
    if (!url) return '';
    
    try {
      let videoId = '';
      
      const regExp = /^.*((youtu.be\/)|(v\/)|(\/u\/\w\/)|(embed\/)|(watch\?))\??v?=?([^#&?]*).*/;
      const match = url.match(regExp);
      
      if (match && match[7] && match[7].length === 11) {
        videoId = match[7];
      } 
      else if (url.includes('youtu.be/')) {
        const shortMatch = url.split('youtu.be/')[1];
        if (shortMatch && shortMatch.length >= 11) {
          videoId = shortMatch.substring(0, 11);
        }
      }
      else if (url.includes('v=')) {
        const paramMatch = url.split('v=')[1];
        if (paramMatch) {
          const ampersandPosition = paramMatch.indexOf('&');
          videoId = ampersandPosition !== -1 ? paramMatch.substring(0, ampersandPosition) : paramMatch;
        }
      }
      
      return videoId;
    } catch (error) {
      console.error('Error extracting YouTube ID:', error);
      return '';
    }
  };

  // Функции получения ВСЕХ контентов
  const getVideoContents = (lesson: Lesson): VideoContentData[] => {
    if (!lesson?.contents || !Array.isArray(lesson.contents)) return [];
    
    const videos = lesson.contents
      .filter(content => content.type === 'video')
      .map(content => {
        const videoData = content.data as VideoContentData;
        
        if (!videoData.type) {
          if (videoData.url.includes('youtube.com') || videoData.url.includes('youtu.be')) {
            videoData.type = 'youtube';
          } else if (videoData.url.startsWith('/uploads/')) {
            videoData.type = 'uploaded';
          } else {
            videoData.type = 'external';
          }
        }
        
        return videoData;
      });
    
    return videos;
  };

  const getAllPresentations = (lesson: Lesson): PresentationContentData[] => {
    if (!lesson?.contents || !Array.isArray(lesson.contents)) return [];
    return lesson.contents
      .filter(content => content.type === 'presentation')
      .map(content => content.data as PresentationContentData);
  };

  const getAllDocuments = (lesson: Lesson): DocumentContentData[] => {
    if (!lesson?.contents || !Array.isArray(lesson.contents)) return [];
    return lesson.contents
      .filter(content => (content.type as string) === 'document') 
      .map(content => content.data as DocumentContentData);
  };

  const getAllImages = (lesson: Lesson): ImageContentData[] => {
    if (!lesson?.contents || !Array.isArray(lesson.contents)) return [];
    
    const images = lesson.contents
      .filter(content => content.type === 'image')
      .map(content => {
        const imageData = content.data as ImageContentData;
        return imageData;
      });
    
    return images;
  };

  // Вспомогательные функции рендеринга
  const renderVideoContent = (videoData: VideoContentData, index: number) => {
    if (!videoData?.url) {
      return (
        <div className="aspect-video bg-gray-800 rounded-xl flex items-center justify-center">
          <p className="text-gray-400">URL видео не указан</p>
        </div>
      );
    }

    let correctedType = videoData.type;
    if (!correctedType || correctedType === 'uploaded') {
      if (videoData.url.includes('youtube.com') || videoData.url.includes('youtu.be')) {
        correctedType = 'youtube';
      }
    }

    const getVideoUrl = (url: string, type: string) => {
      if (type === 'uploaded' && url.startsWith('/uploads/')) {
        return `http://localhost:5000${url}`;
      }
      return url;
    };

    const videoUrl = getVideoUrl(videoData.url, correctedType);

    return (
      <div className="mb-8">
        <div className="flex items-center mb-4">
          <h4 className="text-lg font-semibold text-gray-900 flex items-center">
            <span className="mr-2">🎥</span>
            Видео контент
            {videoData.title && (
              <span className="text-gray-600 ml-2">- {videoData.title}</span>
            )}
          </h4>
          <span className={`ml-3 px-3 py-1 text-xs rounded-full ${correctedType === 'youtube' ? 'bg-red-500/20 text-red-600 border border-red-500/30' : correctedType === 'uploaded' ? 'bg-green-500/20 text-green-600 border border-green-500/30' : 'bg-blue-500/20 text-blue-600 border border-blue-500/30'}`}>
            {correctedType === 'youtube' ? 'YouTube' : correctedType === 'uploaded' ? 'Загруженное' : 'Внешнее'}
          </span>
        </div>

        {correctedType === 'youtube' ? (
          (() => {
            const youtubeId = getYouTubeId(videoData.url);
            
            if (!youtubeId) {
              return (
                <div className="aspect-video bg-gray-800 rounded-xl flex flex-col items-center justify-center p-6">
                  <p className="text-gray-400 mb-2">Не удалось извлечь YouTube ID</p>
                  <p className="text-gray-500 text-sm text-center break-all">{videoData.url}</p>
                </div>
              );
            }
            
            return (
              <div className="relative pt-[56.25%] rounded-xl overflow-hidden shadow-2xl bg-black">
                <iframe
                  src={`https://www.youtube.com/embed/${youtubeId}?rel=0&modestbranding=1&autoplay=0`}
                  className="absolute top-0 left-0 w-full h-full rounded-xl"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  onError={(e) => {
                    setVideoError(`Ошибка загрузки YouTube видео: ${youtubeId}`);
                  }}
                  onLoad={() => {
                    setVideoError(null);
                  }}
                  title={videoData.title || `YouTube видео`}
                />
              </div>
            );
          })()
        ) : correctedType === 'uploaded' ? (
          <div className="relative">
            <video 
              key={`${videoData.url}_${index}`}
              controls 
              className="w-full rounded-xl bg-black shadow-2xl"
              style={{ maxHeight: '70vh' }}
              src={videoUrl}
              onError={(e) => {
                setVideoError(`Ошибка загрузки видео: ${videoUrl}`);
              }}
              onLoadedData={() => {
                setVideoError(null);
              }}
              controlsList="nodownload"
              preload="metadata"
            >
              Ваш браузер не поддерживает видео.
              <a href={videoUrl} download>Скачайте видео</a>
            </video>
          </div>
        ) : (
          <div className="aspect-video bg-gray-800 rounded-xl flex flex-col items-center justify-center p-8">
            <p className="text-gray-400 mb-4 text-lg">Внешнее видео</p>
            <a 
              href={videoData.url} 
              target="_blank" 
              rel="noopener noreferrer"
              className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium shadow-lg"
            >
              Открыть видео в новом окне
            </a>
            <p className="text-sm text-gray-500 mt-4 break-all max-w-full text-center">{videoData.url}</p>
          </div>
        )}
        
        {videoError && (
          <div className="mt-4 p-4 bg-red-500/10 border border-red-500/30 rounded-xl">
            <p className="text-red-600 text-sm font-medium">{videoError}</p>
            <p className="text-red-500 text-xs mt-1">URL: {videoData.url}</p>
            <p className="text-red-500 text-xs">Тип: {correctedType}</p>
          </div>
        )}
      </div>
    );
  };

  const renderImageContent = (imageData: ImageContentData, index: number) => {
    return (
      <div className="mb-8">
        <div className="flex items-center mb-4">
          <h4 className="text-lg font-semibold text-gray-900 flex items-center">
            <span className="mr-2">
              {imageData.displayMode === 'image-only' ? '🖼️' : 
               imageData.displayMode === 'text-only' ? '📝' : '🖼️📝'}
            </span>
            {imageData.displayMode === 'image-only' ? 'Изображение' :
             imageData.displayMode === 'text-only' ? 'Текстовый блок' :
             'Изображение с текстом'}
          </h4>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-xl border border-gray-200">
          {(imageData.displayMode === 'image-only' || imageData.displayMode === 'image-with-text') && imageData?.url && (
            <div className="text-center mb-4">
              <img 
                src={imageData.url.startsWith('/uploads/images/') 
                  ? `http://localhost:5000${imageData.url}`
                  : imageData.url
                }
                alt={imageData.alt || `Изображение ${index + 1}`}
                className="max-w-full h-auto rounded-xl shadow-lg border border-gray-200 mx-auto max-h-96 object-contain bg-white p-2"
                loading="lazy"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.style.display = 'none';
                  const parent = target.parentElement;
                  if (parent) {
                    const errorDiv = document.createElement('div');
                    errorDiv.className = 'text-center p-4 bg-yellow-100 rounded-xl';
                    errorDiv.innerHTML = `
                      <p class="text-yellow-700">Изображение не загружено</p>
                      <p class="text-xs text-yellow-600 mt-2">URL: ${imageData.url}</p>
                    `;
                    parent.appendChild(errorDiv);
                  }
                }}
              />
              
              {imageData.caption && (
                <p className="text-sm text-gray-500 mt-4 font-medium">
                  {imageData.caption}
                </p>
              )}
            </div>
          )}

          {(imageData.displayMode === 'text-only' || imageData.displayMode === 'image-with-text') && imageData.textContent && (
            <div className="prose max-w-none">
              <div className="text-gray-700 leading-relaxed whitespace-pre-wrap">
                {imageData.textContent}
              </div>
            </div>
          )}

          {!imageData.url && !imageData.textContent && (
            <div className="text-center py-8 text-gray-500">
              <p>Контент не добавлен</p>
            </div>
          )}
        </div>
      </div>
    );
  };

  const renderPresentationContent = (presData: PresentationContentData, index: number) => {
    const getPresentationUrl = (url: string) => {
      if (url.startsWith('/uploads/presentations/')) {
        return `http://localhost:5000${url}`;
      }
      return url;
    };

    const getFileTypeIcon = (fileType?: string) => {
      if (!fileType) return '📊';
      if (fileType.includes('pdf')) return '📄';
      if (fileType.includes('powerpoint') || fileType.includes('presentation')) return '📊';
      return '📁';
    };

    const getFileTypeLabel = (fileType?: string) => {
      if (!fileType) return 'Презентация';
      if (fileType.includes('pdf')) return 'PDF';
      if (fileType.includes('powerpoint') || fileType.includes('presentation')) return 'PowerPoint';
      return fileType.split('/')[1]?.toUpperCase() || 'Файл';
    };

    const presentationUrl = getPresentationUrl(presData.url);

    return (
      <div className="p-6 border border-gray-200 rounded-2xl bg-white shadow-lg hover:shadow-xl transition-shadow">
        <div className="flex items-start gap-4">
          <div className="flex-shrink-0 w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-600 rounded-2xl flex items-center justify-center text-white text-2xl shadow-lg">
            {getFileTypeIcon(presData.fileType)}
          </div>
          
          <div className="flex-1 min-w-0">
            <h4 className="font-semibold text-gray-900 text-lg mb-2">
              {presData.title || `Презентация ${index + 1}`}
            </h4>
            
            <div className="flex items-center gap-3 mb-4">
              <span className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-sm font-medium">
                {getFileTypeLabel(presData.fileType)}
              </span>
              {presData.fileName && (
                <span className="text-sm text-gray-500 truncate">
                  {presData.fileName}
                </span>
              )}
            </div>

            <div className="flex gap-3">
              <a 
                href={presentationUrl}
                target="_blank" 
                rel="noopener noreferrer" 
                className="px-6 py-3 bg-purple-600 text-white rounded-xl hover:bg-purple-700 transition-all duration-200 font-medium shadow-md flex items-center gap-2"
              >
                <span>👁️</span>
                Открыть презентацию
              </a>
              
              <a 
                href={presentationUrl}
                download
                className="px-6 py-3 bg-gray-200 text-gray-700 rounded-xl hover:bg-gray-300 transition-all duration-200 font-medium shadow-md flex items-center gap-2"
              >
                <span>📥</span>
                Скачать
              </a>
            </div>
          </div>
        </div>
        
        {presData.fileType?.includes('pdf') && (
          <div className="mt-4">
            <div className="aspect-video bg-gray-100 rounded-xl border border-gray-300 overflow-hidden">
              <iframe
                src={`${presentationUrl}#view=fitH`}
                className="w-full h-full"
                title={`Preview: ${presData.title || 'Презентация'}`}
              />
            </div>
            <p className="text-xs text-gray-500 mt-2 text-center">
              Предпросмотр PDF (для полного просмотра нажмите "Открыть презентацию")
            </p>
          </div>
        )}
      </div>
    );
  };

  const renderDocumentContent = (docData: DocumentContentData, index: number) => {
    const getDocumentUrl = (url: string) => {
      if (url.startsWith('/uploads/documents/')) {
        return `http://localhost:5000${url}`;
      }
      return url;
    };

    const getFileIcon = (fileType?: string) => {
      if (fileType === 'pdf') return '📄';
      if (fileType === 'doc' || fileType === 'docx') return '📝';
      return '📎';
    };

    const getFileTypeLabel = (fileType?: string) => {
      if (fileType === 'pdf') return 'PDF';
      if (fileType === 'doc') return 'Word DOC';
      if (fileType === 'docx') return 'Word DOCX';
      return 'Документ';
    };

    const documentUrl = getDocumentUrl(docData.url);

    return (
      <div className="mb-8">
        <div className="flex items-center mb-4">
          <h4 className="text-lg font-semibold text-gray-900 flex items-center">
            <span className="mr-2">{getFileIcon(docData.fileType)}</span>
            Документ
            {docData.title && (
              <span className="text-gray-600 ml-2">- {docData.title}</span>
            )}
          </h4>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-xl border border-gray-200">
          <div className="flex items-start gap-4">
            <div className="flex-shrink-0 w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center text-white text-2xl shadow-lg">
              {getFileIcon(docData.fileType)}
            </div>
            
            <div className="flex-1 min-w-0">
              <h4 className="font-semibold text-gray-900 text-lg mb-2">
                {docData.title || `Документ ${index + 1}`}
              </h4>
              
              <div className="flex items-center gap-3 mb-4">
                <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium">
                  {getFileTypeLabel(docData.fileType)}
                </span>
                {docData.fileSize && (
                  <span className="text-sm text-gray-500">
                    {docData.fileSize}
                  </span>
                )}
                {docData.fileName && (
                  <span className="text-sm text-gray-500 truncate">
                    {docData.fileName}
                  </span>
                )}
              </div>

              <div className="flex gap-3">
                <a 
                  href={documentUrl}
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="px-6 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-all duration-200 font-medium shadow-md flex items-center gap-2"
                >
                  <span>👁️</span>
                  Открыть документ
                </a>
                
                <a 
                  href={documentUrl}
                  download
                  className="px-6 py-3 bg-gray-200 text-gray-700 rounded-xl hover:bg-gray-300 transition-all duration-200 font-medium shadow-md flex items-center gap-2"
                >
                  <span>📥</span>
                  Скачать
                </a>
              </div>
            </div>
          </div>
          
          {docData.fileType === 'pdf' && (
            <div className="mt-4">
              <div className="aspect-video bg-gray-100 rounded-xl border border-gray-300 overflow-hidden">
                <iframe
                  src={`${documentUrl}#view=fitH`}
                  className="w-full h-full"
                  title={`Preview: ${docData.title || 'Документ'}`}
                />
              </div>
              <p className="text-xs text-gray-500 mt-2 text-center">
                Предпросмотр PDF (для полного просмотра нажмите "Открыть документ")
              </p>
            </div>
          )}
        </div>
      </div>
    );
  };

    // Обновляем функцию generateCertificate
  const generateCertificate = () => {
    if (progress === 100 && course) {
      const doc = generateBeautifulCertificate(course, userName);
      doc.save(`Сертификат_${course.title}_${new Date().toISOString().split('T')[0]}.pdf`);
    }
  };

  // Функции для чата
  const scrollToBottom = () => {
    chatMessagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [chatMessages]);

  const handleSendMessage = async () => {
    if (!chatInput.trim()) return;

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      content: chatInput,
      timestamp: new Date(),
    };

    setChatMessages(prev => [...prev, userMessage]);
    setChatInput('');
    setIsAiThinking(true);

    // Имитация ответа ИИ
    setTimeout(() => {
      const aiResponse: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: getAiResponse(chatInput, currentLesson),
        timestamp: new Date(),
      };
      setChatMessages(prev => [...prev, aiResponse]);
      setIsAiThinking(false);
    }, 1500);
  };

  const getAiResponse = (question: string, lesson: Lesson): string => {
    const responses = [
      `Отличный вопрос по теме "${lesson.title}"! Основная идея этого урока заключается в...`,
      `В контексте урока "${lesson.title}", можно сказать, что...`,
      `Этот вопрос хорошо освещается в текущем материале. Ключевые моменты:...`,
      `На основе содержания этого урока, я могу объяснить, что...`,
      `В уроке "${lesson.title}" рассматриваются именно такие вопросы. Основные выводы:...`
    ];
    
    return responses[Math.floor(Math.random() * responses.length)];
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const copyMessage = (content: string) => {
    navigator.clipboard.writeText(content);
  };

  const toggleChat = () => {
    setIsChatOpen(!isChatOpen);
  };

  // Загрузка курса
  useEffect(() => {
    const fetchCourse = async () => {
      try {
        const response = await fetch(`http://localhost:5000/api/courses/${slug}`);
        if (!response.ok) throw new Error('Курс не найден');
        const courseData = await response.json();
        console.log('Course data:', courseData); // Для отладки
        console.log('Raw course data:', courseData); // Проверьте структуру
        console.log('First module lessons:', courseData.modules?.[0]?.lessons); // Проверьте структуру уроков

        if (!courseData.modules || !Array.isArray(courseData.modules) || courseData.modules.length === 0) {
          throw new Error('Курс не содержит модулей');
        }
          
       const processedCourse = {
        ...courseData,
        modules: courseData.modules.map((module: Module) => ({
          ...module,
          lessons: module.lessons.map((lesson: any) => {
            // Убедитесь, что lesson - это объект с правильными полями
            if (typeof lesson !== 'object' || lesson === null) {
              console.warn('Invalid lesson structure:', lesson);
              return {
                title: 'Неверная структура урока',
                order: 0,
                duration: 0,
                contents: []
              };
            }
            
            return {
              title: typeof lesson.title === 'string' ? lesson.title : `Урок ${lesson.order || 0}`,
              order: lesson.order || 0,
              duration: lesson.duration || 0,
              contents: lesson.contents || []
            };
          })
        }))
      };

        setCourse(processedCourse);

        const savedCompleted = localStorage.getItem(`completedLessons_${slug}`);
        if (savedCompleted) {
          setCompletedLessons(JSON.parse(savedCompleted));
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Ошибка загрузки курса');
      } finally {
        setLoading(false);
      }
    };
    fetchCourse();
  }, [slug]);

  // Сохранение прогресса
  useEffect(() => {
    if (course) {
      localStorage.setItem(`completedLessons_${slug}`, JSON.stringify(completedLessons));
    }
  }, [completedLessons, course, slug]);

  const filteredModules = useMemo(() => {
    if (!course || !searchQuery) return course ? course.modules : [];
    return course.modules
      .map((module) => ({
        ...module,
        lessons: module.lessons
          .filter((lesson) =>
            lesson.title && typeof lesson.title === 'string' && lesson.title.toLowerCase().includes(searchQuery.toLowerCase())
          )
      }))
      .filter((module) => module.lessons.length > 0);
  }, [searchQuery, course]);

  const validSelectedModule = Math.min(selectedModule, (course?.modules.length || 1) - 1);
  const currentModule = course?.modules[validSelectedModule] || { title: '', lessons: [], duration: '' };
  const validSelectedLesson = Math.min(selectedLesson, currentModule.lessons.length - 1);
  const currentLesson = currentModule.lessons[validSelectedLesson] || { 
    title: '', 
    order: 0, 
    duration: 0, 
    contents: [] 
  };

  const totalLessons = course?.modules.reduce((acc, mod) => acc + mod.lessons.length, 0) || 0;
  const completedCount = Object.keys(completedLessons).length;
  const progress = totalLessons > 0 ? (completedCount / totalLessons) * 100 : 0;

  const goToNextLesson = () => {
    if (validSelectedLesson < currentModule.lessons.length - 1) {
      setSelectedLesson(validSelectedLesson + 1);
      setVideoError(null);
    } else if (validSelectedModule < (course?.modules.length || 0) - 1) {
      setSelectedModule(validSelectedModule + 1);
      setSelectedLesson(0);
      setVideoError(null);
    }
  };

  const goToPrevLesson = () => {
    if (validSelectedLesson > 0) {
      setSelectedLesson(validSelectedLesson - 1);
      setVideoError(null);
    } else if (validSelectedModule > 0) {
      const prevModule = course?.modules[validSelectedModule - 1];
      setSelectedModule(validSelectedModule - 1);
      setSelectedLesson((prevModule?.lessons.length || 1) - 1);
      setVideoError(null);
    }
  };

  // Получаем ВСЕ контенты для текущего урока
  const videoContents = getVideoContents(currentLesson);
  const presentations = getAllPresentations(currentLesson);
  const imageContents = getAllImages(currentLesson);
  const documents = getAllDocuments(currentLesson);

  // Рендер контента для разных вкладок
  const renderTabContent = () => {
    switch (activeTab) {
      case 'recently':
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-900">Недавно просмотренные курсы</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {recentCourses.map(course => (
                <div key={course.id} className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-lg transition-shadow">
                  <div className="flex items-start justify-between mb-4">
                    <h3 className="font-semibold text-lg text-gray-900">{course.title}</h3>
                    <span className="text-sm text-gray-500">
                      {course.lastAccessed.toLocaleDateString()}
                    </span>
                  </div>
                  <div className="mb-4">
                    <div className="flex justify-between text-sm text-gray-600 mb-2">
                      <span>Прогресс</span>
                      <span>{course.progress}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-green-500 h-2 rounded-full transition-all duration-300"
                        style={{ width: `${course.progress}%` }}
                      ></div>
                    </div>
                  </div>
                  <button 
                    onClick={() => console.log(`Продолжить курс: ${course.title}`)}
                    className="w-full py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
                  >
                    Продолжить обучение
                  </button>
                </div>
              ))}
            </div>
          </div>
        );

      case 'progress':
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-900">Мой прогресс</h2>
            {course && (
              <div className="bg-white rounded-xl border border-gray-200 p-6">
                <h3 className="font-semibold text-lg text-gray-900 mb-4">{course.title}</h3>
                <div className="mb-4">
                {progress === 100 && (
                    <button
                      onClick={previewCertificate}
                      className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-lg hover:from-green-600 hover:to-emerald-700 transition-all shadow-md font-medium"
                    >
                      <FaCertificate className="w-4 h-4" />
                      <span>Получить сертификат</span>
                    </button>
                  )}
                  <div className="flex justify-between text-sm text-gray-600 mb-2">
                    <span>Общий прогресс</span>
                    <span>{Math.round(progress)}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3">
                    <div 
                      className="bg-green-500 h-3 rounded-full transition-all duration-300"
                      style={{ width: `${progress}%` }}
                    ></div>
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                  <div className="text-center p-3 bg-blue-50 rounded-lg">
                    <div className="font-semibold text-blue-700">{completedCount}</div>
                    <div className="text-gray-600">Пройдено уроков</div>
                  </div>
                  <div className="text-center p-3 bg-green-50 rounded-lg">
                    <div className="font-semibold text-green-700">{totalLessons - completedCount}</div>
                    <div className="text-gray-600">Осталось уроков</div>
                  </div>
                  <div className="text-center p-3 bg-purple-50 rounded-lg">
                    <div className="font-semibold text-purple-700">{course.modules.length}</div>
                    <div className="text-gray-600">Всего модулей</div>
                  </div>
                </div>

                  {/* Баннер завершения курса */}
                {progress === 100 && (
                  <div className="mt-6 p-4 bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200 rounded-xl">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center text-white">
                        <FaCertificate className="w-6 h-6" />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-semibold text-green-800 text-lg">Поздравляем! Курс завершен 🎉</h4>
                        <p className="text-green-700 text-sm">
                          Вы успешно завершили все уроки курса. Скачайте сертификат о прохождении.
                        </p>
                      </div>
                      <button
                        onClick={previewCertificate}
                        className="px-6 py-3 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors font-medium flex items-center gap-2"
                      >
                        <FaDownload className="w-4 h-4" />
                        Сертификат
                      </button>
                    </div>
                  </div>
                )}

              </div>
            )}
          </div>
        );

      case 'favorites':
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-900">Избранные курсы</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {favoriteCourses.map(course => (
                <div key={course.id} className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-lg transition-shadow">
                  <div className="flex items-start justify-between mb-3">
                    <h3 className="font-semibold text-lg text-gray-900">{course.title}</h3>
                    <button 
                      onClick={() => console.log(`Удалить из избранного: ${course.title}`)}
                      className="text-yellow-500 hover:text-yellow-600"
                    >
                      <FaStar className="w-5 h-5" />
                    </button>
                  </div>
                  <div className="text-sm text-gray-600 mb-2">
                    <span className="font-medium">Категория:</span> {course.category}
                  </div>
                  <div className="text-sm text-gray-600 mb-4">
                    <span className="font-medium">Автор:</span> {course.instructor}
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-500">
                      Добавлено: {course.addedDate.toLocaleDateString()}
                    </span>
                    <button 
                      onClick={() => console.log(`Перейти к курсу: ${course.title}`)}
                      className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors text-sm"
                    >
                      Перейти
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      case 'shared':
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-900">Общие курсы</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {sharedCourses.map(course => (
                <div key={course.id} className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-lg transition-shadow">
                  <h3 className="font-semibold text-lg text-gray-900 mb-3">{course.title}</h3>
                  <div className="mb-4">
                    <div className="flex justify-between text-sm text-gray-600 mb-2">
                      <span>Прогресс команды</span>
                      <span>{course.progress}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-blue-500 h-2 rounded-full transition-all duration-300"
                        style={{ width: `${course.progress}%` }}
                      ></div>
                    </div>
                  </div>
                  <div className="mb-4">
                    <div className="text-sm text-gray-600 mb-2">Участники:</div>
                    <div className="flex flex-wrap gap-2">
                      {course.members.map((member, index) => (
                        <span 
                          key={index}
                          className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm"
                        >
                          {member}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-500">
                      Активность: {course.lastActivity.toLocaleDateString()}
                    </span>
                    <button 
                      onClick={() => console.log(`Присоединиться к обсуждению: ${course.title}`)}
                      className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors text-sm"
                    >
                      Обсудить
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      case 'recommendations':
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-900">Рекомендации</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {recommendations.map(rec => (
                <div key={rec.id} className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-lg transition-shadow">
                  <div className="flex items-start justify-between mb-3">
                    <h3 className="font-semibold text-lg text-gray-900">{rec.title}</h3>
                    <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-medium">
                      {rec.similarity}% совпадение
                    </span>
                  </div>
                  <div className="text-sm text-gray-600 mb-2">
                    <span className="font-medium">Категория:</span> {rec.category}
                  </div>
                  <div className="text-sm text-gray-600 mb-4">
                    <span className="font-medium">Автор:</span> {rec.instructor}
                  </div>
                  <div className="flex justify-between items-center">
                    <button 
                      onClick={() => console.log(`Добавить в избранное: ${rec.title}`)}
                      className="flex items-center gap-2 text-gray-600 hover:text-yellow-500 transition-colors"
                    >
                      <FaRegStar className="w-4 h-4" />
                      <span className="text-sm">В избранное</span>
                    </button>
                    <button 
                      onClick={() => console.log(`Посмотреть курс: ${rec.title}`)}
                      className="px-4 py-2 bg-purple-500 text-white rounded-lg hover:bg-purple-600 transition-colors text-sm"
                    >
                      Посмотреть
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      case 'templates':
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-900">Шаблоны курсов</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {templates.map(template => (
                <div key={template.id} className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-lg transition-shadow">
                  <h3 className="font-semibold text-lg text-gray-900 mb-2">{template.name}</h3>
                  <div className="mb-4">
                    <span className="px-2 py-1 bg-gray-100 text-gray-700 rounded-full text-xs font-medium">
                      {template.category}
                    </span>
                  </div>
                  <p className="text-gray-600 text-sm mb-4">{template.description}</p>
                  <div className="flex gap-3">
                    <button 
                      onClick={() => console.log(`Использовать шаблон: ${template.name}`)}
                      className="flex-1 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors text-sm"
                    >
                      Использовать
                    </button>
                    <button 
                      onClick={() => console.log(`Предпросмотр шаблона: ${template.name}`)}
                      className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors text-sm"
                    >
                      <FaEye className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      case 'themes':
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-900">Темы оформления</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {themes.map(theme => (
                <div 
                  key={theme.id} 
                  className={`bg-white rounded-xl border-2 p-6 hover:shadow-lg transition-all cursor-pointer ${
                    currentTheme === theme.name ? 'border-blue-500' : 'border-gray-200'
                  }`}
                  onClick={() => applyTheme(theme)}
                >
                  <div 
                    className="w-full h-20 rounded-lg mb-4"
                    style={{ 
                      background: `linear-gradient(135deg, ${theme.colors.primary}, ${theme.colors.secondary})` 
                    }}
                  ></div>
                  <h3 className="font-semibold text-lg text-gray-900 mb-2">{theme.name}</h3>
                  <div className="flex gap-2 mb-3">
                    <div 
                      className="w-6 h-6 rounded-full border border-gray-300"
                      style={{ backgroundColor: theme.colors.primary }}
                    ></div>
                    <div 
                      className="w-6 h-6 rounded-full border border-gray-300"
                      style={{ backgroundColor: theme.colors.secondary }}
                    ></div>
                    <div 
                      className="w-6 h-6 rounded-full border border-gray-300"
                      style={{ backgroundColor: theme.colors.background }}
                    ></div>
                  </div>
                  <button 
                    className={`w-full py-2 rounded-lg text-sm font-medium transition-colors ${
                      currentTheme === theme.name 
                        ? 'bg-blue-500 text-white' 
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {currentTheme === theme.name ? 'Текущая тема' : 'Применить'}
                  </button>
                </div>
              ))}
            </div>
          </div>
        );

      case 'resources':
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-900">Полезные ресурсы</h2>
            <div className="grid grid-cols-1 gap-4">
              {resources.map(resource => (
                <div key={resource.id} className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-lg transition-shadow">
                  <div className="flex items-start justify-between mb-3">
                    <h3 className="font-semibold text-lg text-gray-900">{resource.title}</h3>
                    <span className="px-2 py-1 bg-gray-100 text-gray-700 rounded-full text-xs font-medium capitalize">
                      {resource.type}
                    </span>
                  </div>
                  <div className="text-sm text-gray-600 mb-2">
                    <span className="font-medium">Источник:</span> {resource.source}
                  </div>
                  <div className="text-sm text-gray-500 mb-4 break-all">
                    {resource.url}
                  </div>
                  <div className="flex gap-3">
                    <a 
                      href={resource.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors text-sm text-center"
                    >
                      Перейти к ресурсу
                    </a>
                    <button 
                      onClick={() => console.log(`Сохранить ресурс: ${resource.title}`)}
                      className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors text-sm"
                    >
                      <FaDownload className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      case 'trash':
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-900">Корзина</h2>
            <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4 mb-6">
              <div className="flex items-center gap-3">
                <FaTrash className="text-yellow-600 w-5 h-5" />
                <div>
                  <h3 className="font-semibold text-yellow-800">Элементы в корзине</h3>
                  <p className="text-yellow-700 text-sm">
                    Удаленные элементы хранятся в корзине 30 дней, после чего будут удалены навсегда.
                  </p>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-1 gap-4">
              {trashItems.map(item => (
                <div key={item.id} className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-lg transition-shadow">
                  <div className="flex items-start justify-between mb-3">
                    <h3 className="font-semibold text-lg text-gray-900">{item.title}</h3>
                    <span className="px-2 py-1 bg-gray-100 text-gray-700 rounded-full text-xs font-medium capitalize">
                      {item.type}
                    </span>
                  </div>
                  <div className="text-sm text-gray-600 mb-4">
                    Удалено: {item.deletedDate.toLocaleDateString()}
                  </div>
                  <div className="flex gap-3">
                    <button 
                      onClick={() => restoreFromTrash(item.id)}
                      className="flex-1 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors text-sm"
                    >
                      Восстановить
                    </button>
                    <button 
                      onClick={() => deletePermanently(item.id)}
                      className="flex-1 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors text-sm"
                    >
                      Удалить навсегда
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      default:
        return renderModuleCards();
    }
  };

  // Боковая панель в стиле Gamma - скрывается в режиме модуля
  const renderGammaSidebar = () => (
    <aside className={`bg-white border-r border-gray-200 flex flex-col h-full flex-shrink-0 transition-all duration-300 ${
      viewMode === 'module' ? 'w-0 opacity-0' : 'w-72 opacity-100'
    }`}>
      {viewMode === 'overview' && (
        <>
          <div className="p-4 border-b border-gray-200">
            <div className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-50 cursor-pointer">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-medium">
                L
              </div>
              <div className="flex-1">
                <div className="font-medium text-sm">Learning Platform</div>
                <div className="text-xs text-gray-500">PRO</div>
              </div>
              <FaChevronRight className="w-3 h-3 text-gray-400" />
            </div>
          </div>

          <div className="p-3">
            <div className="relative">
              <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Поиск по курсу"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-12 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-gray-400">⌘K</span>
            </div>
          </div>

          <nav className="flex-1 overflow-y-auto px-3 py-2">
            <div className="space-y-1">
              <div 
                onClick={() => {
                  setActiveTab('all');
                  setViewMode('overview');
                }}
                className={`flex items-center gap-3 px-3 py-2 rounded-lg cursor-pointer text-sm transition-colors ${
                  activeTab === 'all' 
                    ? 'bg-blue-50 text-blue-700 font-medium' 
                    : 'text-gray-700 hover:bg-gray-50'
                }`}
              >
                <FaBookOpen className="w-4 h-4" />
                <span>Все модули</span>
              </div>
              <div 
                onClick={() => setActiveTab('shared')}
                className={`flex items-center gap-3 px-3 py-2 rounded-lg cursor-pointer text-sm transition-colors ${
                  activeTab === 'shared' 
                    ? 'bg-blue-50 text-blue-700 font-medium' 
                    : 'text-gray-700 hover:bg-gray-50'
                }`}
              >
                <FaUsers className="w-4 h-4" />
                <span>Общие курсы</span>
              </div>
              <div 
                onClick={() => console.log('Публичные курсы')}
                className="flex items-center gap-3 px-3 py-2 text-gray-700 hover:bg-gray-50 rounded-lg cursor-pointer text-sm"
              >
                <FaGlobe className="w-4 h-4" />
                <span>Публичные</span>
              </div>
              <div 
                onClick={() => setActiveTab('recommendations')}
                className={`flex items-center gap-3 px-3 py-2 rounded-lg cursor-pointer text-sm transition-colors ${
                  activeTab === 'recommendations' 
                    ? 'bg-blue-50 text-blue-700 font-medium' 
                    : 'text-gray-700 hover:bg-gray-50'
                }`}
              >
                <FaMagic className="w-4 h-4" />
                <span>Рекомендации</span>
              </div>
            </div>

            <div className="mt-6 mb-2">
              <div className="flex items-center justify-between px-3 py-2">
                <span className="text-xs font-medium text-gray-500 uppercase">Категории</span>
                <button className="w-5 h-5 flex items-center justify-center text-gray-400 hover:text-gray-600">
                  <FaPlus className="w-3 h-3" />
                </button>
              </div>
              <div className="px-3 py-4 text-xs text-gray-500 bg-gray-50 rounded-lg mt-2">
                <p className="mb-2">Сортируйте курсы по темам и интересам</p>
                <button className="text-blue-600 hover:text-blue-700 font-medium">Создать категорию</button>
              </div>
            </div>

            <div className="mt-6 space-y-1">
              <div 
                onClick={() => setActiveTab('templates')}
                className={`flex items-center gap-3 px-3 py-2 rounded-lg cursor-pointer text-sm transition-colors ${
                  activeTab === 'templates' 
                    ? 'bg-blue-50 text-blue-700 font-medium' 
                    : 'text-gray-700 hover:bg-gray-50'
                }`}
              >
                <FaLayerGroup className="w-4 h-4" />
                <span>Шаблоны</span>
              </div>
              <div 
                onClick={() => setActiveTab('themes')}
                className={`flex items-center gap-3 px-3 py-2 rounded-lg cursor-pointer text-sm transition-colors ${
                  activeTab === 'themes' 
                    ? 'bg-blue-50 text-blue-700 font-medium' 
                    : 'text-gray-700 hover:bg-gray-50'
                }`}
              >
                <FaPalette className="w-4 h-4" />
                <span>Темы</span>
              </div>
              <div 
                onClick={() => setActiveTab('resources')}
                className={`flex items-center gap-3 px-3 py-2 rounded-lg cursor-pointer text-sm transition-colors ${
                  activeTab === 'resources' 
                    ? 'bg-blue-50 text-blue-700 font-medium' 
                    : 'text-gray-700 hover:bg-gray-50'
                }`}
              >
                <FaFont className="w-4 h-4" />
                <span>Ресурсы</span>
              </div>
              <div 
                onClick={() => setActiveTab('trash')}
                className={`flex items-center gap-3 px-3 py-2 rounded-lg cursor-pointer text-sm transition-colors ${
                  activeTab === 'trash' 
                    ? 'bg-blue-50 text-blue-700 font-medium' 
                    : 'text-gray-700 hover:bg-gray-50'
                }`}
              >
                <FaTrash className="w-4 h-4" />
                <span>Корзина</span>
              </div>
            </div>
          </nav>

          <div className="border-t border-gray-200 p-3 space-y-1">
            <div className="flex items-center gap-3 px-3 py-2 text-gray-700 hover:bg-gray-50 rounded-lg cursor-pointer text-sm">
              <FaCog className="w-4 h-4" />
              <span>Настройки</span>
            </div>
            <div className="flex items-center gap-3 px-3 py-2 text-gray-700 hover:bg-gray-50 rounded-lg cursor-pointer text-sm">
              <FaComment className="w-4 h-4" />
              <span>Поддержка</span>
            </div>
          </div>
        </>
      )}
    </aside>
  );

  // Хедер в стиле Gamma
  const renderGammaHeader = () => (
    <header className="bg-white border-b border-gray-200 px-6 py-4 flex-shrink-0">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <FaBookOpen className="w-5 h-5 text-gray-700" />
          <h1 className="text-xl font-semibold text-gray-900">
            {activeTab === 'all' ? course?.title : 
             activeTab === 'recently' ? 'Недавние курсы' :
             activeTab === 'progress' ? 'Мой прогресс' :
             activeTab === 'favorites' ? 'Избранные курсы' :
             activeTab === 'shared' ? 'Общие курсы' :
             activeTab === 'recommendations' ? 'Рекомендации' :
             activeTab === 'templates' ? 'Шаблоны курсов' :
             activeTab === 'themes' ? 'Темы оформления' :
             activeTab === 'resources' ? 'Ресурсы' :
             activeTab === 'trash' ? 'Корзина' : course?.title}
          </h1>
        </div>
        <div className="flex items-center gap-3">
      {/* Кнопка сертификата - показываем только если курс завершен */}
          {progress === 100 && (
            <button
              onClick={previewCertificate}
              className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-xl hover:from-green-600 hover:to-emerald-700 transition-all shadow-lg font-medium"
            >
              <FaCertificate className="w-4 h-4" />
              <span>Сертификат</span>
            </button>
          )}
          <button className="flex items-center gap-2 px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 rounded-lg">
            <FaMagic className="w-4 h-4" />
            <span>AI Ассистент</span>
          </button>
          <button className="flex items-center gap-2 px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 rounded-lg">
            <FaMagic className="w-4 h-4" />
            <span>{Math.round(progress)}% завершено</span>
          </button>
          <button className="relative p-2 hover:bg-gray-50 rounded-lg">
            <div className="w-2 h-2 bg-green-500 rounded-full absolute top-1 right-1"></div>
            <div className="w-5 h-5 bg-gray-200 rounded"></div>
          </button>
          <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full cursor-pointer flex items-center justify-center text-white text-sm font-medium">
            U
          </div>
        </div>
      </div>
    </header>
  );

  const handleNewCourse = () => {
  router.push('/courses/create');
};

  // Табы навигации в стиле Gamma
  const renderNavigationTabs = () => (
    <div className="bg-white border-b border-gray-200 px-6 py-4 flex-shrink-0">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setActiveTab('all')}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              activeTab === 'all'
                ? 'bg-gray-100 text-gray-900'
                : 'text-gray-600 hover:bg-gray-50'
            }`}
          >
            <FaBookOpen className="w-4 h-4" />
            <span>Все модули</span>
          </button>
          <button
            onClick={() => setActiveTab('recently')}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              activeTab === 'recently'
                ? 'bg-blue-50 text-blue-700'
                : 'text-gray-600 hover:bg-gray-50'
            }`}
          >
            <FaClock className="w-4 h-4" />
            <span>Недавние</span>
          </button>
          <button
            onClick={() => setActiveTab('progress')}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              activeTab === 'progress'
                ? 'bg-gray-100 text-gray-900'
                : 'text-gray-600 hover:bg-gray-50'
            }`}
          >
            <FaUser className="w-4 h-4" />
            <span>Мой прогресс</span>
          </button>
          <button
            onClick={() => setActiveTab('favorites')}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              activeTab === 'favorites'
                ? 'bg-gray-100 text-gray-900'
                : 'text-gray-600 hover:bg-gray-50'
            }`}
          >
            <FaStar className="w-4 h-4" />
            <span>Избранное</span>
          </button>
        </div>

        <div className="flex items-center gap-2">
          <button className="p-2 hover:bg-gray-50 rounded-lg transition-colors">
            <FaEllipsisV className="w-4 h-4 text-gray-600" />
          </button>
        </div>
      </div>
    </div>
  );

  // Рендер карточек модулей в стиле Gamma
  const renderModuleCards = () => (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">{course?.title}</h1>
          <p className="text-gray-600">{course?.description}</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="text-right">
            <div className="text-2xl font-bold text-gray-900">{Math.round(progress)}%</div>
            <div className="text-sm text-gray-500">Общий прогресс</div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {course?.modules.map((module: Module, moduleIndex: number) => {
          const moduleProgress = module.lessons.length > 0 ? 
            (module.lessons.filter((_, i) => completedLessons[`${moduleIndex}_${i}`]).length / module.lessons.length) * 100 : 0;
          
          return (
            <motion.div
              key={moduleIndex}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: moduleIndex * 0.1 }}
              className="bg-white border border-gray-200 rounded-xl overflow-hidden hover:shadow-lg transition-all duration-300 cursor-pointer group"
              onClick={() => {
                setSelectedModule(moduleIndex);
                setSelectedLesson(0);
                setViewMode('module');
              }}
            >
              <div className="aspect-video bg-gradient-to-br from-blue-50 to-purple-50 flex items-center justify-center relative">
                <div className="text-6xl font-bold text-blue-200">M{moduleIndex + 1}</div>
                <div className="absolute top-3 right-3">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    moduleProgress === 100 
                      ? 'bg-green-100 text-green-700' 
                      : 'bg-blue-100 text-blue-700'
                  }`}>
                    {moduleProgress === 100 ? 'Завершено' : `${Math.round(moduleProgress)}%`}
                  </span>
                </div>
              </div>
              
              <div className="p-5">
                <div className="flex items-start justify-between mb-3">
                  <h3 className="text-lg font-semibold text-gray-900 group-hover:text-blue-600 transition-colors line-clamp-2 flex-1">
                    {module.title}
                  </h3>
                  <button className="opacity-0 group-hover:opacity-100 p-1 hover:bg-gray-100 rounded transition-opacity ml-2">
                    <FaEllipsisV className="text-gray-400 w-4 h-4" />
                  </button>
                </div>
                
                <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                  <span className="flex items-center gap-1">
                    <FaBookOpen className="w-3 h-3" />
                    {module.lessons.length} уроков
                  </span>
                  <span className="flex items-center gap-1">
                    <FaClock className="w-3 h-3" />
                    {module.duration}
                  </span>
                </div>
                
                <div className="space-y-2">
                  <div className="flex justify-between text-xs text-gray-500">
                    <span>Прогресс модуля</span>
                    <span>{Math.round(moduleProgress)}%</span>
                  </div>
                  <div className="w-full bg-gray-100 rounded-full h-2">
                    <div 
                      className="bg-gradient-to-r from-green-500 to-blue-500 h-2 rounded-full transition-all duration-500" 
                      style={{ width: `${moduleProgress}%` }}
                    />
                  </div>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );

  // Рендер сайдбара модуля в стиле Gamma
const renderModuleSidebar = () => (
  <div className={`bg-white border-r border-gray-200 h-full overflow-y-auto transition-all duration-300 flex-shrink-0 ${
    sidebarCollapsed ? 'w-20' : 'w-80'
  }`}>
    {!sidebarCollapsed ? (
      <div className="p-6">
        <div className="flex items-center justify-between mb-6">
          <button
            onClick={() => setViewMode('overview')}
            className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors font-medium px-3 py-2 rounded-lg hover:bg-gray-50"
          >
            <FaChevronLeft className="w-4 h-4" />
            <span>Все модули</span>
          </button>
          <button
            onClick={() => setSidebarCollapsed(true)}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <FaChevronLeft className="text-gray-400 w-4 h-4" />
          </button>
        </div>
        
        <div className="mb-6 p-4 bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl border border-blue-100">
          <h2 className="text-xl font-bold text-gray-900 mb-2 line-clamp-2">{currentModule.title}</h2>
          <div className="flex items-center gap-4 text-sm text-gray-600">
            <span className="flex items-center gap-1">
              <FaBookOpen className="w-3 h-3" />
              {currentModule.lessons.length} уроков
            </span>
            <span className="flex items-center gap-1">
              <FaClock className="w-3 h-3" />
              {currentModule.duration}
            </span>
          </div>
          <div className="mt-3">
            <div className="flex justify-between text-xs text-gray-500 mb-1">
              <span>Прогресс модуля</span>
              <span>{Math.round((currentModule.lessons.filter((_, i) => completedLessons[`${validSelectedModule}_${i}`]).length / currentModule.lessons.length) * 100)}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className="bg-gradient-to-r from-green-500 to-blue-500 h-2 rounded-full transition-all duration-500" 
                style={{ 
                  width: `${(currentModule.lessons.filter((_, i) => completedLessons[`${validSelectedModule}_${i}`]).length / currentModule.lessons.length) * 100}%` 
                }}
              />
            </div>
          </div>
        </div>

        <nav className="space-y-2">
          {currentModule.lessons.map((lesson: Lesson, lessonIndex: number) => {
              console.log('Lesson data:', lesson); // Для отладки
            const isCompleted = completedLessons[`${validSelectedModule}_${lessonIndex}`];
            const isActive = validSelectedLesson === lessonIndex;

             // Извлекаем title безопасно
           const lessonTitle = getLessonTitle(lesson, `Урок ${lessonIndex + 1}`);
            
            return (
              <div
                key={lessonIndex}
                className={`group relative p-4 rounded-xl cursor-pointer transition-all duration-200 border ${
                  isActive 
                    ? 'bg-blue-50 border-blue-200 shadow-sm' 
                    : 'hover:bg-gray-50 border-transparent hover:border-gray-200'
                } ${isCompleted ? 'pr-12' : ''}`}
                onClick={() => setSelectedLesson(lessonIndex)}
              >
                <div className="flex items-start gap-3">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 transition-all ${
                    isActive 
                      ? 'bg-blue-500 text-white shadow-md' 
                      : isCompleted 
                        ? 'bg-green-100 text-green-600' 
                        : 'bg-gray-100 text-gray-600 group-hover:bg-gray-200'
                  }`}>
                    {isCompleted ? (
                      <FaCheck className="text-sm" />
                    ) : (
                      <span className={`font-medium text-sm ${isActive ? 'text-white' : 'text-gray-700'}`}>
                        {lessonIndex + 1}
                      </span>
                    )}
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <h3 className={`font-medium text-sm mb-1 line-clamp-2 ${
                      isActive ? 'text-blue-700' : 'text-gray-900'
                    }`}>
                       {lessonTitle}
                    </h3>
                    <div className="flex items-center gap-3 text-xs text-gray-500">
                      <span className="flex items-center gap-1">
                        <FaClock className="w-3 h-3" />
                        {lesson.duration || 0}м
                      </span>
                      {isCompleted && (
                        <span className="flex items-center gap-1 text-green-600">
                          <FaCheck className="w-3 h-3" />
                          Завершено
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Индикатор текущего урока */}
                {isActive && (
                  <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
                    <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
                  </div>
                )}
              </div>
            );
          })}
        </nav>
      </div>
    ) : (
      <div className="p-4">
        <button
          onClick={() => setSidebarCollapsed(false)}
          className="w-full p-3 hover:bg-gray-100 rounded-xl transition-colors mb-4 flex items-center justify-center"
        >
          <FaChevronRight className="text-gray-400 w-4 h-4" />
        </button>
        <nav className="space-y-3">
          {currentModule.lessons.map((_, lessonIndex: number) => {
            const isCompleted = completedLessons[`${validSelectedModule}_${lessonIndex}`];
            const isActive = validSelectedLesson === lessonIndex;
            
            return (
              <div
                key={lessonIndex}
                className={`relative w-12 h-12 rounded-xl mx-auto flex items-center justify-center cursor-pointer text-sm font-medium transition-all ${
                  isActive 
                    ? 'bg-blue-500 text-white shadow-md scale-110' 
                    : isCompleted
                      ? 'bg-green-100 text-green-600 hover:bg-green-200'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
                onClick={() => setSelectedLesson(lessonIndex)}
                title={currentModule.lessons[lessonIndex]?.title}
              >
                {isCompleted ? (
                  <FaCheck className="text-sm" />
                ) : (
                  <span>{lessonIndex + 1}</span>
                )}
                
                {/* Точечный индикатор для текущего урока */}
                {isActive && (
                  <div className="absolute -top-1 -right-1 w-3 h-3 bg-blue-500 rounded-full border-2 border-white"></div>
                )}
              </div>
            );
          })}
        </nav>
      </div>
    )}
  </div>
);

  // Рендер чата с ИИ
  const renderChat = () => (
    <div className={`bg-white border-l border-gray-200 h-full flex flex-col transition-all duration-300 ${
      isChatOpen ? 'w-96' : 'w-0'
    }`}>
      {isChatOpen && (
        <>
          {/* Заголовок чата */}
          <div className="p-4 border-b border-gray-200 flex items-center justify-between bg-gradient-to-r from-blue-50 to-purple-50">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white">
                <FaRobot className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">AI Ассистент</h3>
                <p className="text-xs text-gray-500">Помощь по текущему уроку</p>
              </div>
            </div>
            <button
              onClick={toggleChat}
              className="p-2 hover:bg-gray-200 rounded-lg transition-colors"
            >
              <FaTimes className="text-gray-500 w-4 h-4" />
            </button>
          </div>

          {/* Сообщения */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {chatMessages.length === 0 ? (
              <div className="text-center h-full flex flex-col items-center justify-center p-8">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-100 to-purple-100 rounded-full flex items-center justify-center mb-4">
                  <FaRobot className="text-blue-500 text-2xl" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">Задайте вопрос по уроку</h3>
                <p className="text-gray-500 text-sm mb-6">
                  Я помогу разобраться с материалом текущего урока: "{currentLesson.title}"
                </p>
                <div className="space-y-2 w-full">
                  <button 
                    onClick={() => setChatInput("Объясни основную идею этого урока")}
                    className="w-full text-left p-3 bg-gray-50 hover:bg-gray-100 rounded-xl text-sm text-gray-700 transition-colors"
                  >
                    Объясни основную идею этого урока
                  </button>
                  <button 
                    onClick={() => setChatInput("Какие ключевые моменты нужно запомнить?")}
                    className="w-full text-left p-3 bg-gray-50 hover:bg-gray-100 rounded-xl text-sm text-gray-700 transition-colors"
                  >
                    Какие ключевые моменты нужно запомнить?
                  </button>
                  <button 
                    onClick={() => setChatInput("Приведи практический пример")}
                    className="w-full text-left p-3 bg-gray-50 hover:bg-gray-100 rounded-xl text-sm text-gray-700 transition-colors"
                  >
                    Приведи практический пример
                  </button>
                </div>
              </div>
            ) : (
              <>
                {chatMessages.map((message) => (
                  <div
                    key={message.id}
                    className={`flex gap-3 ${
                      message.role === 'user' ? 'flex-row-reverse' : 'flex-row'
                    }`}
                  >
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                      message.role === 'user' 
                        ? 'bg-blue-500' 
                        : 'bg-gradient-to-br from-blue-500 to-purple-600'
                    }`}>
                      {message.role === 'user' ? (
                        <FaUser className="text-white text-xs" />
                      ) : (
                        <FaRobot className="text-white text-xs" />
                      )}
                    </div>
                    <div className={`max-w-[80%] rounded-2xl px-4 py-3 ${
                      message.role === 'user'
                        ? 'bg-blue-500 text-white rounded-br-none'
                        : 'bg-gray-100 text-gray-900 rounded-bl-none'
                    }`}>
                      <p className="text-sm whitespace-pre-wrap">{message.content}</p>
                      <div className={`flex items-center justify-between mt-2 ${
                        message.role === 'user' ? 'text-blue-200' : 'text-gray-500'
                      }`}>
                        <span className="text-xs">
                          {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </span>
                        {message.role === 'assistant' && (
                          <div className="flex gap-1">
                            <button 
                              onClick={() => copyMessage(message.content)}
                              className="p-1 hover:bg-white/20 rounded transition-colors"
                              title="Копировать"
                            >
                              <FaRegCopy className="w-3 h-3" />
                            </button>
                            <button 
                              className="p-1 hover:bg-white/20 rounded transition-colors"
                              title="Полезно"
                            >
                              <FaThumbsUp className="w-3 h-3" />
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
                {isAiThinking && (
                  <div className="flex gap-3">
                    <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center flex-shrink-0">
                      <FaRobot className="text-white text-xs" />
                    </div>
                    <div className="bg-gray-100 text-gray-900 rounded-2xl rounded-bl-none px-4 py-3">
                      <div className="flex gap-1">
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
                      </div>
                    </div>
                  </div>
                )}
                <div ref={chatMessagesEndRef} />
              </>
            )}
          </div>

          {/* Поле ввода */}
          <div className="p-4 border-t border-gray-200 bg-white">
            <div className="relative">
              <textarea
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Задайте вопрос по уроку..."
                className="w-full border border-gray-300 rounded-2xl px-4 py-3 pr-12 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none text-sm"
                rows={3}
              />
              <button
                onClick={handleSendMessage}
                disabled={!chatInput.trim() || isAiThinking}
                className="absolute right-3 bottom-3 bg-blue-500 text-white rounded-full w-8 h-8 flex items-center justify-center hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                <FaPaperPlane className="w-3 h-3" />
              </button>
            </div>
            <p className="text-xs text-gray-500 mt-2 text-center">
              AI может допускать ошибки. Проверяйте важную информацию.
            </p>
          </div>
        </>
      )}
    </div>
  );

  // Рендер контента урока с полным функционалом
const renderLessonContent = () => {
  const hasVideo = videoContents.length > 0;
  const hasImages = imageContents.length > 0;
  const hasPresentations = presentations.length > 0;
  const hasDocuments = documents.length > 0;

  return (
    <div className="space-y-8">
      {/* Progress Header */}
      <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center text-white font-bold text-lg">
              {validSelectedLesson + 1}
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900 mb-1">{currentLesson.title}</h1>
              <p className="text-gray-600 flex items-center gap-2 text-sm">
                <span className="bg-blue-100 text-blue-700 px-2 py-1 rounded-full text-xs font-medium">
                  Модуль {validSelectedModule + 1}
                </span>
                <span>•</span>
                <span>Урок {validSelectedLesson + 1} из {currentModule.lessons.length}</span>
                <span>•</span>
                <span className="flex items-center gap-1">
                  <FaClock className="w-3 h-3" />
                  {currentLesson.duration || 0} минут
                </span>
              </p>
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                const lessonKey = `${validSelectedModule}_${validSelectedLesson}`;
                setCompletedLessons(prev => ({
                  ...prev,
                  [lessonKey]: !prev[lessonKey]
                }));
              }}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl transition-all font-medium ${
                completedLessons[`${validSelectedModule}_${validSelectedLesson}`]
                  ? 'bg-green-500 text-white hover:bg-green-600 shadow-md'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {completedLessons[`${validSelectedModule}_${validSelectedLesson}`] ? (
                <>
                  <FaCheck className="w-4 h-4" />
                  <span>Завершено</span>
                </>
              ) : (
                <>
                  <FaCheck className="w-4 h-4" />
                  <span>Отметить</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="flex items-center gap-4">
          <div className="flex-1">
            <div className="flex justify-between text-sm text-gray-600 mb-2">
              <span>Прогресс урока</span>
              <span>{completedLessons[`${validSelectedModule}_${validSelectedLesson}`] ? '100%' : '0%'}</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className={`h-2 rounded-full transition-all duration-500 ${
                  completedLessons[`${validSelectedModule}_${validSelectedLesson}`] 
                    ? 'bg-green-500 w-full' 
                    : 'bg-blue-500 w-1/4'
                }`}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <button
          onClick={goToPrevLesson}
          disabled={validSelectedModule === 0 && validSelectedLesson === 0}
          className="bg-white p-4 rounded-2xl border border-gray-200 hover:border-blue-300 hover:shadow-md transition-all disabled:opacity-50 disabled:cursor-not-allowed group"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center group-hover:bg-blue-50 transition-colors">
              <FaChevronLeft className="text-gray-600 group-hover:text-blue-600" />
            </div>
            <div className="text-left">
              <div className="font-medium text-gray-900 text-sm">Предыдущий</div>
              <div className="text-xs text-gray-500">Назад к уроку</div>
            </div>
          </div>
        </button>

        <button 
          onClick={toggleChat}
          className="bg-white p-4 rounded-2xl border border-gray-200 hover:border-purple-300 hover:shadow-md transition-all group"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-purple-100 to-pink-100 rounded-xl flex items-center justify-center">
              <FaRobot className="text-purple-600 text-lg" />
            </div>
            <div className="text-left">
              <div className="font-medium text-gray-900 text-sm">AI Помощник</div>
              <div className="text-xs text-gray-500">Задать вопрос</div>
            </div>
          </div>
        </button>

        <button
          onClick={goToNextLesson}
          disabled={!course || (validSelectedModule === (course.modules.length - 1) && validSelectedLesson === (currentModule.lessons.length - 1))}
          className="bg-white p-4 rounded-2xl border border-gray-200 hover:border-green-300 hover:shadow-md transition-all disabled:opacity-50 disabled:cursor-not-allowed group"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center group-hover:bg-green-50 transition-colors">
              <FaChevronRight className="text-gray-600 group-hover:text-green-600" />
            </div>
            <div className="text-left">
              <div className="font-medium text-gray-900 text-sm">Следующий</div>
              <div className="text-xs text-gray-500">Продолжить</div>
            </div>
          </div>
        </button>
      </div>

      {/* Content Sections */}
      {hasVideo && (
        <div className="bg-white rounded-2xl shadow-lg border border-gray-200 overflow-hidden">
          <div className="p-6 border-b border-gray-200 bg-gradient-to-r from-blue-50 to-purple-50">
            <h3 className="text-xl font-bold text-gray-900 flex items-center gap-3">
              <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center">
                <FaPlay className="text-white text-sm" />
              </div>
              Видео материалы
            </h3>
          </div>
          <div className="p-6">
            {videoContents.map((videoData, index) => (
              <div key={index} className={index > 0 ? 'mt-6 pt-6 border-t border-gray-100' : ''}>
                {renderVideoContent(videoData, index)}
              </div>
            ))}
          </div>
        </div>
      )}

           {/* Images Section */}
        {imageContents.length > 0 && (
          <div className="bg-white rounded-3xl shadow-2xl border border-gray-200 overflow-hidden">
            <div className="p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                <span className="mr-3">🖼️</span>
                Изображения
              </h3>
              <div className="space-y-6">
                {imageContents.map((imageData, index) => (
                  <div key={index}>
                    {renderImageContent(imageData, index)}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Presentations */}
        {presentations.length > 0 && (
          <div className="bg-white rounded-3xl shadow-2xl border border-gray-200 overflow-hidden">
            <div className="p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                <span className="mr-3">📊</span>
                Презентации
              </h3>
              <div className="space-y-4">
                {presentations.map((presData, index) => (
                  <div key={index}>
                    {renderPresentationContent(presData, index)}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Documents */}
        {documents.length > 0 && (
          <div className="bg-white rounded-3xl shadow-2xl border border-gray-200 overflow-hidden">
            <div className="p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                <span className="mr-3">📄</span>
                Документы
              </h3>
              <div className="space-y-4">
                {documents.map((docData, index) => (
                  <div key={index}>
                    {renderDocumentContent(docData, index)}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {!videoContents.length && !imageContents.length && !presentations.length && !documents.length && (
          <div className="flex items-center justify-center h-64 bg-gradient-to-br from-gray-50 to-blue-50 rounded-2xl border border-gray-200">
            <div className="text-center">
              <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-4 shadow-sm border">
                <FaBookOpen className="text-gray-400 text-xl" />
              </div>
              <p className="text-gray-500 font-medium">Контент урока готовится</p>
              <p className="text-gray-400 text-sm mt-1">Скоро здесь появится учебный материал</p>
            </div>
          </div>
        )}
      </div>
    );
  };

  // УЛУЧШЕННЫЙ ХЕДЕР ДЛЯ РЕЖИМА МОДУЛЯ
const renderModuleHeader = () => (
  <div className="bg-white border-b border-gray-200 px-8 py-6 flex-shrink-0">
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-4">
        <button
          onClick={() => setViewMode('overview')}
          className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors p-2 rounded-lg hover:bg-gray-50"
        >
          <FaChevronLeft className="w-4 h-4" />
          <span className="font-medium">К модулям</span>
        </button>
        
        <div className="h-6 w-px bg-gray-300"></div>
        
        <div>
          <h1 className="text-2xl font-bold text-gray-900 mb-1">{currentLesson.title}</h1>
          <div className="flex items-center gap-3 text-sm text-gray-600">
            <span className="bg-blue-100 text-blue-700 px-2 py-1 rounded-full font-medium">
              Модуль {validSelectedModule + 1}
            </span>
            <span>{currentModule.title}</span>
            <span>•</span>
            <span>Урок {validSelectedLesson + 1} из {currentModule.lessons.length}</span>
          </div>
        </div>
      </div>
      
      <div className="flex items-center gap-3">
        <div className="text-right">
          <div className="text-2xl font-bold text-gray-900">{Math.round(progress)}%</div>
          <div className="text-sm text-gray-500">Прогресс курса</div>
        </div>
        
        <button 
          onClick={toggleChat}
          className={`p-3 rounded-xl transition-all ${
            isChatOpen 
              ? 'bg-blue-500 text-white shadow-md' 
              : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
          }`}
        >
          <FaRobot className="text-lg" />
        </button>
      </div>
    </div>
  </div>
);


  // Рендер мобильного меню
  const renderMobileMenu = () => (
    <AnimatePresence>
      {mobileMenuOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-40 lg:hidden"
            onClick={() => setMobileMenuOpen(false)}
          />
          <motion.div
            initial={{ x: -300 }}
            animate={{ x: 0 }}
            exit={{ x: -300 }}
            className="fixed top-0 left-0 w-80 h-full bg-white border-r border-gray-200 z-50 lg:hidden overflow-y-auto"
          >
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-center justify-between mb-6">
                <h1 className="text-2xl font-bold text-gray-900">LearnSpace</h1>
                <button
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-3 rounded-xl bg-gray-100 text-gray-600"
                >
                  <FaTimes />
                </button>
              </div>
              
              <div className="space-y-4">
                <div className="relative">
                  <FaSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 text-sm" />
                  <input
                    type="text"
                    placeholder="Поиск урока..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900 placeholder-gray-500"
                  />
                </div>
              </div>
            </div>

            <div className="p-6">
              <nav className="space-y-4">
                {filteredModules.map((module, moduleIndex) => (
                  <div key={moduleIndex}>
                    <div
                      className={`flex items-center justify-between p-4 rounded-2xl cursor-pointer transition-all duration-200 ${
                        validSelectedModule === moduleIndex 
                          ? 'bg-blue-50 text-blue-700 border border-blue-200' 
                          : 'bg-gray-50 hover:bg-gray-100 text-gray-700 border border-transparent'
                      }`}
                      onClick={() => {
                        setSelectedModule(moduleIndex);
                        setSelectedLesson(0);
                        setViewMode('module');
                        setMobileMenuOpen(false);
                      }}
                    >
                      <div className="flex items-center w-full">
                        <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center mr-3">
                          <FaBookOpen className="text-white text-sm" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <span className="font-semibold text-sm block truncate">{module.title}</span>
                          <span className="text-xs text-gray-500">
                            {module.lessons.length} уроков
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </nav>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto mb-4"></div>
          <p className="text-gray-600 font-medium">Загрузка курса...</p>
        </div>
      </div>
    );
  }

  if (error || !course) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center max-w-md p-8 bg-white rounded-2xl border border-gray-200">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Курс не найден</h1>
          <p className="text-gray-600 mb-6">{error}</p>
          <button 
            onClick={() => router.back()} 
            className="px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors font-medium"
          >
            Назад
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Gamma Sidebar */}
      {renderGammaSidebar()}

      {/* Модальное окно сертификата */}
      {renderCertificateModal()}

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">

        {/* Gamma Header */}
        {renderGammaHeader()}

        {/* Navigation Tabs */}
        {viewMode === 'overview' && renderNavigationTabs()}

        {/* Mobile Header */}
        <div className="lg:hidden flex items-center justify-between p-4 bg-white border-b border-gray-200 flex-shrink-0">
          <button
            onClick={() => setMobileMenuOpen(true)}
            className="p-3 rounded-xl bg-gray-100 text-gray-600"
          >
            <FaBars />
          </button>
          <h1 className="text-xl font-bold text-gray-900">
            {viewMode === 'overview' ? course.title : currentLesson.title}
          </h1>
          <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full cursor-pointer flex items-center justify-center text-white text-sm font-medium">
            U
          </div>
        </div>

        {/* Mobile Menu */}
        {renderMobileMenu()}

        {/* Content Area with Module Sidebar */}
        <div className="flex-1 flex overflow-hidden">
          {/* Module Sidebar - только в режиме модуля */}
          {viewMode === 'module' && renderModuleSidebar()}
          
          {/* Content Area */}
          <div className="flex-1 flex overflow-hidden">
            <div className="flex-1 overflow-auto">
              <div className="p-8">
                {/* Lesson Header */}
{viewMode === 'module' && renderModuleHeader()}

                {/* Content */}
                {viewMode === 'overview' ? (
                  renderTabContent()
                ) : (
                  <div className="max-w-6xl mx-auto">
                    {renderLessonContent()}
                  </div>
                )}
              </div>
            </div>

            {/* Чат с ИИ - только в режиме модуля */}
            {viewMode === 'module' && renderChat()}
          </div>
        </div>
      </div>
    </div>
  );
}