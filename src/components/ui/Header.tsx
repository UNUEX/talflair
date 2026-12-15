// components/ui/Header.tsx
"use client";
import React, { useState } from "react";
import Link from "next/link";
import { FaBars, FaTimes, FaUserCircle } from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";
import { usePathname } from "next/navigation";
import { Search, ChevronDown, Sparkles, University, Award, TrendingUp } from "lucide-react";

// Импорт утилит, констант и хуков
import {
  HeaderProps,
  platformBlocks,
  universities,
  menuItems,
  getHeaderStyles,
  shouldHideHeader,
  hideHeaderPaths,
  LanguageSelector,
  useScrollDetection,
  useAuthStatus,
  MobileMenuItem,
} from "./header-utils";

/* ------------------------------------------------- */
/*  ОСНОВНОЙ КОМПОНЕНТ  */
/* ------------------------------------------------- */
export default function Header({
  textColor = "text-white",
  hoverColor = "text-orange-500",
  activeColor = "text-orange-500",
  isFixed = true,
  backgroundColor = "bg-black/20",
}: HeaderProps) {
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [searchFocused, setSearchFocused] = useState(false);
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const [scrollOpacity, setScrollOpacity] = useState(0);

  const pathname = usePathname();
  const isScrolled = useScrollDetection();
  const { 
    userName, 
    userType, 
    profileAvatar, 
    handleLogout 
  } = useAuthStatus();

  // Эффект для отслеживания прокрутки и расчета opacity только для главной
  React.useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const opacity = Math.min(scrollY / 200, 0.95);
      setScrollOpacity(opacity);
    };

    if (pathname === '/') {
      window.addEventListener('scroll', handleScroll);
      handleScroll(); // Инициализация
    }

    return () => {
      if (pathname === '/') {
        window.removeEventListener('scroll', handleScroll);
      }
    };
  }, [pathname]);

  // Проверяем, нужно ли скрывать хедер
  if (shouldHideHeader(pathname, hideHeaderPaths)) return null;

  // Получаем стили для хедера
  const headerStyles = getHeaderStyles(pathname, isScrolled);

  // Определяем текущие цвета в зависимости от страницы
  const isLightTheme = headerStyles.textColor === 'text-gray-900';
  const isHomePage = pathname === '/';
  
  const logoGradient = isLightTheme 
    ? 'from-gray-900 via-gray-700 to-gray-900' 
    : 'from-white via-orange-100 to-white';
  
  const searchIconColor = isLightTheme ? 'text-gray-500' : 'text-gray-400';

  // Для главной страницы используем динамический блюр и прозрачность
  const headerClass = isHomePage 
    ? `${isFixed ? "fixed" : "relative"} top-0 left-0 w-full z-50 transition-all duration-500 ease-out`
    : `${isFixed ? "fixed" : "relative"} top-0 left-0 w-full z-50 transition-all duration-500 ease-out ${headerStyles.bgColor}`;

  const headerStyle = isHomePage ? {
    backgroundColor: `rgba(17, 17, 17, ${scrollOpacity})`,
    backdropFilter: `blur(${8 + scrollOpacity * 12}px)`,
    WebkitBackdropFilter: `blur(${8 + scrollOpacity * 12}px)`,
    boxShadow: scrollOpacity > 0.8 ? '0 10px 30px -10px rgba(0, 0, 0, 0.5)' : 'none',
  } : undefined;

  return (
    <header 
      className={headerClass}
      style={headerStyle}
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between h-20">
          
          {/* ЛОГО + ДЕСКТОП-МЕНЮ */}
          <div className="flex items-center gap-12">
            {/* Логотип Júz */}
            <Link href="/" className="group flex items-center gap-3">
              <div className="relative">
                <div className={`absolute inset-0 ${isLightTheme ? 'bg-gradient-to-r from-blue-500 to-violet-500' : 'bg-gradient-to-r from-blue-500 to-violet-500'} rounded-xl blur-lg opacity-50 group-hover:opacity-75 transition-opacity`} />
                <div className={`relative ${isLightTheme ? 'bg-gradient-to-br from-blue-500 to-violet-300' : 'bg-gradient-to-br from-blue-500 to-violet-300'} p-2 rounded-xl`}>
                  <Sparkles className="w-6 h-6 text-white" />
                </div>
              </div>
              <span className={`text-2xl font-bold bg-gradient-to-r ${logoGradient} bg-clip-text text-transparent`}>
                Talflair
              </span>
            </Link>

            {/* Десктоп-меню */}
            <nav className="hidden lg:flex items-center gap-1">
              {menuItems.map((item) => (
                <div
                  key={item.name}
                  className="relative group"
                  onMouseEnter={() => setActiveMenu(item.name)}
                  onMouseLeave={() => setActiveMenu(null)}
                >
                  <Link
                    href={item.path}
                    className={`relative flex items-center gap-2 px-4 py-2.5 text-sm font-medium ${isHomePage ? 'text-white/90 hover:text-white' : `${headerStyles.textColor} hover:${isLightTheme ? 'text-gray-900' : 'text-white'}`} transition-all rounded-xl group overflow-hidden`}
                  >
                    <span className={`absolute inset-0 ${isHomePage ? 'bg-gradient-to-r from-blue-500/0 via-purple-500/0 to-blue-500/0 group-hover:from-blue-500/10 group-hover:via-purple-500/10 group-hover:to-blue-500/10' : isLightTheme ? 'bg-gradient-to-r from-blue-500/0 via-purple-500/0 to-blue-500/0 group-hover:from-blue-500/5 group-hover:via-purple-500/5 group-hover:to-blue-500/5' : 'bg-gradient-to-r from-blue-500/0 via-purple-500/0 to-blue-500/0 group-hover:from-blue-500/10 group-hover:via-purple-500/10 group-hover:to-blue-500/10'} transition-all duration-300`} />
                    <span className="relative z-10">{item.name}</span>
                    {(item.name === "Platform" || item.name === "For Education") && (
                      <ChevronDown className={`relative z-10 w-4 h-4 transition-transform duration-300 ${activeMenu === item.name ? 'rotate-180' : ''} ${isHomePage ? 'text-white/70' : headerStyles.textColor}`} />
                    )}
                    <span className={`absolute bottom-0 left-0 w-full h-0.5 ${isLightTheme ? 'bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500' : 'bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500'} scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left rounded-full`} />
                  </Link>

                  {/* МЕГА-МЕНЮ: Платформа */}
                  {item.name === "Platform" && activeMenu === "Platform" && (
                    <div className="absolute left-0 top-full mt-1 transition-all duration-300 opacity-100 visible translate-y-0">
                      <div className={`${headerStyles.megaMenuBg} rounded-2xl shadow-2xl border ${headerStyles.megaMenuBorder} p-6 w-[600px]`}>
                        <div className={`mb-4 pb-4 border-b ${headerStyles.megaMenuBorder}`}>
                          <h3 className={`text-lg font-semibold ${headerStyles.megaMenuText}`}>{item.name}</h3>
                          <p className={`text-sm ${headerStyles.megaMenuDesc} mt-1`}>Все возможности платформы</p>
                        </div>
                        <div className="grid grid-cols-2 gap-2">
                          {platformBlocks.map((block, idx) => (
                            <Link
                              key={idx}
                              href={block.path}
                              className={`flex items-start space-x-3 p-3 rounded-xl ${isLightTheme ? 'hover:bg-gradient-to-br hover:from-blue-50 hover:to-purple-50' : 'hover:bg-white/5'} transition-all duration-200 group/item`}
                            >
                              <div className={`flex-shrink-0 w-10 h-10 ${isLightTheme ? 'bg-gradient-to-br from-blue-100 to-purple-100' : 'bg-gradient-to-br from-blue-500/20 to-purple-500/20'} rounded-lg flex items-center justify-center group-hover/item:shadow-md transition-shadow duration-200`}>
                                <div className={`w-5 h-5 ${isLightTheme ? 'text-blue-600' : 'text-blue-400'}`}>{block.icon}</div>
                              </div>
                              <div className="flex-1 min-w-0">
                                <div className={`text-sm font-semibold ${headerStyles.megaMenuText} group-hover/item:${isLightTheme ? 'text-blue-600' : 'text-blue-400'} transition-colors duration-200`}>
                                  {block.title}
                                </div>
                                <div className={`text-xs ${headerStyles.megaMenuDesc} mt-0.5`}>
                                  {block.desc}
                                </div>
                              </div>
                            </Link>
                          ))}
                        </div>
                        <div className={`mt-4 pt-4 border-t ${headerStyles.megaMenuBorder}`}>
                          <Link href="/platform" className={`flex items-center justify-between text-sm ${isLightTheme ? 'text-blue-600' : 'text-blue-400'} font-medium hover:${isLightTheme ? 'text-blue-700' : 'text-blue-300'} group/footer`}>
                            <span>Посмотреть всё</span>
                            <span className="group-hover/footer:translate-x-1 transition-transform duration-200">→</span>
                          </Link>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* МЕГА-МЕНЮ: Образование */}
                  {item.name === "For Education" && activeMenu === "For Education" && (
                    <div className="absolute left-0 top-full mt-1 transition-all duration-300 opacity-100 visible translate-y-0">
                      <div className={`${headerStyles.megaMenuBg} rounded-2xl shadow-2xl border ${headerStyles.megaMenuBorder} p-6 w-[700px]`}>
                        <div className={`mb-4 pb-4 border-b ${headerStyles.megaMenuBorder}`}>
                          <h3 className={`text-lg font-semibold ${headerStyles.megaMenuText}`}>Образование</h3>
                          <p className={`text-sm ${headerStyles.megaMenuDesc} mt-1`}>Учебные заведения и финансирование</p>
                        </div>
                        <div className="grid grid-cols-2 gap-6">
                          <div>
                            <div className="flex items-center gap-2 mb-4">
                              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center">
                                <University className="w-4 h-4 text-white" />
                              </div>
                              <h3 className={`text-sm font-bold ${headerStyles.megaMenuText} uppercase tracking-wide`}>
                                Университеты
                              </h3>
                            </div>
                            <div className="space-y-2 max-h-64 overflow-y-auto custom-scrollbar">
                              {universities.slice(0, 8).map((uni, idx) => (
                                <Link
                                  key={idx}
                                  href={uni.path}
                                  className={`block p-2 rounded-lg text-sm ${headerStyles.megaMenuDesc} hover:${isLightTheme ? 'text-blue-600 hover:bg-blue-50' : 'text-blue-400 hover:bg-white/5'} transition-all`}
                                >
                                  {uni.name}
                                </Link>
                              ))}
                            </div>
                          </div>
                          <div>
                            <div className="flex items-center gap-2 mb-4">
                              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-yellow-500 to-orange-500 flex items-center justify-center">
                                <Award className="w-4 h-4 text-white" />
                              </div>
                              <h3 className={`text-sm font-bold ${headerStyles.megaMenuText} uppercase tracking-wide`}>
                                Финансирование
                              </h3>
                            </div>
                            <div className="space-y-3">
                              <Link href="/scholarships" className={`flex items-start space-x-3 p-3 rounded-xl ${isLightTheme ? 'hover:bg-gradient-to-br hover:from-blue-50 hover:to-purple-50' : 'hover:bg-white/5'} transition-all duration-200 group/item`}>
                                <div className={`flex-shrink-0 w-10 h-10 ${isLightTheme ? 'bg-gradient-to-br from-blue-100 to-purple-100' : 'bg-gradient-to-br from-blue-500/20 to-purple-500/20'} rounded-lg flex items-center justify-center`}>
                                  <Award className={`w-5 h-5 ${isLightTheme ? 'text-blue-600' : 'text-blue-400'}`} />
                                </div>
                                <div className="flex-1 min-w-0">
                                  <div className={`text-sm font-semibold ${headerStyles.megaMenuText} group-hover/item:${isLightTheme ? 'text-blue-600' : 'text-blue-400'} transition-colors duration-200`}>
                                    Стипендии
                                  </div>
                                  <div className={`text-xs ${headerStyles.megaMenuDesc} mt-0.5`}>
                                    Финансовая поддержка для студентов
                                  </div>
                                </div>
                              </Link>
                              <Link href="/university/guide" className={`flex items-start space-x-3 p-3 rounded-xl ${isLightTheme ? 'hover:bg-gradient-to-br hover:from-blue-50 hover:to-purple-50' : 'hover:bg-white/5'} transition-all duration-200 group/item`}>
                                <div className={`flex-shrink-0 w-10 h-10 ${isLightTheme ? 'bg-gradient-to-br from-blue-100 to-purple-100' : 'bg-gradient-to-br from-blue-500/20 to-purple-500/20'} rounded-lg flex items-center justify-center`}>
                                  <TrendingUp className={`w-5 h-5 ${isLightTheme ? 'text-blue-600' : 'text-blue-400'}`} />
                                </div>
                                <div className="flex-1 min-w-0">
                                  <div className={`text-sm font-semibold ${headerStyles.megaMenuText} group-hover/item:${isLightTheme ? 'text-blue-600' : 'text-blue-400'} transition-colors duration-200`}>
                                    Talflair Horizon
                                  </div>
                                  <div className={`text-xs ${headerStyles.megaMenuDesc} mt-0.5`}>
                                    Образование в мире
                                  </div>
                                </div>
                              </Link>
                              <Link href="/university/explore" className={`flex items-start space-x-3 p-3 rounded-xl ${isLightTheme ? 'hover:bg-gradient-to-br hover:from-blue-50 hover:to-purple-50' : 'hover:bg-white/5'} transition-all duration-200 group/item`}>
                                <div className={`flex-shrink-0 w-10 h-10 ${isLightTheme ? 'bg-gradient-to-br from-blue-100 to-purple-100' : 'bg-gradient-to-br from-blue-500/20 to-purple-500/20'} rounded-lg flex items-center justify-center`}>
                                  <TrendingUp className={`w-5 h-5 ${isLightTheme ? 'text-blue-600' : 'text-blue-400'}`} />
                                </div>
                                <div className="flex-1 min-w-0">
                                  <div className={`text-sm font-semibold ${headerStyles.megaMenuText} group-hover/item:${isLightTheme ? 'text-blue-600' : 'text-blue-400'} transition-colors duration-200`}>
                                    Talflair UInfinity
                                  </div>
                                  <div className={`text-xs ${headerStyles.megaMenuDesc} mt-0.5`}>
                                    Каталог университетов
                                  </div>
                                </div>
                              </Link>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Обычное подменю */}
                  {item.sublinks &&
                    item.name !== "Platform" &&
                    item.name !== "For Education" && (
                      <div className={`absolute left-0 top-full mt-2 ${isLightTheme ? 'bg-white' : 'bg-gray-900/95'} rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 p-2 z-50 min-w-[200px]`}>
                        <ul>
                          {item.sublinks.map((sub, si) => (
                            <li key={si}>
                              <Link
                                href={sub.path}
                                className={`block px-4 py-2 rounded-lg text-sm ${isLightTheme ? 'text-black hover:bg-gray-100' : 'text-white hover:bg-white/5'} ${pathname === sub.path ? "font-bold" : ""}`}
                              >
                                {sub.name}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                </div>
              ))}
            </nav>
          </div>

          {/* ПОИСК + ЯЗЫК + ПРОФИЛЬ */}
          <div className="flex items-center gap-4">
            {/* Поиск */}
            <div className={`hidden md:block transition-all duration-300 ${searchFocused ? 'w-80' : 'w-64'}`}>
              <div className="relative">
                <Search className={`absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 ${searchIconColor}`} />
                <input
                  type="text"
                  placeholder="Поиск..."
                  onFocus={() => setSearchFocused(true)}
                  onBlur={() => setSearchFocused(false)}
                  className={`w-full pl-11 pr-4 py-2.5 ${headerStyles.searchBg} ${headerStyles.searchBorder} rounded-full ${headerStyles.searchText} ${headerStyles.searchPlaceholder} focus:outline-none focus:border-orange-500/50 focus:bg-white/10 transition-all text-sm`}
                />
              </div>
            </div>

            {/* Язык */}
            <LanguageSelector isScrolled={isScrolled} />

            {/* ПРОФИЛЬ */}
            <div className="relative">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setIsProfileOpen(!isProfileOpen)}
                className="w-10 h-10 rounded-full overflow-hidden flex items-center justify-center hover:shadow-lg hover:shadow-orange-500/50 transition-all"
              >
                {profileAvatar ? (
                  <img 
                    src={profileAvatar} 
                    alt="Аватар" 
                    className="w-full h-full object-cover border-2 border-white/50"
                  />
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-orange-500 to-pink-600 flex items-center justify-center">
                    <FaUserCircle className="w-5 h-5 text-white" />
                  </div>
                )}
              </motion.button>

              <AnimatePresence>
                {isProfileOpen && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="absolute right-0 mt-2 w-48 bg-gray-900/95 backdrop-blur-xl border border-white/10 rounded-xl shadow-2xl overflow-hidden z-50"
                  >
                    {userName ? (
                      <>
                        <div className="px-4 py-3 border-b border-white/10">
                          <div className="flex items-center gap-3">
                            {profileAvatar ? (
                              <img 
                                src={profileAvatar} 
                                alt="Аватар" 
                                className="w-8 h-8 rounded-full object-cover border border-white/30"
                              />
                            ) : (
                              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-orange-500 to-pink-600 flex items-center justify-center">
                                <FaUserCircle className="w-4 h-4 text-white" />
                              </div>
                            )}
                            <div className="flex flex-col">
                              <span className="text-sm font-medium text-white">{userName}</span>
                              <span className="text-xs text-gray-400">{userType === 'legal' ? 'Компания' : 'Пользователь'}</span>
                            </div>
                          </div>
                        </div>
                        <Link
                          href="/platform"
                          className="block px-4 py-3 hover:bg-white/5 transition-colors text-sm font-medium text-white"
                          onClick={() => setIsProfileOpen(false)}
                        >
                          Платформа
                        </Link>
                        <div className="border-t border-white/10" />
                        <Link
                          href="/platform?tab=profile"
                          className="block px-4 py-3 hover:bg-white/5 transition-colors text-sm font-medium text-white"
                          onClick={() => setIsProfileOpen(false)}
                        >
                          Профиль
                        </Link>
                        <Link
                          href="/platform?tab=settings"
                          className="block px-4 py-3 hover:bg-white/5 transition-colors text-sm font-medium text-white"
                          onClick={() => setIsProfileOpen(false)}
                        >
                          Настройки
                        </Link>
                        <div className="border-t border-white/10" />
                        <button
                          onClick={handleLogout}
                          className="w-full text-left px-4 py-3 hover:bg-white/5 transition-colors text-sm font-medium text-red-400 hover:text-red-300"
                        >
                          Выйти
                        </button>
                      </>
                    ) : (
                      <>
                        <Link
                          href="/auth"
                          className="block px-4 py-3 hover:bg-white/5 transition-colors text-sm font-medium text-white"
                          onClick={() => setIsProfileOpen(false)}
                        >
                          Войти
                        </Link>
                        <div className="border-t border-white/10" />
                        <Link
                          href="/auth/register"
                          className="block px-4 py-3 hover:bg-white/5 transition-colors text-sm font-medium text-white"
                          onClick={() => setIsProfileOpen(false)}
                        >
                          Регистрация
                        </Link>
                      </>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* МОБАЙЛ-ТОГГЛ */}
            <button
              className={`lg:hidden w-10 h-10 flex items-center justify-center ${isHomePage ? 'text-white' : headerStyles.textColor} hover:bg-white/10 rounded-lg transition-colors`}
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <FaTimes size={20} /> : <FaBars size={20} />}
            </button>
          </div>
        </div>
      </div>

      {/* МОБАЙЛ-МЕНЮ */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            className="fixed inset-0 bg-black/90 z-40 pt-16 px-4 overflow-y-auto lg:hidden"
          >
            <ul className="space-y-4 text-white">
              <li>
                <div className="text-lg font-medium mb-3">Платформа</div>
                <div className="grid grid-cols-2 gap-3">
                  {platformBlocks.slice(0, 6).map((block, idx) => (
                    <Link
                      key={idx}
                      href={block.path}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="p-3 rounded-xl bg-white/5 hover:bg-white/10 transition-colors"
                    >
                      <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${block.color} flex items-center justify-center mb-2`}>
                        <div className="text-white">{block.icon}</div>
                      </div>
                      <div className="text-sm font-medium text-white">{block.title}</div>
                    </Link>
                  ))}
                </div>
              </li>

              {menuItems
                .filter((m) => m.name !== "Platform")
                .map((item) => (
                  <MobileMenuItem
                    key={item.name}
                    item={item}
                    pathname={pathname}
                    setIsMobileMenuOpen={setIsMobileMenuOpen}
                    textColor={isHomePage ? 'text-white' : headerStyles.textColor}
                    activeColor={activeColor}
                  />
                ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>

      <style jsx>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: rgba(0, 0, 0, 0.05);
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(59, 130, 246, 0.5);
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: rgba(59, 130, 246, 0.7);
        }
        img[alt="Аватар"] {
          image-rendering: -webkit-optimize-contrast;
          image-rendering: crisp-edges;
        }
        .motion-button:hover img {
          transform: scale(1.1);
          transition: transform 0.3s ease;
        }
      `}</style>
    </header>
  );
}