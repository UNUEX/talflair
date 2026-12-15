//src/app/university
"use client";
import "@/app/globals.css";
import { motion, AnimatePresence } from "framer-motion";
import React, { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { universities } from './data/index';
import Image from 'next/image';
import AIAssistant from "@/components/ai-assistant";
import Sidebar from "@/components/sidebar";
import { FaSearch,FaBell,FaHeart,FaUser,FaShoppingCart, FaArrowRight, FaFilter, FaGlobe,} from "react-icons/fa";

export default function UniversityPage() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [searchQuery, setSearchQuery] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const headerRef = useRef<HTMLDivElement>(null);
  const router = useRouter();
  const [visible, setVisible] = useState(true); // Always show header, or add scroll logic if needed

  // Add wishlist and cart states to avoid reference errors
  const [wishlist, setWishlist] = useState<any[]>([]);
  const [cart, setCart] = useState<any[]>([]);

  const featuredUniversities = universities.slice(0, 4); // Select first 4 universities for cards

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev === universities.length - 1 ? 0 : prev + 1));
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setMobileMenuOpen(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white text-gray-900 font-sans">

        {/* Sidebar */}
      <Sidebar />
      
      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap');
        body {
          font-family: 'Inter', sans-serif;
        }
        .glassmorphism {
          background: rgba(255, 255, 255, 0.15);
          backdrop-filter: blur(12px);
          border: 1px solid rgba(255, 255, 255, 0.2);
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
        }
        .hover-scale {
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }
        .hover-scale:hover {
          transform: translateY(-6px);
          box-shadow: 0 12px 24px rgba(0, 0, 0, 0.15);
        }
        .gradient-text {
          background: linear-gradient(90deg, #991B1B, #DC2626);
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
        }
        .gradient-bg {
          background: linear-gradient(90deg, #991B1B, #DC2626);
        }
        .custom-checkbox {
          accent-color: #DC2626;
        }
        .custom-select {
          appearance: none;
          background-image: url("data:svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='currentColor'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M19 9l-7 7-7-7' /%3E%3C/svg%3E");
          background-size: 1.5em;
          background-position: calc(100% - 1.3em) center;
          background-repeat: no-repeat;
        }
        .header-shadow {
          box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
        }
      `}</style>
{/* Header */}
      <div 
        ref={headerRef}
        className="w-full bg-red-900 shadow-sm border-b border-red-700 z-[100] "
      >
        <AnimatePresence>      
         {visible && (
            <motion.header

              className="container mx-auto px-4 sm:px-6 py-4 flex items-center justify-between"
            >

              {/* Logo */}
              <div className="flex items-center space-x-3">
                <svg className="w-8 h-8 sm:w-10 sm:h-10" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 2L1 7L5 9.18V15.18L12 19L19 15.18V9.18L21 8L12 3L7 5.18V11H5V5.18L12 2Z" fill="#991B1B"/>
                  <path d="M12 7L8 9V12L12 14L16 12V9L12 7Z" fill="#DC2626"/>
                </svg>
                <h1 className="text-2xl sm:text-3xl font-bold text-white">eduHub</h1>
              </div>

              {/* Desktop Navigation */}
              <nav className="hidden md:flex items-center gap-6">
                {["universities", "scholarships", "contact"].map((section) => (
                  <button
                    key={section}
                    onClick={() => scrollToSection(section)}
                    className="text-gray-300 hover:text-blue-400 text-sm font-medium"
                  >
                    {section.charAt(0).toUpperCase() + section.slice(1)}
                  </button>
                ))}
              </nav>

              {/* Desktop Search and Icons */}
              <div className="flex items-center gap-4">
                <div className="relative">
                  <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 text-sm" />
                  <input
                    type="text"
                    placeholder="Search..."
                    className="pl-10 pr-4 py-2 border border-gray-600 rounded-lg bg-gray-800 text-white text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
                <button className="p-2 text-gray-400 hover:text-blue-400">
                  <FaBell className="text-lg" />
                </button>
                <button className="p-2 text-gray-400 hover:text-blue-400 relative">
                  <FaHeart className="text-lg" />
                  {wishlist.length > 0 && (
                    <span className="absolute top-0 right-0 bg-red-500 text-white text-xs rounded-full px-1">
                      {wishlist.length}
                    </span>
                  )}
                </button>
                <button className="p-2 text-gray-400 hover:text-blue-400 relative">
                  <FaShoppingCart className="text-lg" />
                  {cart.length > 0 && (
                    <span className="absolute top-0 right-0 bg-red-500 text-white text-xs rounded-full px-1">
                      {cart.length}
                    </span>
                  )}
                </button>
                <button className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                  <FaUser className="text-white text-sm" />
                </button>
              </div>

            </motion.header>
          )}
        </AnimatePresence>
      </div>
     
      
      {/* Main Content */}
      <div className="pt-20 sm:pt-24 pb-12">

{/* Hero Section */}
<section id="home" className="relative h-screen flex items-end justify-start overflow-hidden -mt-20 sm:-mt-24">
  {/* Gradient Overlay with Transparent Blur on Left Side */}
  <div 
    className="absolute inset-0 z-10" 
    style={{
      background: 'linear-gradient(to right, rgba(0, 0, 0, 0.8), transparent)',
      backdropFilter: 'blur(2px) brightness(0.6) contrast(1.2)', // Блюр слева, прозрачно справа
      WebkitBackdropFilter: 'blur(8px) brightness(0.6) contrast(1.2)', // Для кросс-браузерной поддержки
    }}
  ></div>

  {/* Background Image with Subtle Parallax Effect */}
  <video
    className="absolute inset-0 w-full h-full object-cover"
    src="/img/stroke.mp4" // ← твой путь к видео
    autoPlay
    loop
    muted
    playsInline
  />


  {/* Left-Aligned Text Block at Bottom, Shifted Right */}
  <motion.div 
    className="relative z-20 px-6 sm:px-8 md:px-12 py-8 max-w-lg sm:max-w-xl md:max-w-2xl mb-12 ml-8 sm:ml-12 md:ml-16"
    initial={{ opacity: 0, x: -60 }}
    animate={{ opacity: 1, x: 0 }}
    transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
  >
    <motion.h1 
      className="text-3xl sm:text-4xl md:text-5xl font-extrabold gradient-text mb-4"
      initial={{ opacity: 0, y: -40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
    >
      Образование в Казахстане
    </motion.h1>
    <motion.p 
      className="text-base sm:text-lg md:text-xl text-white/85 mb-6"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.6 }}
    >
      Откройте мир возможностей с ведущими университетами и программами
    </motion.p>
    <motion.h2 
      className="text-xl sm:text-2xl md:text-3xl font-bold text-white mb-3"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.8 }}
    >
      Ваше будущее начинается здесь
    </motion.h2>
    <motion.p 
      className="text-sm sm:text-base md:text-lg text-white/80 mb-6"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 1 }}
    >
      Исследуйте уникальные образовательные программы и найдите свой путь к успеху.
    </motion.p>
    <div className="w-24 h-1 bg-red-600/80 rounded-sm glow-effect"></div> {/* Decorative glowing underline */}
  </motion.div>

</section>


        {/* University Carousel */}
        <section id="universities" className="py-20 sm:py-24 bg-white">
          <div className="container mx-auto px-4 sm:px-6">
            <motion.h2 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="text-3xl sm:text-4xl md:text-5xl font-bold text-center gradient-text mb-6 sm:mb-8"
            >
              Топ университеты
            </motion.h2>
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-base sm:text-lg text-gray-600 text-center max-w-3xl mx-auto mb-12 sm:mb-16"
            >
              Ведущие вузы Казахстана, где академическое превосходство сочетается с инновациями
            </motion.p>
            
            <div className="relative">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentIndex}
                  initial={{ opacity: 0, x: 100 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -100 }}
                  transition={{ duration: 0.8, ease: "easeInOut" }}
                  className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 items-center"
                >
                  <div className="relative group overflow-hidden rounded-2xl shadow-2xl">
                    <motion.img 
                      src={universities[currentIndex].img} 
                      alt={universities[currentIndex].name}
                      className="w-full h-[300px] sm:h-[400px] object-cover transition-transform duration-500 group-hover:scale-110"
                      whileHover={{ scale: 1.05 }}
                    />
                    <motion.div 
                      className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6 sm:p-8"
                      initial={{ opacity: 0 }}
                      whileHover={{ opacity: 1 }}
                    >
                      <div className="text-white">
                        <h3 className="text-xl sm:text-2xl font-bold">{universities[currentIndex].name}</h3>
                        <p className="text-red-200 text-sm sm:text-base">{universities[currentIndex].description}</p>
                      </div>
                    </motion.div>
                  </div>
                  <div className="p-6 sm:p-8 bg-white/80 glassmorphism rounded-2xl">
                    <h3 className="text-xl sm:text-2xl font-bold gradient-text mb-3 sm:mb-4">{universities[currentIndex].name}</h3>
                    <p className="text-sm sm:text-lg text-gray-700 mb-4 sm:mb-6 leading-relaxed">{universities[currentIndex].description}</p>
                    
                    <div className="grid grid-cols-2 gap-4 mb-4 sm:mb-6">
                      {Object.entries(universities[currentIndex].stats).map(([key, value]: [string, string]) => (
                        <motion.div 
                          key={key} 
                          className="bg-red-50/50 glassmorphism p-3 sm:p-4 rounded-lg hover:bg-red-100/50 transition"
                          whileHover={{ scale: 1.05 }}
                        >
                          <p className="text-xs sm:text-sm text-red-700 capitalize">{key}</p>
                          <p className="text-base sm:text-xl font-bold gradient-text">{value}</p>
                        </motion.div>
                      ))}
                    </div>

                    <div className="mb-4 sm:mb-6">
                      <h4 className="font-semibold gradient-text mb-2 sm:mb-3 text-sm sm:text-base">Ключевые программы:</h4>
                      <div className="flex flex-wrap gap-2 sm:gap-3">
                        {universities[currentIndex].programs.undergraduate.slice(0, 4).map((program: string, i: number) => (
                          <motion.span 
                            key={i} 
                            className="bg-red-100/50 glassmorphism text-red-800 text-xs sm:text-sm px-3 sm:px-4 py-1.5 sm:py-2 rounded-full"
                            whileHover={{ scale: 1.1 }}
                          >
                            {program}
                          </motion.span>
                        ))}
                      </div>
                    </div>
                    
                    <motion.button
                      whileHover={{ scale: 1.1, boxShadow: "0 0 20px rgba(220, 38, 38, 0.4)" }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => router.push(`/university/${universities[currentIndex].id}`)}
                      className="bg-gradient-to-r from-red-600 to-red-800 text-white font-medium py-2 sm:py-3 px-6 sm:px-8 rounded-full transition shadow-md text-sm sm:text-base"
                    >
                      Подробнее
                    </motion.button>
                  </div>
                </motion.div>
              </AnimatePresence>
              
              <div className="flex justify-center mt-8 sm:mt-10 space-x-2 sm:space-x-3">
               {universities.map((_: any, index: number) => (
                  <motion.button
                    key={index}
                    onClick={() => setCurrentIndex(index)}
                    className={`w-3 h-3 sm:w-4 sm:h-4 rounded-full transition-all duration-300 ${currentIndex === index ? 'bg-gradient-to-r from-red-600 to-red-800 scale-125' : 'bg-red-200/50'}`}
                    whileHover={{ scale: 1.3 }}
                    whileTap={{ scale: 0.9 }}
                  />
                ))}
              </div>
            </div>
          </div>
        </section>

{/* Глобальный блок исследования университетов */}
<motion.section 
  className="py-24 bg-gradient-to-b from-white via-gray-50 to-white relative overflow-hidden"
  initial={{ opacity: 0 }}
  whileInView={{ opacity: 1 }}
  viewport={{ once: true }}
  transition={{ duration: 1 }}
>
  {/* Декоративные элементы */}
  <div className="absolute top-0 left-0 w-64 h-64 bg-gradient-to-br from-red-100/20 to-red-300/10 rounded-full -translate-x-32 -translate-y-32 blur-3xl"></div>
  <div className="absolute bottom-0 right-0 w-96 h-96 bg-gradient-to-tl from-blue-100/20 to-blue-300/10 rounded-full translate-x-48 translate-y-48 blur-3xl"></div>
  
  <div className="container mx-auto px-4 sm:px-6 relative z-10">
    {/* Заголовок с анимацией */}
    <motion.div
      initial={{ opacity: 0, y: -30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      className="text-center mb-16"
    >

      
      <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
        Откройте мир <span className="relative">
          <span className="gradient-text">образования</span>
          <motion.span
            className="absolute -bottom-2 left-0 w-full h-1 bg-gradient-to-r from-red-600 to-red-800 rounded-full"
            initial={{ width: 0 }}
            whileInView={{ width: "100%" }}
            viewport={{ once: true }}
            transition={{ delay: 0.5, duration: 1 }}
          />
        </span>
      </h2>
      
      <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
        От престижных университетов Европы до инновационных вузов Азии — 
        найдите своё идеальное место для обучения среди тысяч программ по всему миру.
      </p>
    </motion.div>
    
    {/* Основной контент */}
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
      {/* Левая колонка - Визуальная история */}
      <motion.div
        initial={{ opacity: 0, x: -50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="relative"
      >
        {/* Основное изображение */}
        <div className="relative rounded-3xl overflow-hidden shadow-2xl">
          <img 
            src="https://images.unsplash.com/photo-1541336032412-2048a678540d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
            alt="Студенты в университетском кампусе"
            className="w-full h-[400px] object-cover transform hover:scale-105 transition-transform duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent"></div>
          
          {/* Наложение с текстом */}
          <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
            <div className="flex items-center space-x-3 mb-3">
              <div className="w-12 h-12 rounded-full bg-gradient-to-r from-red-600 to-red-800 flex items-center justify-center">
                <FaGlobe className="text-xl" />
              </div>
              <div>
                <h3 className="text-xl font-bold">Международное сообщество</h3>
                <p className="text-white/80 text-sm">Студенты из 120+ стран</p>
              </div>
            </div>
          </div>
        </div>
        
        {/* Декоративные элементы */}
        <motion.div
          className="absolute -top-6 -right-6 w-32 h-32 rounded-2xl overflow-hidden border-4 border-white shadow-xl"
          initial={{ opacity: 0, scale: 0 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6, type: "spring" }}
        >
          <img 
            src="https://images.unsplash.com/photo-1541336032412-2048a678540d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
            alt="Университетская библиотека"
            className="w-full h-full object-cover"
          />
        </motion.div>
        
        <motion.div
          className="absolute -bottom-4 -left-4 w-40 h-40 rounded-2xl overflow-hidden border-4 border-white shadow-xl"
          initial={{ opacity: 0, scale: 0 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.8, type: "spring" }}
        >
          <img 
            src="https://images.unsplash.com/photo-1562774053-701939374585?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
            alt="Выпускная церемония"
            className="w-full h-full object-cover"
          />
        </motion.div>
      </motion.div>
      
      {/* Правая колонка - Контент */}
      <motion.div
        initial={{ opacity: 0, x: 50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.4 }}
        className="space-y-8"
      >
        {/* Карточки преимуществ */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {[
            {
              icon: "🎯",
              title: "Личный подход",
              description: "Индивидуальные рекомендации по выбору вуза и программы",
              color: "from-red-500 to-red-600"
            },
            {
              icon: "📚",
              title: "600+ программ",
              description: "От бакалавриата до докторантуры на всех континентах",
              color: "from-blue-500 to-blue-600"
            },
            {
              icon: "💼",
              title: "Карьерный рост",
              description: "Партнёрства с ведущими компаниями для стажировок",
              color: "from-green-500 to-green-600"
            },
            {
              icon: "🏆",
              title: "Топ-рейтинги",
              description: "Университеты из мировых рейтингов QS и Times",
              color: "from-purple-500 to-purple-600"
            }
          ].map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6 + index * 0.1 }}
              className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-shadow duration-300 border border-gray-100"
              whileHover={{ y: -8, transition: { type: "spring", stiffness: 300 } }}
            >
              <div className={`inline-flex items-center justify-center w-14 h-14 rounded-xl bg-gradient-to-r ${item.color} mb-4`}>
                <span className="text-2xl">{item.icon}</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">{item.title}</h3>
              <p className="text-gray-600 leading-relaxed">{item.description}</p>
            </motion.div>
          ))}
        </div>
        
        {/* Цитата */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 1 }}
          className="relative p-8 bg-gradient-to-r from-gray-50 to-white rounded-2xl border-l-4 border-red-600 shadow-md"
        >
          <div className="absolute -top-4 left-8 w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-md">
            <span className="text-red-600 text-xl">❝</span>
          </div>
          <p className="text-lg italic text-gray-700 mb-4 leading-relaxed">
            "Образование за рубежом — это не просто учёба, это трансформация личности, 
            открытие новых горизонтов и создание международных связей на всю жизнь."
          </p>
          <div className="flex items-center">
            <div className="w-10 h-10 rounded-full bg-gradient-to-r from-red-600 to-red-800 flex items-center justify-center text-white font-bold mr-3">
              АД
            </div>
            <div>
              <p className="font-semibold text-gray-900">Алексей Дмитриев</p>
              <p className="text-gray-600 text-sm">Выпускник Stanford University</p>
            </div>
          </div>
        </motion.div>
        
        {/* Призыв к действию */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 1.2 }}
          className="pt-6"
        >
          <div className="flex flex-col sm:flex-row gap-4">
            <motion.button
              onClick={() => router.push('/university/explore')}
              whileHover={{ 
                scale: 1.05, 
                boxShadow: '0 20px 40px rgba(220, 38, 38, 0.3)',
                transition: { type: "spring", stiffness: 300 }
              }}
              whileTap={{ scale: 0.95 }}
              className="group relative bg-gradient-to-r from-red-600 to-red-800 text-white font-semibold py-5 px-10 rounded-xl text-lg transition-all overflow-hidden"
            >
              <span className="relative z-10 flex items-center justify-center">
                <FaGlobe className="mr-3 text-xl" />
                Исследовать университеты мира
                <FaArrowRight className="ml-3 group-hover:translate-x-2 transition-transform" />
              </span>
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-red-700 to-red-900 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                initial={false}
              />
            </motion.button>
            
            <motion.button
              onClick={() => router.push('/scholarships')}
              whileHover={{ 
                scale: 1.05,
                transition: { type: "spring", stiffness: 300 }
              }}
              whileTap={{ scale: 0.95 }}
              className="bg-white border-2 border-red-600 text-red-600 font-semibold py-5 px-10 rounded-xl text-lg hover:bg-red-50 transition-all"
            >
              <span className="flex items-center justify-center">
                💰
                <span className="ml-2">Найти стипендии</span>
              </span>
            </motion.button>
          </div>
          
          <p className="text-center text-gray-500 text-sm mt-6">
            Присоединяйтесь к 10,000+ студентов, которые уже нашли свой путь с нами
          </p>
        </motion.div>
      </motion.div>
    </div>
   </div>
 </motion.section>


        {/* Contact Section */}
        <section id="contact" className="py-20 sm:py-24 bg-gradient-to-r from-red-600 to-red-800 text-white">
          <div className="container mx-auto px-4 sm:px-6">
            <div className="max-w-6xl mx-auto">
              <motion.h2 
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="text-3xl sm:text-4xl md:text-5xl font-bold text-center text-white mb-8 sm:mb-12"
              >
                Связаться с нами
              </motion.h2>
              
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8"
              >
                <div className="lg:col-span-1 bg-white/10 glassmorphism p-6 sm:p-8 rounded-2xl">
                  <h3 className="text-xl sm:text-2xl font-semibold mb-4 sm:mb-6 text-white">Наши контакты</h3>
                  <p className="mb-4 sm:mb-6 text-white/80 text-sm sm:text-base">Есть вопросы? Мы здесь, чтобы помочь вам на каждом этапе.</p>
                  
                  <div className="space-y-4 sm:space-y-6">
                    {[
                      { icon: "M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z", label: "Email", value: "info@kzeducation.edu" },
                      { icon: "M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z", label: "Phone", value: "+7 (777) 123-4567" },
                      { icon: "M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z M15 11a3 3 0 11-6 0 3 3 0 016 0z", label: "Address", value: "Astana, Kazakhstan" }
                    ].map((contact, index) => (
                      <motion.div 
                        key={index} 
                        className="flex items-start"
                        whileHover={{ x: 5 }}
                      >
                        <div className="text-white/80 mr-3 sm:mr-4 mt-1">
                          <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={contact.icon}></path>
                          </svg>
                        </div>
                        <div>
                          <p className="font-medium text-white text-sm sm:text-base">{contact.label}</p>
                          <p className="text-white/80 text-sm sm:text-base">{contact.value}</p>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                  
                  <div className="mt-6 sm:mt-8">
                    <h4 className="font-semibold text-white mb-3 sm:mb-4 text-sm sm:text-base">Следите за нами</h4>
                    <div className="flex space-x-3 sm:space-x-4">
                      {[
                        "M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z",
                        "M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z",
                        "M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z",
                        "M22.675 0h-21.35c-.732 0-1.325.593-1.325 1.325v21.351c0 .731.593 1.324 1.325 1.324h11.495v-9.294h-3.128v-3.622h3.128v-2.671c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.313h3.587l-.467 3.622h-3.12v9.293h6.116c.73 0 1.323-.593 1.323-1.325v-21.35c0-.732-.593-1.325-1.325-1.325z"
                      ].map((path, index) => (
                        <motion.a 
                          key={index} 
                          href="#" 
                          className="bg-white/20 glassmorphism p-2 sm:p-2.5 rounded-full transition"
                          whileHover={{ scale: 1.2, rotate: 5 }}
                          whileTap={{ scale: 0.9 }}
                        >
                          <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="currentColor" viewBox="0 0 24 24">
                            <path d={path}></path>
                          </svg>
                        </motion.a>
                      ))}
                    </div>
                  </div>
                </div>
                
                <div className="lg:col-span-2">
                  <h3 className="text-xl sm:text-2xl font-semibold mb-4 sm:mb-6 text-white">Отправьте сообщение</h3>
                  <div className="space-y-4 sm:space-y-6">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                      {[
                        { id: "name", label: "Имя", placeholder: "Ваше имя" },
                        { id: "email", label: "Email", placeholder: "Your email", type: "email" }
                      ].map((field) => (
                        <div key={field.id}>
                          <label htmlFor={field.id} className="block mb-1 sm:mb-2 text-white/80 text-sm sm:text-base">{field.label}</label>
                          <motion.input 
                            type={field.type || "text"} 
                            id={field.id} 
                            className="w-full px-4 sm:px-5 py-2 sm:py-3 rounded-lg bg-white/10 glassmorphism border-none focus:outline-none focus:ring-2 focus:ring-white/50 text-white placeholder-white/50 text-sm sm:text-base"
                            placeholder={field.placeholder}
                            whileFocus={{ scale: 1.02 }}
                          />
                        </div>
                      ))}
                    </div>
                    
                    <div>
                      <label htmlFor="тема" className="block mb-1 sm:mb-2 text-white/80 text-sm sm:text-base">Тема</label>
                      <motion.input 
                        type="text" 
                        id="тема" 
                        className="w-full px-4 sm:px-5 py-2 sm:py-3 rounded-lg bg-white/10 glassmorphism border-none focus:outline-none focus:ring-2 focus:ring-white/50 text-white placeholder-white/50 text-sm sm:text-base"
                        placeholder="Тема"
                        whileFocus={{ scale: 1.02 }}
                      />
                    </div>
                    
                    <div>
                      <label htmlFor="message" className="block mb-1 sm:mb-2 text-white/80 text-sm sm:text-base">Сообщение</label>
                      <motion.textarea 
                        id="message" 
                        rows={5}
                        className="w-full px-4 sm:px-5 py-2 sm:py-3 rounded-lg bg-white/10 glassmorphism border-none focus:outline-none focus:ring-2 focus:ring-white/50 text-white placeholder-white/50 text-sm sm:text-base"
                        placeholder="Ваше сообщение"
                        whileFocus={{ scale: 1.02 }}
                      ></motion.textarea>
                    </div>
                    
                    <motion.button 
                      type="submit"
                      className="bg-white text-red-600 hover:bg-gray-100 font-semibold py-2 sm:py-3 px-6 sm:px-8 rounded-full transition shadow-md text-sm sm:text-base"
                      whileHover={{ scale: 1.1, boxShadow: "0 0 20px rgba(255, 255, 255, 0.4)" }}
                      whileTap={{ scale: 0.95 }}
                    >
                      Отправить
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>
      </div>
       <AIAssistant />
    </div>
  );
}