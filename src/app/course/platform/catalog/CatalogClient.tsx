//course/CatalogClient
'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { FiSearch, FiFilter, FiX, FiChevronDown, FiStar, FiHeart, FiBook, FiUsers, FiTrendingUp, FiAward, FiClock, FiBookmark, FiMoon, FiSun, FiBookOpen, FiUser, FiBarChart2, FiChevronRight, FiChevronLeft, FiGrid, FiList } from 'react-icons/fi';
import { motion, AnimatePresence, useMotionValue, useTransform } from 'framer-motion';
import AIAssistant from "@/components/ai-assistant";
import Sidebar from "@/components/sidebar";

// Константы - категории с формы создания курса
const CATEGORIES = ["IT", "Маркетинг", "Дизайн", "Data Science", "Soft Skills"];
const DURATIONS = ["Любая", "До 4 недель", "4-8 недель", "8+ недель"];
const LEVELS = ["Любой", "Начинающий", "Средний", "Продвинутый"];
const TABS = ["All", "Published", "Draft", "Archived", "Recently", "My Courses"];

// Типы
interface Course {
  _id: string;
  title: string;
  instructor: string;
  category: string;
  rating?: number;
  students?: number;
  price: number;
  level: string;
  duration: string;
  image: string;
  slug: string;
  university?: boolean;
  modules?: number;
  time?: string;
}

export default function CatalogPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const containerRef = useRef<HTMLDivElement>(null);
  const searchResultsRef = useRef<HTMLDivElement>(null);
  const searchContainerRef = useRef<HTMLDivElement>(null);
  
  const [courses, setCourses] = useState<Course[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [showFilters, setShowFilters] = useState(false);
  const [loading, setLoading] = useState(false);
  const [filtersApplied, setFiltersApplied] = useState(false);
  const [tempFilters, setTempFilters] = useState({
    category: searchParams.get('category') || 'Все',
    duration: searchParams.get('duration') || 'Любая',
    level: searchParams.get('level') || 'Любой',
    search: searchParams.get('search') || ''
  });
  const [favorites, setFavorites] = useState<string[]>([]);
  const [activeTab, setActiveTab] = useState('All');
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [sidebarHover, setSidebarHover] = useState({ left: false, right: false });
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [showSearchResults, setShowSearchResults] = useState(false);
  const [searchResults, setSearchResults] = useState<Course[]>([]);
  const [searchResultsLoading, setSearchResultsLoading] = useState(false);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('list');

  // Группировка курсов по категориям
  const coursesByCategory = CATEGORIES.reduce((acc, category) => {
    acc[category] = courses.filter(course => course.category === category);
    return acc;
  }, {} as { [key: string]: Course[] });

  // Добавляем категорию "Другие" для курсов с неизвестными категориями
  const otherCourses = courses.filter(course => !CATEGORIES.includes(course.category));
  if (otherCourses.length > 0) {
    coursesByCategory['Другие'] = otherCourses;
  }

  // Все категории для отображения
  const displayCategories = CATEGORIES.concat(otherCourses.length > 0 ? ['Другие'] : []);

  // Параллакс для карточек
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useTransform(y, [-100, 100], [3, -3]);
  const rotateY = useTransform(x, [-100, 100], [-3, 3]);

  // Загрузка курсов
  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const queryParams = new URLSearchParams();
        if (filtersApplied) {
          if (tempFilters.category !== 'Все') queryParams.append('category', tempFilters.category);
          if (tempFilters.level !== 'Любой') queryParams.append('level', tempFilters.level);
          if (tempFilters.duration !== 'Любая') queryParams.append('duration', tempFilters.duration);
          if (tempFilters.search) queryParams.append('search', tempFilters.search);
        }
        queryParams.append('tab', activeTab.toLowerCase());
        queryParams.append('page', page.toString());

        const res = await fetch(`http://localhost:5000/api/courses?${queryParams}`);
        const data = await res.json();

        // Нормализация, чтобы не было объектов в JSX
        const normalized = (data.courses || []).map((c: any) => ({
          ...c,
          title: typeof c.title === "object" ? c.title.title : c.title,
          duration: typeof c.duration === "object" ? c.duration.label || JSON.stringify(c.duration) : c.duration,
          modules: typeof c.modules === "object" ? c.modules.length : c.modules,
          time: typeof c.time === "object" ? c.time.label || JSON.stringify(c.time) : c.time,
          category: c.category || 'Другие'
        }));

        setCourses((prev) => (page === 1 ? normalized : [...prev, ...normalized]));
        setHasMore(data.hasMore || false);

      } catch (err) {
        console.error('Error fetching courses:', err);
        setCourses([]);
        setHasMore(false);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [filtersApplied, tempFilters, activeTab, page]);

  // Поиск курсов при вводе в поисковую строку
  useEffect(() => {
    const searchCourses = async () => {
      if (searchQuery.trim().length > 1) {
        setSearchResultsLoading(true);
        try {
          // Имитация поиска по уже загруженным курсам, если бэкенд не отвечает
          const searchLower = searchQuery.toLowerCase().trim();
          const filtered = courses.filter(course => 
            course.title.toLowerCase().includes(searchLower) ||
            course.category.toLowerCase().includes(searchLower) ||
            course.instructor.toLowerCase().includes(searchLower)
          );
          
          // Если найдены результаты среди загруженных курсов
          if (filtered.length > 0) {
            setSearchResults(filtered.slice(0, 8));
          } else {
            // Если нет результатов, попробуем запросить у бэкенда
            try {
              const res = await fetch(`http://localhost:5000/api/courses/search?query=${searchQuery}&limit=8`);
              if (res.ok) {
                const data = await res.json();
                const normalized = (data.courses || []).map((c: any) => ({
                  ...c,
                  title: typeof c.title === "object" ? c.title.title : c.title,
                  duration: typeof c.duration === "object" ? c.duration.label || JSON.stringify(c.duration) : c.duration,
                  modules: typeof c.modules === "object" ? c.modules.length : c.modules,
                  time: typeof c.time === "object" ? c.time.label || JSON.stringify(c.time) : c.time,
                  category: c.category || 'Другие'
                }));
                setSearchResults(normalized);
              } else {
                // Если бэкенд не отвечает, покажем пустой список
                setSearchResults([]);
              }
            } catch {
              setSearchResults([]);
            }
          }
        } catch (err) {
          console.error('Error searching courses:', err);
          setSearchResults([]);
        } finally {
          setSearchResultsLoading(false);
        }
      } else {
        setSearchResults([]);
        setShowSearchResults(false);
      }
    };

    const timeoutId = setTimeout(() => {
      searchCourses();
    }, 300);

    return () => clearTimeout(timeoutId);
  }, [searchQuery, courses]);

  // Автокомплит для поиска
  useEffect(() => {
    const fetchSuggestions = async () => {
      if (searchQuery.length > 1 && !showSearchResults) {
        try {
          const res = await fetch(`http://localhost:5000/api/courses/suggestions?query=${searchQuery}`);
          if (res.ok) {
            const data = await res.json();
            setSuggestions(data.suggestions || []);
          }
        } catch (err) {
          console.error('Error fetching suggestions:', err);
          setSuggestions([]);
        }
      } else {
        setSuggestions([]);
      }
    };
    
    const timeoutId = setTimeout(() => {
      fetchSuggestions();
    }, 200);

    return () => clearTimeout(timeoutId);
  }, [searchQuery, showSearchResults]);

  // Сохранение избранного
  useEffect(() => {
    const storedFavorites = localStorage.getItem('favorites');
    if (storedFavorites) setFavorites(JSON.parse(storedFavorites));
  }, []);

  useEffect(() => {
    localStorage.setItem('favorites', JSON.stringify(favorites));
  }, [favorites]);

  // Бесконечная прокрутка
  useEffect(() => {
    const handleScroll = () => {
      if (containerRef.current) {
        const { scrollTop, scrollHeight, clientHeight } = containerRef.current;
        if (scrollTop + clientHeight >= scrollHeight - 50 && hasMore && !loading) {
          setPage((prev) => prev + 1);
        }
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [hasMore, loading]);

  // Закрытие панели результатов при клике снаружи - исправлено
  const handleClickOutside = useCallback((event: MouseEvent) => {
    if (
      searchResultsRef.current && 
      !searchResultsRef.current.contains(event.target as Node) &&
      searchContainerRef.current && 
      !searchContainerRef.current.contains(event.target as Node)
    ) {
      setShowSearchResults(false);
    }
  }, []);

  useEffect(() => {
    if (showSearchResults) {
      document.addEventListener('mousedown', handleClickOutside);
    } else {
      document.removeEventListener('mousedown', handleClickOutside);
    }
    
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [showSearchResults, handleClickOutside]); // Добавлены зависимости

  // Параллакс-эффект
  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (rect) {
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      x.set(e.clientX - centerX);
      y.set(e.clientY - centerY);
    }
  };

  // Обработчик применения фильтров
  const handleApplyFilters = () => {
    setFiltersApplied(true);
    setShowFilters(false);
    setPage(1);
    const queryParams = new URLSearchParams();
    if (tempFilters.category !== 'Все') queryParams.append('category', tempFilters.category);
    if (tempFilters.duration !== 'Любая') queryParams.append('duration', tempFilters.duration);
    if (tempFilters.level !== 'Любой') queryParams.append('level', tempFilters.level);
    if (tempFilters.search) queryParams.append('search', tempFilters.search);
    router.push(`/course/platform/catalog?${queryParams}`);
  };

  // Обработчик сброса фильтров
  const handleResetFilters = () => {
    setTempFilters({ category: 'Все', duration: 'Любая', level: 'Любой', search: '' });
    setFiltersApplied(false);
    setSearchQuery('');
    setShowSearchResults(false);
    setPage(1);
    router.push('/course/platform/catalog');
  };

  // Обработчик добавления в избранное
  const toggleFavorite = (courseId: string) => {
    setFavorites((prev) =>
      prev.includes(courseId) ? prev.filter((id) => id !== courseId) : [...prev, courseId]
    );
  };

  // Переключение темы
  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
    if (!isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  // Звёзды
  const Stars = ({ rating = 0 }: { rating?: number }) => (
    <div className="flex items-center gap-1">
      {Array.from({ length: 5 }).map((_, i) => (
        <FiStar
          key={i}
          className={`w-4 h-4 ${i < rating ? 'text-amber-400 fill-amber-400' : 'text-gray-200 dark:text-gray-600'}`}
        />
      ))}
    </div>
  );

  // Компонент карточки курса
  const CourseCard = ({ course, index }: { course: Course; index: number }) => (
    <motion.div
      key={course._id}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.4 }}
      style={{ rotateX, rotateY, perspective: 1200 }}
      whileHover={{ y: -8, scale: 1.03, boxShadow: '0 16px 32px rgba(0, 0, 0, 0.15)' }}
      whileTap={{ scale: 0.98 }}
      className="bg-white dark:bg-gray-800 rounded-xl border border-gray-100 dark:border-gray-700 hover:shadow-2xl transition-all duration-300 cursor-pointer overflow-hidden group"
      onClick={(e) => {
        if ((e.target as HTMLElement).closest('.favorite-btn')) return;
        router.push(`/course/platform/${course.slug}`);
      }}
    >
      <div className="h-48 overflow-hidden relative">
        <motion.img
          src={course.image.startsWith('/uploads/') ? `http://localhost:5000${course.image}` : course.image}
          alt={course.title}
          className="w-full h-full object-cover"
          whileHover={{ scale: 1.1 }}
          transition={{ duration: 0.4 }}
          onError={(e) => {
            e.currentTarget.src = '/images/course-placeholder.jpg';
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        <motion.button
          className="favorite-btn absolute top-3 right-3 text-white hover:text-pink-300 bg-black/30 rounded-full p-2 backdrop-blur-sm"
          onClick={() => toggleFavorite(course._id)}
          whileTap={{ scale: 0.8 }}
          whileHover={{ scale: 1.2, rotate: 360 }}
        >
          <FiHeart
            size={18}
            className={favorites.includes(course._id) ? 'text-pink-400 fill-pink-400' : ''}
          />
        </motion.button>
        <div className="absolute bottom-3 left-3">
          <span className="px-3 py-1 bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm rounded-full text-xs font-medium text-gray-700 dark:text-gray-300">
            {course.category}
          </span>
        </div>
      </div>
      <div className="p-5">
        <h3 className="font-semibold text-gray-900 dark:text-white mb-3 line-clamp-2 leading-tight text-lg">{course.title}</h3>
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-3 flex items-center gap-1">
          <FiClock size={14} />
          {course.duration}
        </p>
        <div className="flex items-center justify-between text-sm text-gray-500 dark:text-gray-400 mb-4">
          <span className="flex items-center gap-1">
            <FiBook size={14} />
            {course.modules || 23} Modules
          </span>
          <span>{course.time || '1 hr 30 min'}</span>
        </div>
        <div className="flex items-center justify-between">
          <Stars rating={course.rating} />
          <span className="text-base font-semibold text-gray-900 dark:text-white">${course.price}</span>
        </div>
      </div>
    </motion.div>
  );

  // Компонент карточки курса для списка (компактный)
  const CompactCourseCard = ({ course }: { course: Course }) => (
    <motion.div
      key={course._id}
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 hover:shadow-lg transition-all duration-300 cursor-pointer overflow-hidden group mb-3"
      onClick={() => {
        router.push(`/course/platform/${course.slug}`);
        setShowSearchResults(false);
      }}
    >
      <div className="flex p-3">
        <div className="w-20 h-20 flex-shrink-0 overflow-hidden rounded-lg mr-3">
          <img
            src={course.image.startsWith('/uploads/') ? `http://localhost:5000${course.image}` : course.image}
            alt={course.title}
            className="w-full h-full object-cover"
            onError={(e) => {
              e.currentTarget.src = '/images/course-placeholder.jpg';
            }}
          />
        </div>
        <div className="flex-1 min-w-0">
          <h4 className="font-medium text-gray-900 dark:text-white text-sm line-clamp-2 mb-1">{course.title}</h4>
          <div className="flex items-center gap-2 mb-1">
            <span className="px-2 py-1 bg-gray-100 dark:bg-gray-700 rounded text-xs text-gray-600 dark:text-gray-400">
              {course.category}
            </span>
            <Stars rating={course.rating} />
          </div>
          <div className="flex items-center justify-between">
            <span className="text-xs text-gray-500 dark:text-gray-400">{course.duration}</span>
            <span className="font-semibold text-gray-900 dark:text-white text-sm">${course.price}</span>
          </div>
        </div>
      </div>
    </motion.div>
  );

  // Обработчик поиска
  const handleSearchInput = (value: string) => {
    setSearchQuery(value);
    if (value.trim().length > 1) {
      setShowSearchResults(true);
    } else {
      setShowSearchResults(false);
    }
  };

  // Обработчик выбора из подсказок
  const handleSuggestionClick = (suggestion: string) => {
    setSearchQuery(suggestion);
    setTempFilters({ ...tempFilters, search: suggestion });
    setSuggestions([]);
    if (suggestion.trim().length > 1) {
      setShowSearchResults(true);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="min-h-screen bg-white dark:bg-gray-900 font-inter text-gray-900 dark:text-gray-100"
      onMouseMove={handleMouseMove}
      ref={containerRef}
    >

      {/* Sidebar */}
      <Sidebar />

      {/* Enhanced Background Section with Gradient */}
               {/* Enhanced Background Section with Gradient */}
      <div className="bg-gradient-to-br from-blue-900 via-purple-900 to-indigo-900 relative overflow-hidden py-20 px-4 md:px-8">
        {/* Decorative Elements */}
        <div className="absolute top-10 left-10 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-10 right-10 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-indigo-500/5 rounded-full -translate-x-1/2 -translate-y-1/2 blur-3xl"></div>
        
        <div className="max-w-6xl mx-auto relative z-10">
          {/* Main Container with Search and Results */}
          <div className="relative">
            {/* Header - изначально по центру, сдвигается влево */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className={`mb-12 transition-all duration-500 ease-out ${
                showSearchResults 
                  ? 'lg:pr-[480px] lg:-translate-x-8' // Сдвигаем влево и добавляем отступ
                  : 'text-center'
              }`}
            >
              <div className={`${showSearchResults ? '' : 'max-w-4xl mx-auto'}`}>
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 tracking-tight">
                  Найдите идеальный
                  <span className="block bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent mt-2">
                    курс для вас
                  </span>
                </h1>
                <p className="text-lg md:text-xl text-white/80 leading-relaxed">
                  Откройте для себя лучшие курсы от ведущих экспертов и университетов мира
                </p>
              </div>
            </motion.div>

            {/* Search and Filters Section - изначально по центру */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className={`transition-all duration-500 ease-out ${
                showSearchResults 
                  ? 'lg:pr-[280px] lg:-translate-x-8 max-w-4xl' // Сдвигаем влево
                  : 'max-w-2xl mx-auto' // По центру по умолчанию
              }`}
              ref={searchContainerRef}
            >
              {/* Search Container */}
              <div className="flex flex-col items-center gap-4">
                <div className="flex items-center gap-4 w-full">
                  <div className="flex-1 relative">
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => handleSearchInput(e.target.value)}
                      onFocus={() => {
                        if (searchQuery.trim().length > 1 && searchResults.length > 0) {
                          setShowSearchResults(true);
                        }
                      }}
                      placeholder="Что вы хотите изучить сегодня?"
                      className="w-full px-6 py-4 rounded-2xl bg-white/95 border-2 border-white/30 text-gray-900 placeholder-gray-500 focus:outline-none focus:border-cyan-400 focus:ring-4 focus:ring-cyan-400/20 transition-all duration-300 backdrop-blur-sm text-lg shadow-2xl dark:bg-gray-800/95 dark:border-gray-600/30 dark:text-white dark:placeholder-gray-400"
                    />
                    <FiSearch className="absolute right-5 top-1/2 -translate-y-1/2 text-gray-400 dark:text-gray-500" size={24} />
                    
                    {/* Search Suggestions */}
                    <AnimatePresence>
                      {suggestions.length > 0 && !showSearchResults && (
                        <motion.div
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0 }}
                          className="absolute w-full mt-3 bg-white dark:bg-gray-800 rounded-2xl shadow-2xl border border-gray-200 dark:border-gray-700 z-20 overflow-hidden"
                        >
                          {suggestions.map((suggestion, i) => (
                            <motion.div
                              key={i}
                              className="px-6 py-4 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 cursor-pointer border-b border-gray-100 dark:border-gray-600 last:border-b-0 transition-colors"
                              whileHover={{ backgroundColor: "#f8fafc" }}
                              onClick={() => handleSuggestionClick(suggestion)}
                            >
                              <div className="flex items-center gap-4">
                                <FiSearch size={18} className="text-gray-400 dark:text-gray-500" />
                                <span className="text-base font-medium">{suggestion}</span>
                              </div>
                            </motion.div>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  {/* Theme Toggle Button */}
                  <motion.button
                    onClick={toggleTheme}
                    className="p-4 rounded-2xl bg-white/10 border-2 border-white/30 text-white hover:bg-white/20 transition-all duration-300 backdrop-blur-sm flex items-center justify-center"
                    whileHover={{ scale: 1.05, rotate: 180 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    {isDarkMode ? <FiSun size={24} /> : <FiMoon size={24} />}
                  </motion.button>
                </div>

                {/* Quick Categories and Filters Button */}
                <div className="flex flex-col sm:flex-row items-center gap-4 w-full">
                  {/* Filters Button */}
                  <motion.button
                    onClick={() => setShowFilters(!showFilters)}
                    className="px-6 py-3 rounded-2xl bg-white/10 border-2 border-white/30 text-white font-semibold flex items-center gap-3 transition-all duration-300 hover:bg-white/20 hover:shadow-2xl backdrop-blur-sm"
                    whileHover={{ scale: 1.05, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <FiFilter size={20} />
                    <span className="text-base">Фильтры</span>
                  </motion.button>
                </div>
              </div>

              {/* Interactive Stats Grid */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 }}
                className={`grid grid-cols-2 md:grid-cols-4 gap-6 mt-12 transition-all duration-500 ease-out ${
                  showSearchResults ? '' : ''
                }`}
              >
                {[
                  { 
                    icon: FiUsers, 
                    number: "10K+", 
                    label: "Active Students", 
                    iconColor: "text-blue-500 dark:text-blue-400"
                  },
                  { 
                    icon: FiBookOpen, 
                    number: "500+", 
                    label: "Expert Courses", 
                    iconColor: "text-purple-500 dark:text-purple-400"
                  },
                  { 
                    icon: FiUser, 
                    number: "200+", 
                    label: "Top Instructors", 
                    iconColor: "text-green-500 dark:text-green-400"
                  },
                  { 
                    icon: FiBarChart2, 
                    number: "98%", 
                    label: "Success Rate", 
                    iconColor: "text-orange-500 dark:text-orange-400"
                  },
                ].map((stat, index) => (
                  <motion.div
                    key={index}
                    className="text-center p-4 rounded-2xl bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm border border-gray-200/50 dark:border-gray-700/50"
                    whileHover={{ 
                      y: -5, 
                      scale: 1.05,
                      backgroundColor: isDarkMode ? "rgba(55, 65, 81, 0.8)" : "rgba(255, 255, 255, 0.8)"
                    }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <stat.icon className={`w-8 h-8 mx-auto mb-2 ${stat.iconColor}`} />
                    <div className="text-2xl font-bold text-gray-800 dark:text-white">{stat.number}</div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">{stat.label}</div>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>

            {/* Search Results Panel - появляется справа */}
            <AnimatePresence>
              {showSearchResults && (
                <motion.div
                  initial={{ opacity: 0, x: 100 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 100 }}
                  transition={{ 
                    duration: 0.3,
                    ease: "easeOut"
                  }}
                  className="absolute top-0 right-0 w-full lg:w-[420px] z-30 h-[calc(100%+40px)] -top-4"
                  ref={searchResultsRef}
                >
                  {/* Панель в стиле страницы */}
                  <div className="w-full h-full relative">
                    {/* Основная панель */}
                    <motion.div
                      initial={{ scale: 0.95, y: 10 }}
                      animate={{ scale: 1, y: 0 }}
                      transition={{ delay: 0.1 }}
                      className="w-full h-full bg-gradient-to-br from-gray-50/95 to-gray-100/95 dark:from-gray-900/95 dark:via-gray-800/95 dark:to-gray-900/95 backdrop-blur-xl rounded-2xl shadow-2xl overflow-hidden flex flex-col border border-gray-200/50 dark:border-gray-700/50"
                    >
                      {/* Заголовок панели */}
                      <div className="bg-gradient-to-r from-gray-900/5 via-gray-900/10 to-gray-900/5 dark:from-gray-800/20 dark:via-gray-800/30 dark:to-gray-800/20 p-4 border-b border-gray-200/50 dark:border-gray-700/50">
                        <div className="flex items-center justify-between mb-3">
                          <div className="flex items-center gap-3">
                            <div className="w-9 h-9 rounded-lg bg-gradient-to-r from-pink-500 to-purple-500 flex items-center justify-center shadow-md">
                              <FiSearch className="text-white" size={16} />
                            </div>
                            <div>
                              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                                Результаты поиска
                              </h3>
                              <p className="text-xs text-gray-500 dark:text-gray-400">
                                {searchResults.length} найдено
                              </p>
                            </div>
                          </div>
                          
                          <div className="flex items-center gap-1">
                            <button
                              onClick={() => setViewMode('grid')}
                              className={`p-2 rounded-lg ${viewMode === 'grid' 
                                ? 'bg-pink-100 dark:bg-pink-900/30 text-pink-600 dark:text-pink-400' 
                                : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'}`}
                            >
                              <FiGrid size={16} />
                            </button>
                            <button
                              onClick={() => setViewMode('list')}
                              className={`p-2 rounded-lg ${viewMode === 'list' 
                                ? 'bg-pink-100 dark:bg-pink-900/30 text-pink-600 dark:text-pink-400' 
                                : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'}`}
                            >
                              <FiList size={16} />
                            </button>
                            <button
                              onClick={() => {
                                setShowSearchResults(false);
                                setSearchQuery('');
                              }}
                              className="p-2 text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
                            >
                              <FiX size={18} />
                            </button>
                          </div>
                        </div>
                        
                        {/* Блок поискового запроса */}
                        <div className="flex items-center gap-2">
                          <span className="text-sm text-gray-600 dark:text-gray-400">По запросу:</span>
                          <span className="text-sm font-medium text-gray-900 dark:text-white bg-pink-50 dark:bg-pink-900/20 px-2 py-1 rounded">
                            "{searchQuery}"
                          </span>
                        </div>
                      </div>

                      {/* Контент результатов */}
                      <div className="flex-1 overflow-y-auto p-4">
                        {searchResultsLoading ? (
                          <div className="flex flex-col items-center justify-center h-full py-12">
                            <div className="relative mb-6">
                              <div className="w-12 h-12 border-3 border-pink-500/20 rounded-full"></div>
                              <div className="absolute top-0 left-0 w-12 h-12 border-3 border-pink-500 border-t-transparent rounded-full animate-spin"></div>
                            </div>
                            <p className="text-gray-600 dark:text-gray-400 font-medium">
                              Ищем курсы...
                            </p>
                          </div>
                        ) : searchResults.length > 0 ? (
                          <div className="space-y-3">
                            {searchResults.map((course, index) => (
                              <motion.div
                                key={course._id}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.05 }}
                                className="group"
                              >
                                <div 
                                  className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 hover:border-pink-300 dark:hover:border-pink-500/50 hover:shadow-lg transition-all duration-300 cursor-pointer overflow-hidden"
                                  onClick={() => {
                                    router.push(`/course/platform/${course.slug}`);
                                    setShowSearchResults(false);
                                  }}
                                >
                                  <div className="p-3">
                                    <div className="flex items-start gap-3">
                                      {/* Изображение курса */}
                                      <div className="w-16 h-16 flex-shrink-0 overflow-hidden rounded-lg bg-gray-100 dark:bg-gray-700">
                                        <img
                                          src={course.image.startsWith('/uploads/') ? `http://localhost:5000${course.image}` : course.image}
                                          alt={course.title}
                                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                                          onError={(e) => {
                                            e.currentTarget.src = '/images/course-placeholder.jpg';
                                          }}
                                        />
                                      </div>

                                      {/* Информация о курсе */}
                                      <div className="flex-1 min-w-0">
                                        <h4 className="font-medium text-gray-900 dark:text-white text-sm line-clamp-2 mb-2 group-hover:text-pink-500 dark:group-hover:text-pink-400 transition-colors">
                                          {course.title}
                                        </h4>
                                        
                                        <div className="flex flex-wrap items-center gap-2 mb-2">
                                          <span className="px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 text-xs rounded-full">
                                            {course.category}
                                          </span>
                                          <div className="flex items-center gap-1 text-xs text-gray-500 dark:text-gray-400">
                                            <FiClock size={12} />
                                            {course.duration}
                                          </div>
                                        </div>
                                        
                                        <div className="flex items-center justify-between">
                                          <Stars rating={course.rating} />
                                          <span className="text-sm font-semibold text-gray-900 dark:text-white">
                                            ${course.price}
                                          </span>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </motion.div>
                            ))}
                          </div>
                        ) : (
                          <div className="flex flex-col items-center justify-center h-full py-16">
                            <div className="w-16 h-16 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center mb-4">
                              <FiSearch className="text-gray-400 dark:text-gray-500" size={24} />
                            </div>
                            <h4 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
                              Ничего не найдено
                            </h4>
                            <p className="text-gray-500 dark:text-gray-400 text-center text-sm">
                              Попробуйте изменить запрос
                            </p>
                          </div>
                        )}
                      </div>

                      {/* Кнопка показать все */}
                      {searchResults.length > 0 && (
                        <div className="p-4 border-t border-gray-200 dark:border-gray-700 bg-gradient-to-r from-gray-50 to-pink-50/20 dark:from-gray-900 dark:to-pink-900/5">
                          <motion.button
                            onClick={() => {
                              setTempFilters({...tempFilters, search: searchQuery});
                              handleApplyFilters();
                              setShowSearchResults(false);
                            }}
                            className="w-full py-3 bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-600 hover:to-purple-600 text-white font-medium rounded-lg hover:shadow-lg transition-all duration-300"
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                          >
                            Показать все ({searchResults.length})
                          </motion.button>
                        </div>
                      )}
                    </motion.div>
                    
                    {/* Декоративный элемент */}
                    <div className="absolute -z-10 -inset-1 bg-gradient-to-r from-pink-500/10 to-purple-500/10 blur-xl rounded-2xl opacity-50"></div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="px-4 py-8 md:px-8 md:py-12 bg-white dark:bg-gray-900">
        <div className="max-w-6xl mx-auto">
          {/* Табы - центрированы */}
          <div className="flex justify-center overflow-x-auto border-b border-gray-200 dark:border-gray-700 mb-8">
            <div className="flex">
              {TABS.map((tab) => (
                <button
                  key={tab}
                  onClick={() => {
                    setActiveTab(tab);
                    setPage(1);
                    setCourses([]);
                  }}
                  className={`px-6 py-3 text-sm font-medium whitespace-nowrap transition-all ${
                    activeTab === tab
                      ? 'text-pink-500 border-b-2 border-pink-500 bg-pink-50/50 dark:bg-pink-900/20'
                      : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          {/* Теги-чипсы фильтров */}
          {filtersApplied && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex flex-wrap justify-center gap-2 mb-8"
            >
              {tempFilters.category !== 'Все' && (
                <motion.div
                  className="px-4 py-2 bg-gray-100 dark:bg-gray-800 rounded-full text-sm text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-gray-700 flex items-center gap-2 cursor-pointer"
                  whileHover={{ scale: 1.05, y: -1 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {tempFilters.category}
                  <button
                    onClick={() => setTempFilters({ ...tempFilters, category: 'Все' })}
                    className="text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200"
                  >
                    <FiX size={14} />
                  </button>
                </motion.div>
              )}
              {tempFilters.duration !== 'Любая' && (
                <motion.div
                  className="px-4 py-2 bg-gray-100 dark:bg-gray-800 rounded-full text-sm text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-gray-700 flex items-center gap-2 cursor-pointer"
                  whileHover={{ scale: 1.05, y: -1 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {tempFilters.duration}
                  <button
                    onClick={() => setTempFilters({ ...tempFilters, duration: 'Любая' })}
                    className="text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200"
                  >
                    <FiX size={14} />
                  </button>
                </motion.div>
              )}
              {tempFilters.level !== 'Любой' && (
                <motion.div
                  className="px-4 py-2 bg-gray-100 dark:bg-gray-800 rounded-full text-sm text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-gray-700 flex items-center gap-2 cursor-pointer"
                  whileHover={{ scale: 1.05, y: -1 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {tempFilters.level}
                  <button
                    onClick={() => setTempFilters({ ...tempFilters, level: 'Любой' })}
                    className="text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200"
                  >
                    <FiX size={14} />
                  </button>
                </motion.div>
              )}
              {tempFilters.search && (
                <motion.div
                  className="px-4 py-2 bg-gray-100 dark:bg-gray-800 rounded-full text-sm text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-gray-700 flex items-center gap-2 cursor-pointer"
                  whileHover={{ scale: 1.05, y: -1 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {tempFilters.search}
                  <button
                    onClick={() => setTempFilters({ ...tempFilters, search: '' })}
                    className="text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200"
                  >
                    <FiX size={14} />
                  </button>
                </motion.div>
              )}
            </motion.div>
          )}

          {/* Фильтры модал */}
          <AnimatePresence>
            {showFilters && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4"
              >
                <motion.div
                  className="w-full max-w-lg bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6"
                  initial={{ scale: 0.95, y: 20 }}
                  animate={{ scale: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="flex justify-between items-center mb-6">
                    <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Filters</h2>
                    <button
                      onClick={() => setShowFilters(false)}
                      className="text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 transition-colors"
                    >
                      <FiX size={24} />
                    </button>
                  </div>
                  <div className="grid grid-cols-1 gap-6">
                    {[
                      { label: 'Category', value: tempFilters.category, list: ['Все', ...CATEGORIES], key: 'category' },
                      { label: 'Duration', value: tempFilters.duration, list: DURATIONS, key: 'duration' },
                      { label: 'Level', value: tempFilters.level, list: LEVELS, key: 'level' }
                    ].map((filter) => (
                      <div key={filter.key}>
                        <p className="font-medium text-gray-700 dark:text-gray-300 text-sm mb-2">{filter.label}</p>
                        <div className="relative">
                          <select
                            value={filter.value}
                            onChange={(e) => setTempFilters({ ...tempFilters, [filter.key]: e.target.value })}
                            className="w-full px-4 py-3 rounded-lg bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 text-gray-900 dark:text-white focus:outline-none focus:border-pink-500 focus:ring-2 focus:ring-pink-500/10 appearance-none transition-all"
                          >
                            {filter.list.map((item) => (
                              <option key={item} className="text-gray-900 dark:text-white">{item}</option>
                            ))}
                          </select>
                          <FiChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 dark:text-gray-500" size={18} />
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="mt-8 flex justify-end gap-3">
                    {filtersApplied && (
                      <motion.button
                        onClick={handleResetFilters}
                        className="px-6 py-3 rounded-lg bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 font-medium hover:bg-gray-200 dark:hover:bg-gray-600 transition-all"
                        whileHover={{ scale: 1.05, y: -1 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        Reset
                      </motion.button>
                    )}
                    <motion.button
                      onClick={handleApplyFilters}
                      className="px-6 py-3 rounded-lg bg-gradient-to-r from-pink-500 to-purple-500 text-white font-medium hover:shadow-lg transition-all"
                      whileHover={{ scale: 1.05, y: -1 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      Apply Filters
                    </motion.button>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Загрузка */}
          {loading && courses.length === 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7 max-w-5xl mx-auto">
              {Array.from({ length: 6 }).map((_, i) => (
                <div
                  key={i}
                  className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 p-5 animate-pulse"
                >
                  <div className="h-48 bg-gray-100 dark:bg-gray-700 rounded-lg mb-4"></div>
                  <div className="h-5 bg-gray-100 dark:bg-gray-700 rounded w-3/4 mb-3"></div>
                  <div className="h-4 bg-gray-100 dark:bg-gray-700 rounded w-1/2 mb-2"></div>
                  <div className="h-4 bg-gray-100 dark:bg-gray-700 rounded w-2/3"></div>
                </div>
              ))}
            </div>
          ) : courses.length > 0 ? (
            <div className="space-y-16">
              {/* Показываем все категории по очереди */}
              {displayCategories.map((category) => {
                const categoryCourses = coursesByCategory[category] || [];
                if (categoryCourses.length === 0 && tempFilters.category !== 'Все') return null;
                if (tempFilters.category !== 'Все' && tempFilters.category !== category) return null;

                return (
                  <motion.div
                    key={category}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="scroll-mt-24" // Отступ для скролла
                  >
                    <div className="mb-8">
                      <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                        {category}
                      </h2>
                      <p className="text-gray-600 dark:text-gray-400">
                        {categoryCourses.length} {categoryCourses.length === 1 ? 'курс' : 
                          categoryCourses.length > 1 && categoryCourses.length < 5 ? 'курса' : 'курсов'} в категории
                      </p>
                    </div>
                    
                    {categoryCourses.length > 0 ? (
                      <>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
                          {categoryCourses.map((course, index) => (
                            <CourseCard key={course._id} course={course} index={index} />
                          ))}
                        </div>
                        
                        <div className="mt-8 pt-6 border-t border-gray-200 dark:border-gray-700 text-center">
                          <p className="text-gray-500 dark:text-gray-400 text-sm">
                            Все курсы категории "{category}" показаны выше
                          </p>
                        </div>
                      </>
                    ) : (
                      <div className="text-center py-12 bg-gray-50 dark:bg-gray-800 rounded-xl">
                        <FiSearch className="w-12 h-12 text-gray-400 dark:text-gray-500 mx-auto mb-4" />
                        <p className="text-gray-600 dark:text-gray-400">
                          Нет курсов в категории "{category}"
                        </p>
                      </div>
                    )}
                  </motion.div>
                );
              })}
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-16 bg-white dark:bg-gray-800 rounded-xl border border-gray-100 dark:border-gray-700 max-w-2xl mx-auto"
            >
              <div className="w-24 h-24 bg-gray-100 dark:bg-gray-700 rounded-full mx-auto mb-4 flex items-center justify-center">
                <FiSearch size={32} className="text-gray-400 dark:text-gray-500" />
              </div>
              <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">No courses found</h3>
              <p className="text-gray-500 dark:text-gray-400 text-sm mb-4">Try adjusting your search or filters</p>
              <motion.button
                onClick={handleResetFilters}
                className="px-6 py-2 bg-pink-500 text-white rounded-lg hover:bg-pink-600 transition-colors"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Reset Filters
              </motion.button>
            </motion.div>
          )}
          
          {loading && courses.length > 0 && (
            <div className="flex justify-center py-8">
              <motion.div
                className="w-8 h-8 border-3 border-pink-500/30 border-t-pink-500 rounded-full"
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 1 }}
              ></motion.div>
            </div>
          )}
          
          {/* AI ассистент */}
          <AIAssistant />
        </div>
      </div>
    </motion.div>
  );
}