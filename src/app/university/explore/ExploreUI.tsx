// university/explore/ExploreUI.tsx
"use client";
import "@/app/globals.css";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import { useState } from "react";
import Sidebar from "@/components/sidebar";
import AIAssistant from "@/components/ai-assistant";
import { 
  FaGlobe, 
  FaSearch, 
  FaMapMarkerAlt, 
  FaUniversity, 
  FaUsers, 
  FaFlag, 
  FaArrowRight,
  FaFilter,
  FaChevronLeft,
  FaHeart,
  FaShoppingCart,
  FaGraduationCap,
  FaStar,
  FaCrown,
  FaChartLine,
  FaMoon,
  FaSun
} from "react-icons/fa";
import { universitiesByCountry } from "../data";

interface Country {
  id: string;
  name: string;
  flag: string;
  description: string;
  popularFields: string[];
  color: string;
  bgColor: string;
}

interface University {
  id: number;
  name: string;
  description: string;
  city: string;
  established: string;
  img: string;
  stats: {
    ranking: string;
    students: string;
  };
  programs: {
    undergraduate: string[];
    graduate: string[];
  };
  languages: string[];
}

interface LanguageOption {
  label: string;
  key: string;
}

interface ProgramOption {
  label: string;
  key: string;
}

interface ExploreUIProps {
  activeTab: 'countries' | 'universities';
  selectedCountry: string | null;
  searchQuery: string;
  visibleUniversities: number;
  wishlist: number[];
  cart: number[];
  tempCity: string;
  tempProgram: string;
  tempLanguages: string[];
  tempRanking: string;
  currentCountry: Country | null | undefined;
  currentUniversities: University[];
  filteredCountries: Country[];
  filteredUniversities: University[];
  availableLanguages: LanguageOption[];
  availableCities: string[];
  availablePrograms: ProgramOption[];
  handleCountrySelect: (countryId: string) => void;
  handleBackToCountries: () => void;
  setSearchQuery: (query: string) => void;
  setVisibleUniversities: (count: number | ((prev: number) => number)) => void;
  setTempCity: (city: string) => void;
  setTempProgram: (program: string) => void;
  setTempRanking: (ranking: string) => void;
  handleLanguageChange: (lang: string) => void;
  applyFilters: () => void;
  resetFilters: () => void;
  toggleWishlist: (id: number) => void;
  toggleCart: (id: number) => void;
}

// Компонент с анимированными частицами
const FloatingParticles = ({ isDarkMode = false }: { isDarkMode?: boolean }) => {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none">
      {/* Градиентные фоновые элементы */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-red-500/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-orange-500/5 rounded-full blur-3xl" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-r from-red-500/10 via-transparent to-orange-500/10 rounded-full blur-3xl" />
      
      {/* Анимированные частицы */}
      {[...Array(20)].map((_, i) => (
        <motion.div
          key={i}
          className={`absolute w-1 h-1 ${isDarkMode ? 'bg-yellow-500/30' : 'bg-red-500/20'} rounded-full`}
          initial={{
            x: typeof window !== 'undefined' ? Math.random() * window.innerWidth : 0,
            y: typeof window !== 'undefined' ? Math.random() * window.innerHeight : 0,
            scale: Math.random() * 0.5 + 0.5,
          }}
          animate={{
            y: [null, Math.random() * -100],
            x: [null, Math.random() * 50 - 25],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: Math.random() * 10 + 10,
            repeat: Infinity,
            ease: "linear",
            delay: Math.random() * 5,
          }}
        />
      ))}
    </div>
  );
};

// Функции для получения цветов карточек в зависимости от режима
const getCountryCardBgColor = (country: Country, isDarkMode: boolean) => {
  if (isDarkMode) {
    // Темные версии цветов из оригинального кода
    switch (country.id) {
      case 'usa':
        return 'from-gray-900 via-gray-800 to-gray-900';
      case 'uk':
        return 'from-gray-900 via-gray-800 to-gray-900';
      case 'germany':
        return 'from-gray-900 via-gray-800 to-gray-900';
      case 'france':
        return 'from-gray-900 via-gray-800 to-gray-900';
      case 'canada':
        return 'from-gray-900 via-gray-800 to-gray-900';
      case 'australia':
        return 'from-gray-900 via-gray-800 to-gray-900';
      default:
        return 'from-gray-900 via-gray-800 to-gray-900';
    }
  } else {
    // Светлые версии цветов из оригинального кода
    switch (country.id) {
      case 'usa':
        return 'bg-gradient-to-br from-blue-50 to-red-50';
      case 'uk':
        return 'bg-gradient-to-br from-red-50 to-blue-50';
      case 'germany':
        return 'bg-gradient-to-br from-yellow-50 to-red-50';
      case 'france':
        return 'bg-gradient-to-br from-blue-50 to-red-50';
      case 'canada':
        return 'bg-gradient-to-br from-red-50 to-white';
      case 'australia':
        return 'bg-gradient-to-br from-green-50 to-yellow-50';
      default:
        return 'bg-gradient-to-br from-gray-50 to-white';
    }
  }
};

const getCountryCardTextColor = (country: Country, isDarkMode: boolean) => {
  if (isDarkMode) {
    return 'text-white';
  } else {
    switch (country.id) {
      case 'usa':
        return 'text-gray-900';
      case 'uk':
        return 'text-gray-900';
      case 'germany':
        return 'text-gray-900';
      case 'france':
        return 'text-gray-900';
      case 'canada':
        return 'text-gray-900';
      case 'australia':
        return 'text-gray-900';
      default:
        return 'text-gray-900';
    }
  }
};

const getCountryGradientColor = (country: Country, isDarkMode: boolean) => {
  if (isDarkMode) {
    // Темные градиенты
    switch (country.id) {
      case 'usa':
        return 'from-blue-500 to-red-500';
      case 'uk':
        return 'from-red-500 to-blue-500';
      case 'germany':
        return 'from-yellow-500 to-red-500';
      case 'france':
        return 'from-blue-500 to-red-500';
      case 'canada':
        return 'from-red-500 to-white';
      case 'australia':
        return 'from-green-500 to-yellow-500';
      default:
        return 'from-gray-500 to-gray-400';
    }
  } else {
    // Светлые градиенты из оригинального кода
    switch (country.id) {
      case 'usa':
        return 'from-blue-400 to-red-400';
      case 'uk':
        return 'from-red-400 to-blue-400';
      case 'germany':
        return 'from-yellow-400 to-red-400';
      case 'france':
        return 'from-blue-400 to-red-400';
      case 'canada':
        return 'from-red-400 to-gray-400';
      case 'australia':
        return 'from-green-400 to-yellow-400';
      default:
        return 'from-gray-400 to-gray-300';
    }
  }
};

export default function ExploreUI({
  activeTab,
  selectedCountry,
  searchQuery,
  visibleUniversities,
  wishlist,
  cart,
  tempCity,
  tempProgram,
  tempLanguages,
  tempRanking,
  currentCountry,
  currentUniversities,
  filteredCountries,
  filteredUniversities,
  availableLanguages,
  availableCities,
  availablePrograms,
  handleCountrySelect,
  handleBackToCountries,
  setSearchQuery,
  setVisibleUniversities,
  setTempCity,
  setTempProgram,
  setTempRanking,
  handleLanguageChange,
  applyFilters,
  resetFilters,
  toggleWishlist,
  toggleCart
}: ExploreUIProps) {
  const router = useRouter();
  const [isDarkMode, setIsDarkMode] = useState(false);

  // Вычисляем общее количество вузов
  const totalUniversities = Object.values(universitiesByCountry)
    .flat()
    .length;

  // Переключатель темы
  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
  };

  return (
    <div className={`min-h-screen font-sans ${isDarkMode 
      ? 'bg-gradient-to-br from-gray-950 via-gray-900 to-gray-950 text-white' 
      : 'bg-gradient-to-b from-gray-50 to-white text-gray-900'}`}>
      
      {/* Фоновые элементы для темного режима */}
      {isDarkMode && <FloatingParticles isDarkMode={isDarkMode} />}

      <Sidebar />
      
      <style jsx global>{`
        .glassmorphism {
          background: rgba(255, 255, 255, ${isDarkMode ? '0.05' : '0.15'});
          backdrop-filter: blur(${isDarkMode ? '20px' : '12px'});
          border: 1px solid rgba(255, 255, 255, ${isDarkMode ? '0.1' : '0.2'});
          box-shadow: 0 ${isDarkMode ? '8px 32px rgba(0, 0, 0, 0.3)' : '4px 20px rgba(0, 0, 0, 0.1)'};
        }
        .hover-scale {
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }
        .hover-scale:hover {
          transform: translateY(-8px);
          box-shadow: 0 20px 40px rgba(0, 0, 0, ${isDarkMode ? '0.5' : '0.15'});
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
        .country-card-bg {
          position: relative;
          overflow: hidden;
          isolation: isolate;
        }
      `}</style>

      {/* Переключатель темы */}
      <div className="fixed top-24 right-6 z-50">
        <button
          onClick={toggleTheme}
          className={`p-3 rounded-full backdrop-blur-sm border transition-all ${
            isDarkMode 
              ? 'bg-yellow-500/20 hover:bg-yellow-500/30 border-yellow-500/30' 
              : 'bg-gray-800/20 hover:bg-gray-800/30 border-gray-300/30'
          }`}
        >
          {isDarkMode ? (
            <FaSun className="text-xl text-yellow-400" />
          ) : (
            <FaMoon className="text-xl text-gray-700" />
          )}
        </button>
      </div>

      {/* Header с переключателем вкладок */}
      <div className={`pt-20 ${isDarkMode 
        ? 'bg-gradient-to-r from-red-900/40 via-transparent to-orange-900/40 text-white' 
        : 'bg-gradient-to-r from-red-600 to-red-800 text-white'}`}>
        <div className="container mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center py-8">
            <div>
              <h1 className="text-3xl sm:text-4xl font-bold mb-2">
                {activeTab === 'countries' ? 'Выбор страны' : `Университеты ${currentCountry?.name}`}
              </h1>
              <p className={isDarkMode ? "text-gray-300" : "text-white/80"}>
                {activeTab === 'countries' 
                  ? 'Выберите страну для просмотра университетов' 
                  : currentCountry?.description}
              </p>
            </div>
            
            <div className="mt-4 sm:mt-0">
              <div className={`flex rounded-full p-1 ${
                isDarkMode 
                  ? 'glassmorphism border border-white/20' 
                  : 'bg-white/10 backdrop-blur-md'
              }`}>
                <button
                  onClick={handleBackToCountries}
                  className={`px-6 py-2 rounded-full transition-all flex items-center ${
                    activeTab === 'countries' 
                      ? `${isDarkMode ? 'bg-gradient-to-r from-red-600 to-orange-600' : 'bg-white'} ${isDarkMode ? 'text-white shadow-lg' : 'text-red-600'}` 
                      : isDarkMode ? 'text-gray-300 hover:bg-white/10' : 'text-white hover:bg-white/20'
                  }`}
                >
                  <FaGlobe className="mr-2" />
                  Страны
                </button>
                <button
                  onClick={() => activeTab === 'countries' && currentCountry && handleCountrySelect(currentCountry.id)}
                  className={`px-6 py-2 rounded-full transition-all flex items-center ${
                    activeTab === 'universities' 
                      ? `${isDarkMode ? 'bg-gradient-to-r from-red-600 to-orange-600' : 'bg-white'} ${isDarkMode ? 'text-white shadow-lg' : 'text-red-600'}` 
                      : isDarkMode ? 'text-gray-300 hover:bg-white/10' : 'text-white hover:bg-white/20'
                  } ${!currentCountry ? 'opacity-50 cursor-not-allowed' : ''}`}
                  disabled={!currentCountry}
                >
                  <FaUniversity className="mr-2" />
                  Университеты
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Основное содержимое с анимацией переключения */}
      <AnimatePresence mode="wait">
        {activeTab === 'countries' ? (
          <motion.section
            key="countries"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className={`py-12 ${isDarkMode ? 'relative' : 'bg-gray-50'}`}
          >
            <div className="container mx-auto px-4 sm:px-6">
              {/* Блок с общей статистикой */}
              {isDarkMode && (
                <motion.div 
                  className="mb-12"
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                >
                  <div className="glassmorphism rounded-2xl p-6">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      <div className="bg-gradient-to-br from-red-500/20 to-red-900/20 p-6 rounded-xl border border-red-500/30">
                        <div className="flex items-center mb-4">
                          <div className="p-3 bg-red-500/20 rounded-lg mr-4">
                            <FaGlobe className="text-2xl text-red-400" />
                          </div>
                          <div>
                            <p className="text-3xl font-bold">{filteredCountries.length}</p>
                            <p className="text-gray-300 text-sm">Стран доступно</p>
                          </div>
                        </div>
                        <div className="text-xs text-gray-400">
                          Отфильтровано по запросу
                        </div>
                      </div>
                      
                      <div className="bg-gradient-to-br from-blue-500/20 to-blue-900/20 p-6 rounded-xl border border-blue-500/30">
                        <div className="flex items-center mb-4">
                          <div className="p-3 bg-blue-500/20 rounded-lg mr-4">
                            <FaUniversity className="text-2xl text-blue-400" />
                          </div>
                          <div>
                            <p className="text-3xl font-bold">{totalUniversities}</p>
                            <p className="text-gray-300 text-sm">Всего университетов</p>
                          </div>
                        </div>
                        <div className="text-xs text-gray-400">
                          В базе данных системы
                        </div>
                      </div>
                      
                      <div className="bg-gradient-to-br from-amber-500/20 to-amber-900/20 p-6 rounded-xl border border-amber-500/30">
                        <div className="flex items-center mb-4">
                          <div className="p-3 bg-amber-500/20 rounded-lg mr-4">
                            <FaGraduationCap className="text-2xl text-amber-400" />
                          </div>
                          <div>
                            <p className="text-3xl font-bold">500+</p>
                            <p className="text-gray-300 text-sm">Программ обучения</p>
                          </div>
                        </div>
                        <div className="text-xs text-gray-400">
                          Бакалавриат и магистратура
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Поиск по странам */}
              <div className="max-w-2xl mx-auto mb-10">
                <div className="relative">
                  <FaSearch className={`absolute left-4 top-1/2 transform -translate-y-1/2 ${
                    isDarkMode ? 'text-red-400' : 'text-gray-400'
                  } text-lg`} />
                  <input
                    type="text"
                    placeholder="Поиск страны..."
                    className={`w-full pl-12 pr-6 py-4 rounded-full focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent shadow-sm ${
                      isDarkMode 
                        ? 'glassmorphism text-white placeholder-gray-500 border border-white/10' 
                        : 'bg-white border border-gray-300 text-gray-900 placeholder-gray-500'
                    }`}
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
              </div>

              {/* Сетка стран */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
                {filteredCountries.map((country, index) => {
                  const universityCount = universitiesByCountry[country.id as keyof typeof universitiesByCountry]?.length || 0;
                  const isTop = index < 3;
                  const bgColor = getCountryCardBgColor(country, isDarkMode);
                  const textColor = getCountryCardTextColor(country, isDarkMode);
                  const gradientColor = getCountryGradientColor(country, isDarkMode);
                  
                  return (
                    <motion.div
                      key={country.id}
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1, duration: 0.6 }}
                      className={`${isDarkMode ? bgColor : country.bgColor} rounded-2xl shadow-lg overflow-hidden hover-scale ${
                        isDarkMode ? 'border border-white/10' : 'border border-gray-200'
                      } cursor-pointer country-card-bg`}
                      onClick={() => handleCountrySelect(country.id)}
                    >
                      <div className="p-6">
                        <div className="flex items-center justify-between mb-4">
                          <div className="flex items-center">
                            <span className={`text-4xl mr-4 ${isDarkMode ? 'bg-white/10 p-3 rounded-xl backdrop-blur-sm' : ''}`}>
                              {country.flag}
                            </span>
                            <div>
                              <h3 className={`text-xl font-bold ${textColor}`}>{country.name}</h3>
                              <div className={`flex items-center ${
                                isDarkMode ? 'text-gray-300' : 'text-gray-600'
                              } text-sm mt-1`}>
                                <FaUniversity className="mr-2 text-xs" />
                                <span>
                                  {universityCount} университетов
                                </span>
                              </div>
                            </div>
                          </div>
                          <motion.div
                            className={isDarkMode ? "text-gray-300" : "text-gray-600"}
                            whileHover={{ x: 5 }}
                          >
                            <FaArrowRight className="text-xl" />
                          </motion.div>
                        </div>
                        
                        <p className={`${isDarkMode ? 'text-gray-300' : 'text-gray-700'} mb-4 leading-relaxed`}>
                          {country.description}
                        </p>
                        
                        {/* Популярные направления */}
                        <div className="mb-4">
                          <p className={`${isDarkMode ? 'text-gray-300' : 'text-gray-700'} font-medium text-sm mb-2`}>
                            Популярные направления:
                          </p>
                          <div className="flex flex-wrap gap-2">
                            {country.popularFields.slice(0, 3).map((field: string, i: number) => (
                              <span 
                                key={i}
                                className={`px-3 py-1 text-xs rounded-full font-medium ${
                                  isDarkMode 
                                    ? 'bg-white/10 text-gray-200 backdrop-blur-sm' 
                                    : 'bg-white/70 text-gray-800 backdrop-blur-sm'
                                }`}
                              >
                                {field}
                              </span>
                            ))}
                            {country.popularFields.length > 3 && (
                              <span className={`px-3 py-1 text-xs rounded-full ${
                                isDarkMode 
                                  ? 'bg-white/5 text-gray-400' 
                                  : 'bg-white/50 text-gray-600'
                              }`}>
                                +{country.popularFields.length - 3}
                              </span>
                            )}
                          </div>
                        </div>
                        
                        {/* Кнопка выбора */}
                        <motion.div
                          className={`h-1 rounded-full bg-gradient-to-r ${gradientColor} mt-4`}
                          whileHover={{ scaleX: 1.1 }}
                          transition={{ type: "spring", stiffness: 300 }}
                        />
                      </div>
                    </motion.div>
                  );
                })}
              </div>

              {filteredCountries.length === 0 && (
                <motion.div 
                  className="text-center py-16"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                >
                  <div className={`inline-flex items-center justify-center w-24 h-24 rounded-full ${
                    isDarkMode ? 'glassmorphism border border-white/10' : 'bg-gray-200'
                  } mb-6`}>
                    <FaGlobe className="text-4xl text-gray-400" />
                  </div>
                  <h3 className={`text-2xl font-bold ${
                    isDarkMode ? 'text-white' : 'text-gray-700'
                  } mb-3`}>
                    Страны не найдены
                  </h3>
                  <p className={`${
                    isDarkMode ? 'text-gray-400' : 'text-gray-600'
                  } max-w-md mx-auto`}>
                    Попробуйте изменить поисковый запрос
                  </p>
                </motion.div>
              )}

              {/* Общая статистика внизу для темного режима */}
              {isDarkMode && filteredCountries.length > 0 && (
                <motion.div 
                  className="mt-12 text-center glassmorphism rounded-2xl p-6"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                >
                  <div className="flex flex-col md:flex-row items-center justify-between">
                    <div className="mb-4 md:mb-0">
                      <h3 className="text-xl font-bold mb-2 gradient-text">Глобальная база университетов</h3>
                      <p className="text-gray-300 text-sm">
                        Доступ к самым престижным образовательным учреждениям мира
                      </p>
                    </div>
                    <div className="flex items-center space-x-6">
                      <div className="text-center">
                        <div className="text-3xl font-bold text-white">{totalUniversities}</div>
                        <div className="text-sm text-gray-400">Всего вузов</div>
                      </div>
                      <div className="h-12 w-px bg-white/10" />
                      <div className="text-center">
                        <div className="text-3xl font-bold text-white">{filteredCountries.length}</div>
                        <div className="text-sm text-gray-400">Стран</div>
                      </div>
                      <div className="h-12 w-px bg-white/10" />
                      <div className="text-center">
                        <div className="text-3xl font-bold text-white">500+</div>
                        <div className="text-sm text-gray-400">Направлений</div>
                      </div>
                    </div>
                  </div>
                  <div className="mt-6 pt-6 border-t border-white/10">
                    <div className="flex items-center justify-center text-sm text-gray-400">
                      <FaChartLine className="mr-2 text-green-400" />
                      <span>База данных обновляется в реальном времени</span>
                    </div>
                  </div>
                </motion.div>
              )}
            </div>
          </motion.section>
        ) : (
          <motion.section
            key="universities"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className={`py-12 ${isDarkMode ? 'relative' : 'bg-gray-50'}`}
          >
            {isDarkMode && <div className="absolute inset-0 bg-gradient-to-br from-gray-950 via-gray-900 to-gray-950" />}
            <div className="container mx-auto px-4 sm:px-6 relative z-10">
              {/* Заголовок с кнопкой назад */}
              <div className="mb-8">
                <button
                  onClick={handleBackToCountries}
                  className={`inline-flex items-center ${
                    isDarkMode ? 'text-red-400 hover:text-red-300' : 'text-red-600 hover:text-red-700'
                  } mb-4 font-medium`}
                >
                  <FaChevronLeft className="mr-2" />
                  Вернуться к выбору страны
                </button>
                
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center">
                  <div>
                    <h2 className="text-2xl sm:text-3xl font-bold gradient-text">
                      Университеты {currentCountry?.name}
                    </h2>
                    <p className={`${isDarkMode ? 'text-gray-300' : 'text-gray-600'} mt-2`}>
                      {currentUniversities?.length || 0} университетов доступно для просмотра
                    </p>
                  </div>
                  
                  <div className="mt-4 sm:mt-0 flex items-center">
                    <span className="text-3xl mr-3">{currentCountry?.flag}</span>
                    <span className={`px-4 py-2 rounded-full shadow-sm font-medium ${
                      isDarkMode 
                        ? 'glassmorphism border border-white/10 text-white' 
                        : 'bg-white text-gray-700'
                    }`}>
                      {currentCountry?.name}
                    </span>
                  </div>
                </div>
              </div>

              {currentUniversities && currentUniversities.length > 0 ? (
                <div className="flex flex-col lg:flex-row gap-8">
                  {/* Фильтры */}
                  <div className="lg:w-1/4">
                    <div className={`${
                      isDarkMode ? 'glassmorphism border border-white/10' : 'bg-white shadow-lg'
                    } rounded-2xl p-6 sticky top-20`}>
                      <h3 className={`text-xl font-bold ${
                        isDarkMode ? 'text-white' : 'text-gray-800'
                      } mb-6 flex items-center`}>
                        <FaFilter className={`mr-2 ${isDarkMode ? 'text-red-400' : 'text-red-600'}`} />
                        Фильтры
                      </h3>
                      
                      <div className="space-y-6">
                        {/* Город */}
                        <div>
                          <h4 className={`font-semibold ${
                            isDarkMode ? 'text-gray-300' : 'text-gray-700'
                          } mb-3`}>Город</h4>
                          <motion.select 
                            className={`w-full px-4 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-400 custom-select ${
                              isDarkMode 
                                ? 'bg-white/5 text-white border border-white/10' 
                                : 'bg-gray-50 text-gray-800 border border-gray-200'
                            }`}
                            value={tempCity}
                            onChange={(e) => setTempCity(e.target.value)}
                            whileHover={{ scale: 1.03 }}
                          >
                            {availableCities.map((city: string) => (
                              <option key={city} value={city}>{city}</option>
                            ))}
                          </motion.select>
                        </div>
                        
                        {/* Программа */}
                        <div>
                          <h4 className={`font-semibold ${
                            isDarkMode ? 'text-gray-300' : 'text-gray-700'
                          } mb-3`}>Программа</h4>
                          <motion.select 
                            className={`w-full px-4 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-400 custom-select ${
                              isDarkMode 
                                ? 'bg-white/5 text-white border border-white/10' 
                                : 'bg-gray-50 text-gray-800 border border-gray-200'
                            }`}
                            value={tempProgram}
                            onChange={(e) => setTempProgram(e.target.value)}
                            whileHover={{ scale: 1.03 }}
                          >
                            {availablePrograms.map((prog: ProgramOption) => (
                              <option key={prog.label} value={prog.label}>{prog.label}</option>
                            ))}
                          </motion.select>
                        </div>
                        
                        {/* Языки */}
                        <div>
                          <h4 className={`font-semibold ${
                            isDarkMode ? 'text-gray-300' : 'text-gray-700'
                          } mb-3`}>Язык обучения</h4>
                          <div className="space-y-2">
                            {availableLanguages.map((lang: LanguageOption) => (
                              <motion.div 
                                key={lang.label} 
                                className="flex items-center"
                                whileHover={{ x: 5 }}
                              >
                                <input
                                  type="checkbox"
                                  id={`lang-${lang.key}`}
                                  checked={tempLanguages.includes(lang.key)}
                                  onChange={() => handleLanguageChange(lang.key)}
                                  className="rounded text-red-600 focus:ring-red-400 mr-3 w-5 h-5 custom-checkbox"
                                />
                                <label htmlFor={`lang-${lang.key}`} className={
                                  isDarkMode ? 'text-gray-300' : 'text-gray-700'
                                }>{lang.label}</label>
                              </motion.div>
                            ))}
                          </div>
                        </div>
                        
                        {/* Рейтинг */}
                        <div>
                          <h4 className={`font-semibold ${
                            isDarkMode ? 'text-gray-300' : 'text-gray-700'
                          } mb-3`}>Рейтинг</h4>
                          <motion.select 
                            className={`w-full px-4 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-400 custom-select ${
                              isDarkMode 
                                ? 'bg-white/5 text-white border border-white/10' 
                                : 'bg-gray-50 text-gray-800 border border-gray-200'
                            }`}
                            value={tempRanking}
                            onChange={(e) => setTempRanking(e.target.value)}
                            whileHover={{ scale: 1.03 }}
                          >
                            <option value="Все">Все</option>
                            <option value="Top 5">Топ 5</option>
                            <option value="Top 10">Топ 10</option>
                            <option value="Top 20">Топ 20</option>
                          </motion.select>
                        </div>
                        
                        {/* Кнопки */}
                        <div className="space-y-3 pt-4">
                          <motion.button 
                            onClick={applyFilters}
                            className={`w-full py-3 px-4 rounded-xl hover:shadow-lg transition text-sm font-medium ${
                              isDarkMode 
                                ? 'bg-gradient-to-r from-red-600 to-orange-600 text-white' 
                                : 'bg-gradient-to-r from-red-600 to-red-800 text-white'
                            }`}
                            whileHover={{ scale: 1.03, boxShadow: "0 0 20px rgba(220, 38, 38, 0.4)" }}
                            whileTap={{ scale: 0.97 }}
                          >
                            Применить фильтры
                          </motion.button>
                          
                          <motion.button 
                            onClick={resetFilters}
                            className={`w-full py-3 px-4 rounded-xl hover:bg-red-500/10 transition text-sm font-medium border ${
                              isDarkMode 
                                ? 'text-red-400 border-red-500/30' 
                                : 'text-red-600 border-red-200'
                            }`}
                            whileHover={{ scale: 1.03 }}
                            whileTap={{ scale: 0.97 }}
                          >
                            Сбросить фильтры
                          </motion.button>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Список университетов */}
                  <div className="lg:w-3/4">
                    <div className="mb-8">
                      <div className="flex justify-between items-center">
                        <h3 className={`text-xl font-bold ${
                          isDarkMode ? 'text-white' : 'text-gray-800'
                        }`}>
                          Найдено университетов: {filteredUniversities.length}
                        </h3>
                        <span className={`${
                          isDarkMode ? 'text-gray-400' : 'text-gray-600'
                        } text-sm`}>
                          {filteredUniversities.length === 0 ? "Нет результатов" : "Выберите университет для подробной информации"}
                        </span>
                      </div>
                    </div>
                    
                    {/* Сетка университетов */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
                      {filteredUniversities.slice(0, visibleUniversities).map((university, index) => (
                        <motion.div
                          key={university.id}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: index * 0.1, duration: 0.5 }}
                          className={`${
                            isDarkMode 
                              ? 'glassmorphism border border-white/10' 
                              : 'bg-white shadow-lg'
                          } rounded-2xl overflow-hidden hover-scale`}
                        >
                          <div className="h-56 overflow-hidden relative">
                            <img 
                              src={university.img} 
                              alt={university.name}
                              className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                              onError={(e) => {
                                (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1541336032412-2048a678540d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80";
                              }}
                            />
                            {isDarkMode && <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />}
                            <div className="absolute top-4 right-4 flex gap-2">
                              <motion.button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  toggleWishlist(university.id);
                                }}
                                className={`p-2 rounded-full shadow-lg ${
                                  isDarkMode 
                                    ? 'glassmorphism border border-white/10' 
                                    : 'bg-white/90 backdrop-blur-sm'
                                }`}
                                whileHover={{ scale: 1.1 }}
                                whileTap={{ scale: 0.9 }}
                              >
                                <FaHeart className={`text-lg ${
                                  wishlist.includes(university.id) 
                                    ? 'text-red-600' 
                                    : isDarkMode ? 'text-gray-400' : 'text-gray-600'
                                }`} />
                              </motion.button>
                              <motion.button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  toggleCart(university.id);
                                }}
                                className={`p-2 rounded-full shadow-lg ${
                                  isDarkMode 
                                    ? 'glassmorphism border border-white/10' 
                                    : 'bg-white/90 backdrop-blur-sm'
                                }`}
                                whileHover={{ scale: 1.1 }}
                                whileTap={{ scale: 0.9 }}
                              >
                                <FaShoppingCart className={`text-lg ${
                                  cart.includes(university.id) 
                                    ? 'text-red-600' 
                                    : isDarkMode ? 'text-gray-400' : 'text-gray-600'
                                }`} />
                              </motion.button>
                            </div>
                          </div>
                          <div className="p-6">
                            <div className="flex justify-between items-start mb-3">
                              <h3 
                                className={`text-lg font-bold ${
                                  isDarkMode ? 'text-white' : 'text-gray-900'
                                } cursor-pointer hover:text-red-600 transition`}
                                onClick={() => router.push(`/university/${university.id}`)}
                              >
                                {university.name}
                              </h3>
                              <span className={`px-3 py-1 text-xs rounded-full font-bold ${
                                isDarkMode 
                                  ? 'bg-gradient-to-r from-red-600/20 to-orange-600/20 text-red-300 border border-red-500/30' 
                                  : 'bg-red-100 text-red-800'
                              }`}>
                                {university.stats.ranking}
                              </span>
                            </div>
                            
                            <div className={`flex items-center ${
                              isDarkMode ? 'text-gray-400' : 'text-gray-600'
                            } text-sm mb-3`}>
                              <FaMapMarkerAlt className="mr-2 text-xs" />
                              <span>{university.city}</span>
                              <span className="mx-2">•</span>
                              <span>Основан: {university.established}</span>
                            </div>
                            
                            <p className={`${
                              isDarkMode ? 'text-gray-300' : 'text-gray-700'
                            } mb-4 text-sm line-clamp-2`}>
                              {university.description}
                            </p>
                            
                            <div className="flex flex-wrap gap-2 mb-4">
                              {university.programs.undergraduate.slice(0, 3).map((program: string, i: number) => (
                                <span 
                                  key={i}
                                  className={`px-3 py-1 text-xs rounded-full ${
                                    isDarkMode 
                                      ? 'bg-white/10 text-gray-300 border border-white/10' 
                                      : 'bg-gray-100 text-gray-800'
                                  }`}
                                >
                                  {program}
                                </span>
                              ))}
                            </div>
                            
                            <div className="flex justify-between items-center">
                              <div className="flex items-center">
                                <FaUsers className={`${
                                  isDarkMode ? 'text-gray-400' : 'text-gray-400'
                                } mr-2 text-sm`} />
                                <span className={`${
                                  isDarkMode ? 'text-gray-300' : 'text-gray-700'
                                } text-sm`}>{university.stats.students}</span>
                              </div>
                              <motion.button
                                onClick={() => router.push(`/university/${university.id}`)}
                                className={`${
                                  isDarkMode 
                                    ? 'text-red-400 hover:text-red-300' 
                                    : 'text-red-600 hover:text-red-700'
                                } font-medium text-sm flex items-center`}
                                whileHover={{ x: 5 }}
                              >
                                Подробнее
                                <FaArrowRight className="ml-2" />
                              </motion.button>
                            </div>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                    
                    {/* Кнопка загрузки еще */}
                    {filteredUniversities.length > visibleUniversities && (
                      <div className="text-center mt-10">
                        <motion.button
                          onClick={() => setVisibleUniversities((prev: number) => prev + 6)}
                          className={`px-8 py-3 rounded-xl font-medium hover:shadow-xl transition-all ${
                            isDarkMode 
                              ? 'bg-gradient-to-r from-red-600 to-orange-600 text-white' 
                              : 'bg-gradient-to-r from-red-600 to-red-800 text-white'
                          }`}
                          whileHover={{ scale: 1.05, boxShadow: "0 10px 25px rgba(220, 38, 38, 0.3)" }}
                          whileTap={{ scale: 0.95 }}
                        >
                          Загрузить еще
                        </motion.button>
                      </div>
                    )}
                  </div>
                </div>
              ) : (
                /* Для стран без данных */
                <div className={`${
                  isDarkMode 
                    ? 'glassmorphism border border-white/10' 
                    : 'bg-white shadow-lg'
                } rounded-2xl p-12 text-center`}>
                  <div className={`inline-flex items-center justify-center w-24 h-24 rounded-full ${
                    isDarkMode ? 'bg-white/5 border border-white/10' : 'bg-gray-100'
                  } mb-6`}>
                    <FaUniversity className="text-4xl text-gray-400" />
                  </div>
                  <h3 className={`text-2xl font-bold ${
                    isDarkMode ? 'text-white' : 'text-gray-700'
                  } mb-3`}>
                    Данные для {currentCountry?.name} готовятся
                  </h3>
                  <p className={`${
                    isDarkMode ? 'text-gray-400' : 'text-gray-600'
                  } max-w-md mx-auto mb-8`}>
                    Информация об университетах {currentCountry?.name} будет добавлена в ближайшее время.
                  </p>
                  <button
                    onClick={handleBackToCountries}
                    className={`px-6 py-3 rounded-xl hover:shadow-xl transition font-medium ${
                      isDarkMode 
                        ? 'bg-gradient-to-r from-red-600 to-orange-600 text-white' 
                        : 'bg-red-600 text-white hover:bg-red-700'
                    }`}
                  >
                    Вернуться к выбору страны
                  </button>
                </div>
              )}
            </div>
          </motion.section>
        )}
      </AnimatePresence>

      <AIAssistant />
    </div>
  );
}