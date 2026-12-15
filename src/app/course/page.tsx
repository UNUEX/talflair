//app/course/page.tsx
"use client";
import React, { useState, useEffect, useMemo, useCallback, useRef } from "react";
import { FaCrown, FaPlay, FaRegCheckCircle, FaRocket, FaUserGraduate } from "react-icons/fa";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import Header from "./sections/Header";
import SearchSection from "./sections/SearchSection";
import FeaturedCourses from "./sections/FeaturedCourses";
import PopularDirections from "./sections/PopularDirections";
import TopInstructors from "./sections/TopInstructors";
import Pricing from "./sections/Pricing";
import FAQ from "./sections/FAQ";
import PartnersSection from "./sections/PartnersSection";
import AIAssistant from "@/components/ai-assistant";
import Sidebar from "@/components/sidebar";
import ParticlesCanvas from "./sections/ui/ParticlesCanvas";

// Static data - вынесено за пределы компонента
const instructors = [
  {
    name: "Эйзен Браун",
    role: "Senior Full-Stack Developer",
    avatar: "/img/inst1.png",
    rating: 4.9,
    courses: 12,
    students: 5400,
    badges: ["Эксперт", "Mentor", "AWS Certified"],
    weeklyRank: 1,
    monthlyRank: 2,
    yearlyRank: 1,
  },
  {
    name: "Джулия Андерсон",
    role: "Lead Data Scientist",
    avatar: "/img/inst2.jpg",
    rating: 4.8,
    courses: 8,
    students: 3200,
    badges: ["PhD", "ML Expert", "Kaggle Master"],
    weeklyRank: 2,
    monthlyRank: 1,
    yearlyRank: 3,
  },
  {
    name: "Мария Лопес",
    role: "Senior UX Researcher",
    avatar: "/img/inst3.jpg",
    rating: 4.7,
    courses: 5,
    students: 2800,
    badges: ["Figma Pro", "Design Sprint"],
    weeklyRank: 3,
    monthlyRank: 3,
    yearlyRank: 5,
  },
  {
    name: "Алисия Родригес",
    role: "Product Manager",
    avatar: "/img/inst4.jpg",
    rating: 4.6,
    courses: 7,
    students: 4100,
    badges: ["Agile Coach", "PMI Certified"],
    monthlyRank: 4,
    yearlyRank: 2,
  },
];

const plans = [
  {
    name: "Free",
    price: "0₸",
    periodPrice: {
      monthly: "0₸",
      yearly: "0₸"
    },
    features: [
      { text: "Доступ к 5 базовым курсам", included: true },
      { text: "Базовая поддержка через email", included: true },
      { text: "Ограниченные материалы", included: true },
      { text: "Сертификаты по окончании", included: false },
      { text: "AI Ассистент (базовый)", included: true },
      { text: "Оффлайн доступ к материалам", included: false },
    ],
    popular: false,
    icon: <FaRegCheckCircle className="w-8 h-8 text-gray-400" />,
    description: "Попробуйте платформу бесплатно",
  },
  {
    name: "Pro",
    price: "3000₸",
    periodPrice: {
      monthly: "3000₸",
      yearly: "28 800₸" // -20%
    },
    features: [
      { text: "Доступ ко всем курсам", included: true, highlight: true },
      { text: "Сертификаты по окончании", included: true },
      { text: "Приоритетная поддержка 24/7", included: true },
      { text: "Практические задания с проверкой", included: true },
      { text: "AI Ассистент (расширенный)", included: true },
      { text: "Оффлайн доступ к материалам", included: true },
      { text: "Персональная дорожная карта", included: true },
    ],
    popular: true,
    icon: <FaRocket className="w-8 h-8 text-blue-400" />,
    description: "Для серьёзного обучения",
    savings: "3 600₸"
  },
  {
    name: "Enterprise",
    price: "По запросу",
    features: [
      { text: "Корпоративный доступ для команды", included: true },
      { text: "Персональный менеджер", included: true },
      { text: "Кастомные программы обучения", included: true },
      { text: "Подробная аналитика прогресса", included: true },
      { text: "AI Ассистент (персональный)", included: true },
      { text: "Оффлайн доступ для всех сотрудников", included: true },
      { text: "Интеграция с корпоративными системами", included: true },
    ],
    popular: false,
    icon: <FaCrown className="w-8 h-8 text-purple-400" />,
    description: "Для компаний и организаций",
  },
];

const faqs = [
  {
    question: "Как получить сертификат по окончании курса?",
    answer: "После успешного прохождения всех заданий и финального теста вы получите сертификат в цифровом формате, который можно добавить в LinkedIn или распечатать. Сертификаты выдаются автоматически в течение 24 часов после завершения курса.",
    category: "general",
    tags: ["сертификат", "завершение", "LinkedIn"]
  },
  {
    question: "Можно ли оплатить корпоративно для всей команды?",
    answer: "Да, мы предлагаем корпоративные решения для команд от 5 человек. Свяжитесь с нашей командой продаж для получения индивидуального предложения, которое включает специальные условия и скидки для компаний.",
    category: "pricing",
    tags: ["корпоративный", "оплата", "команда"]
  },
  {
    question: "Есть ли возможность учиться оффлайн?",
    answer: "Да, в тарифах Pro и Enterprise доступно скачивание материалов для оффлайн обучения. Вы можете скачивать видеоуроки, презентации и материалы для самостоятельного изучения.",
    category: "courses",
    tags: ["оффлайн", "скачивание", "материалы"]
  },
  {
    question: "Как получить помощь от преподавателя?",
    answer: "В тарифе Pro доступна приоритетная поддержка через чат 24/7. В тарифе Free — базовая поддержка через email в течение 48 часов. Также на всех курсах есть форумы для обсуждения с другими студентами.",
    category: "general",
    tags: ["поддержка", "преподаватель", "помощь", "важно"]
  },
];

const categories = ["Все", "IT", "Маркетинг", "Дизайн", "Data Science", "Soft Skills"];

interface Course {
  _id: string;
  title: string;
  instructor: string;
  rating: number;
  image: string;
  category: string;
  duration: string;
  students: number;
  price: number;
  level: string;
  description: string;
  slug: string;
  isPublished: boolean;
}

interface SearchResult {
  type: "course" | "instructor" | "category";
  id: string;
  title: string;
  description: string;
}

const CoursePage = () => {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");
  const [showSearchResults, setShowSearchResults] = useState(false);
  const [activeCat, setActiveCat] = useState("Все");
  const [activeCourseIndex, setActiveCourseIndex] = useState(0);
  const [searchResults, setSearchResults] = useState<SearchResult[]>([]);
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);
  
  // Ref для таймера автопрокрутки
  const autoScrollTimerRef = useRef<NodeJS.Timeout | null>(null);
  
  // Оптимизированная версия useMemo для популярных направлений
  const popularDirections = useMemo(() => {
    const directionStats = [
      { 
        title: "Frontend", 
        count: 0, 
        icon: "💻", 
        category: "IT",
        growth: 45,
        description: "Современные фреймворки и лучшие практики разработки интерфейсов",
        tags: ["React", "Vue", "TypeScript", "SPA"],
        students: 0
      },
      { 
        title: "Machine Learning", 
        count: 0, 
        icon: "🤖", 
        category: "Data Science",
        growth: 68,
        description: "Искусственный интеллект и анализ данных с Python",
        tags: ["Python", "TensorFlow", "Neural Networks", "AI"],
        students: 0
      },
      { 
        title: "Digital Маркетинг", 
        count: 0, 
        icon: "📈", 
        category: "Маркетинг",
        growth: 32,
        description: "Продвижение в соцсетях и аналитика digital-кампаний",
        tags: ["SMM", "SEO", "Analytics", "Ads"],
        students: 0
      },
      { 
        title: "UX/UI Дизайн", 
        count: 0, 
        icon: "🎨", 
        category: "Дизайн",
        growth: 52,
        description: "Создание удобных интерфейсов и продуктовых решений",
        tags: ["Figma", "User Research", "Prototyping", "UI"],
        students: 0
      },
    ];

    // Используем временные переменные для оптимизации
    const tempCounts = [0, 0, 0, 0];
    const tempStudents = [0, 0, 0, 0];

    courses.forEach((course: Course) => {
      const cat = course.category?.toLowerCase() || '';
      const students = course.students || 0;
      
      if (cat.includes('frontend') || cat.includes('backend') || cat.includes('full stack') || 
          cat.includes('web development') || cat === 'it' || cat.includes('tech')) {
        tempCounts[0]++;
        tempStudents[0] += students;
      } else if (cat.includes('data science') || cat.includes('machine learning') || 
                 cat.includes('ai') || cat.includes('artificial intelligence')) {
        tempCounts[1]++;
        tempStudents[1] += students;
      } else if (cat.includes('маркетинг') || cat.includes('marketing') || 
                 cat.includes('seo') || cat.includes('smm') || cat.includes('digital')) {
        tempCounts[2]++;
        tempStudents[2] += students;
      } else if (cat.includes('дизайн') || cat.includes('design') || 
                 cat.includes('ux/ui') || cat.includes('ui/ux') || cat.includes('graphic')) {
        tempCounts[3]++;
        tempStudents[3] += students;
      }
    });

    // Присваиваем результаты
    directionStats.forEach((dir, index) => {
      dir.count = tempCounts[index];
      dir.students = tempStudents[index] || tempCounts[index] * 100;
    });

    return directionStats;
  }, [courses]);

  // Оптимизированная загрузка курсов с debounce
  useEffect(() => {
    let isMounted = true;
    
    const fetchCourses = async () => {
      try {
        setLoading(true);
        const response = await fetch('http://localhost:5000/api/courses', {
          credentials: 'include',
          signal: AbortSignal.timeout(5000) // Таймаут 5 секунд
        });
        
        if (!isMounted) return;
        
        if (response.ok) {
          const data = await response.json();
          
          let coursesArray = data.courses || data || [];
          
          if (!Array.isArray(coursesArray)) {
            console.warn('Expected array but got:', typeof coursesArray, coursesArray);
            coursesArray = [];
          }
          
          // Оптимизированная фильтрация и маппинг
          const publishedCourses = coursesArray
            .filter((course: any) => course.isPublished !== false)
            .map((course: any) => ({
              _id: course._id || course.id || Date.now().toString(),
              title: course.title || 'Без названия',
              instructor: course.instructor || 'Неизвестный преподаватель',
              rating: typeof course.rating === 'number' ? Math.min(Math.max(course.rating, 0), 5) : 4.5,
              image: course.image || '/images/course-placeholder.jpg',
              category: course.category || 'IT',
              duration: course.duration || 'Не указано',
              students: Math.max(0, typeof course.students === 'number' ? course.students : 0),
              price: Math.max(0, typeof course.price === 'number' ? course.price : 0),
              level: course.level || 'Начинающий',
              description: typeof course.description === 'object' 
                ? (course.description?.title || course.description?.content || 'Описание курса')
                : (course.description || 'Описание курса'),
              slug: course.slug || course._id || '',
              isPublished: course.isPublished !== false
            }));
          
          if (isMounted) {
            setCourses(publishedCourses);
          }
        } else {
          console.error('Ошибка загрузки курсов');
          if (isMounted) setCourses([]);
        }
      } catch (error) {
        console.error('Ошибка:', error);
        if (isMounted) setCourses([]);
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    // Добавляем небольшую задержку для предотвращения race conditions
    const timer = setTimeout(fetchCourses, 100);
    
    return () => {
      isMounted = false;
      clearTimeout(timer);
    };
  }, []);

  // Оптимизированный фильтр курсов
  const filteredCourses = useMemo(() => {
    if (!searchQuery && activeCat === "Все") {
      return courses.slice(0, 10); // Ограничиваем количество курсов для производительности
    }
    
    const query = searchQuery.toLowerCase();
    return courses.filter((course: Course) => {
      const matchesSearch = query ? 
        (course.title.toLowerCase().includes(query) || 
         course.instructor.toLowerCase().includes(query)) : true;
      const matchesCategory = activeCat === "Все" || course.category === activeCat;
      return matchesSearch && matchesCategory;
    }).slice(0, 10); // Ограничиваем количество результатов
  }, [searchQuery, activeCat, courses]);

  // Оптимизированная обработка автопрокрутки
  useEffect(() => {
    if (filteredCourses.length > 1) {
      // Очищаем предыдущий таймер
      if (autoScrollTimerRef.current) {
        clearInterval(autoScrollTimerRef.current);
      }
      
      autoScrollTimerRef.current = setInterval(() => {
        setActiveCourseIndex(prev => 
          prev === filteredCourses.length - 1 ? 0 : prev + 1
        );
      }, 6000);
      
      return () => {
        if (autoScrollTimerRef.current) {
          clearInterval(autoScrollTimerRef.current);
        }
      };
    }
  }, [filteredCourses.length]);

  // Оптимизированная функция поиска с debounce
  const handleSearch = useCallback((query: string) => {
    setSearchQuery(query);
    
    if (query.length < 2) {
      setSearchResults([]);
      setShowSearchResults(false);
      return;
    }

    const results: SearchResult[] = [];
    const q = query.toLowerCase();

    // Ограничиваем количество проверяемых курсов
    courses.slice(0, 50).forEach((course: Course) => {
      if (course.title.toLowerCase().includes(q)) {
        results.push({ 
          type: "course" as const, 
          id: course._id, 
          title: course.title, 
          description: course.instructor 
        });
      }
    });

    instructors.forEach((instructor) => {
      if (instructor.name.toLowerCase().includes(q)) {
        results.push({ 
          type: "instructor" as const, 
          id: instructor.name, 
          title: instructor.name, 
          description: instructor.role 
        });
      }
    });

    categories.forEach((category) => {
      if (category.toLowerCase().includes(q) && category !== "Все") {
        results.push({ 
          type: "category" as const, 
          id: category, 
          title: category, 
          description: `${courses.filter((c: Course) => c.category === category).length} курсов` 
        });
      }
    });

    setSearchResults(results.slice(0, 5));
    setShowSearchResults(results.length > 0);
  }, [courses]);

  const handleResultClick = useCallback((result: SearchResult) => {
    switch (result.type) {
      case "course":
        const course = courses.find(c => c._id === result.id);
        if (course) {
          router.push(`/course/platform/${course.slug}`);
        }
        break;
      case "instructor":
        router.push(`/course/platform/catalog?instructor=${encodeURIComponent(result.title)}`);
        break;
      case "category":
        router.push(`/course/platform/catalog?category=${result.id}`);
        break;
    }
    setShowSearchResults(false);
  }, [courses, router]);

  // Очистка при размонтировании
  useEffect(() => {
    return () => {
      if (autoScrollTimerRef.current) {
        clearInterval(autoScrollTimerRef.current);
      }
    };
  }, []);

  return (
    <div className="relative min-h-screen text-gray-100 bg-[#05060a]">

      {/* Header with Hero */}
      <Header coursesCount={courses.length} />

      {/* Partners Section */}
      <PartnersSection />

      {/* Main Content */}
      <main className="relative z-10 max-w-7xl mx-auto px-4 space-y-24 pb-24">
        {/* Search and Categories */}
        <SearchSection
          categories={categories}
          activeCat={activeCat}
          setActiveCat={setActiveCat}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          showSearchResults={showSearchResults}
          setShowSearchResults={setShowSearchResults}
          searchResults={searchResults}
          setSearchResults={setSearchResults}
          courses={courses}
          instructors={instructors}
          handleResultClick={handleResultClick}
        />

        {/* Featured Courses */}
        <FeaturedCourses
          courses={courses}
          loading={loading}
          activeCourseIndex={activeCourseIndex}
          setActiveCourseIndex={setActiveCourseIndex}
          filteredCourses={filteredCourses}
        />

        {/* Popular Directions */}
        <PopularDirections popularDirections={popularDirections} />

        {/* Top Instructors */}
        <TopInstructors instructors={instructors} />

        {/* Pricing */}
        <Pricing plans={plans} />

        {/* FAQ */}
        <FAQ faqs={faqs} />
      </main>

      {/* AI Assistant */}
      <AIAssistant />

      {/* Sidebar */}
      <Sidebar />
    </div>
  );
};

export default CoursePage;