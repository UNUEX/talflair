// components/ui/header-utils.tsx
"use client";
import { useState, useEffect } from "react";
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from "framer-motion";
import {
  Briefcase,
  BookOpen,
  Beaker,
  MessageSquare,
  GraduationCap,
  TrendingUp,
  University,
  Award,
  ChevronDown,
  Link,
} from "lucide-react";

/* ------------------------------------------------- */
/*  ТИПЫ  */
/* ------------------------------------------------- */
export interface HeaderProps {
  textColor?: string;
  hoverColor?: string;
  activeColor?: string;
  isFixed?: boolean;
  backgroundColor?: string;
}

export interface MenuItem {
  name: string;
  path: string;
  sublinks?: MenuItem[];
}

export interface PlatformBlock {
  title: string;
  desc: string;
  path: string;
  icon: JSX.Element;
  color: string;
}

export interface UniversityItem {
  name: string;
  path: string;
}

export interface HeaderStyles {
  bgColor: string;
  textColor: string;
  searchBg: string;
  searchBorder: string;
  searchText: string;
  searchPlaceholder: string;
  menuHover: string;
  logoText: string;
  megaMenuBg: string;
  megaMenuBorder: string;
  megaMenuText: string;
  megaMenuDesc: string;
}

/* ------------------------------------------------- */
/*  КОНСТАНТЫ  */
/* ------------------------------------------------- */
export const platformBlocks: PlatformBlock[] = [
  {
    title: "Life’s work",
    desc: "Вакансии и карьерные возможности",
    path: "/programm",
    icon: <Briefcase className="w-5 h-5" />,
    color: "from-blue-500 to-cyan-500"
  },
  {
    title: "TalFlow",
    desc: "Обучение и профессиональные программы",
    path: "/course",
    icon: <BookOpen className="w-5 h-5" />,
    color: "from-purple-500 to-pink-500"
  },
  {
    title: "Science & Research",
    desc: "Исследования и научные проекты",
    path: "/science",
    icon: <Beaker className="w-5 h-5" />,
    color: "from-green-500 to-emerald-500"
  },
  {
    title: "Q&A ",
    desc: "Общение и обсуждения",
    path: "/forum",
    icon: <MessageSquare className="w-5 h-5" />,
    color: "from-orange-500 to-red-500"
  },
  {
    title: "Vacancy",
    desc: "Работа на платформе и партнёров",
    path: "/programm/prog1",
    icon: <Briefcase className="w-5 h-5" />,
    color: "from-indigo-500 to-blue-500"
  },
  {
    title: "Learn",
    desc: "Все доступные курсы и программы",
    path: "/course/platform/catalog",
    icon: <GraduationCap className="w-5 h-5" />,
    color: "from-yellow-500 to-orange-500"
  },
  {
    title: "Data Repository",
    desc: "Центр научных инициатив",
    path: "/science/all",
    icon: <Beaker className="w-5 h-5" />,
    color: "from-teal-500 to-cyan-500"
  },
];

export const universities: UniversityItem[] = [
  { name: "Nazarbayev University", path: "/university/1" },
  { name: "Al-Farabi Kazakh National University", path: "/university/2" },
  { name: "Karaganda Technical University", path: "/university/3" },
  { name: "Suleyman Demirel University", path: "/university/4" },
  { name: "KIMEP University", path: "/university/5" },
  { name: "Kazakh-British Technical University", path: "/university/6" },
  { name: "Karaganda Medical University", path: "/university/7" },
  { name: "Satbayev University", path: "/university/8" },
  { name: "Kazakh National Pedagogical University", path: "/university/9" },
  { name: "Eurasian National University", path: "/university/10" },
  { name: "Kazakh National Agrarian University", path: "/university/11" },
  { name: "Kazakh University of Economics", path: "/university/13" },
  { name: "Kazakh National Conservatory", path: "/university/14" },
  { name: "Karaganda Industrial University", path: "/university/17" },
];

export const menuItems: MenuItem[] = [
  { name: "Platform", path: "/platform" },
  {
    name: "For Education",
    path: "/university",
    sublinks: [
      { name: "Университеты", path: "/university" },
      { name: "Стипендии", path: "/scholarships" },
    ],
  },
  { name: "Product", path: "/business" },
  { name: "Open Space", path: "/store" },
];

export const hideHeaderPaths = [
  "/auth",
  "/forum",
  "/platform",
  "/jobs",
  "/course/subscription",
];

/* ------------------------------------------------- */
/*  УТИЛИТЫ  */
/* ------------------------------------------------- */
export const getHeaderStyles = (pathname: string | null, isScrolled: boolean): HeaderStyles => {
  if (
    pathname?.includes('/programm') || 
    pathname?.includes('/course/platform/catalog') ||
    pathname?.includes('/jobs')
  ) {
    return {
      bgColor: isScrolled ? 'bg-white/95' : 'bg-white',
      textColor: 'text-gray-900',
      searchBg: 'bg-gray-100',
      searchBorder: 'border-gray-200',
      searchText: 'text-gray-900',
      searchPlaceholder: 'placeholder-gray-500',
      menuHover: 'hover:bg-gray-100',
      logoText: 'text-gray-900',
      megaMenuBg: 'bg-white',
      megaMenuBorder: 'border-gray-200',
      megaMenuText: 'text-gray-900',
      megaMenuDesc: 'text-gray-600',
    };
  }

  if (
    pathname?.includes('/course') || 
    pathname?.includes('/science')
  ) {
    return {
      bgColor: isScrolled ? 'bg-gray-950/95' : 'bg-black/20',
      textColor: 'text-white',
      searchBg: 'bg-white/5',
      searchBorder: 'border-white/10',
      searchText: 'text-white',
      searchPlaceholder: 'placeholder-gray-500',
      menuHover: 'hover:bg-white/5',
      logoText: 'text-white',
      megaMenuBg: 'bg-gray-900/95',
      megaMenuBorder: 'border-white/10',
      megaMenuText: 'text-white',
      megaMenuDesc: 'text-gray-400',
    };
  }

  return {
    bgColor: isScrolled 
      ? 'bg-gray-950/95 backdrop-blur-xl shadow-2xl shadow-orange-500/5' 
      : 'bg-gradient-to-b from-black/60 via-black/40 to-transparent backdrop-blur-md',
    textColor: 'text-white',
    searchBg: 'bg-white/5',
    searchBorder: 'border-white/10',
    searchText: 'text-white',
    searchPlaceholder: 'placeholder-gray-500',
    menuHover: 'hover:bg-white/5',
    logoText: 'text-white',
    megaMenuBg: 'bg-gray-900/95',
    megaMenuBorder: 'border-white/10',
    megaMenuText: 'text-white',
    megaMenuDesc: 'text-gray-400',
  };
};

export const shouldHideHeader = (pathname: string | null, hidePaths: string[]): boolean => {
  return hidePaths.some((p) => pathname?.startsWith(p));
};

/* ------------------------------------------------- */
/*  КОМПОНЕНТ ВЫБОРА ЯЗЫКА  */
/* ------------------------------------------------- */
export const LanguageSelector = ({ isScrolled }: { isScrolled: boolean }) => {
  const { i18n } = useTranslation()
  const [currentLang, setCurrentLang] = useState<'ru' | 'en' | 'kz'>('ru')
  const [isLangOpen, setIsLangOpen] = useState(false)

  const languages = [
    { code: 'ru' as const, name: 'Рус', flag: '🇷🇺', fullName: 'Русский' },
    { code: 'en' as const, name: 'Eng', flag: '🇺🇸', fullName: 'English' },
    { code: 'kz' as const, name: 'Қаз', flag: '🇰🇿', fullName: 'Қазақша' }
  ]

  useEffect(() => {
    const savedLang = (localStorage.getItem('preferred-language') as 'ru' | 'en' | 'kz') || 'ru'
    setCurrentLang(savedLang)
    i18n.changeLanguage(savedLang)
    document.documentElement.lang = savedLang
  }, [i18n])

  const changeLanguage = (lng: 'ru' | 'en' | 'kz') => {
    i18n.changeLanguage(lng)
    setCurrentLang(lng)
    localStorage.setItem('preferred-language', lng)
    document.documentElement.lang = lng
    setIsLangOpen(false)
  }

  const currentLanguage = languages.find(lang => lang.code === currentLang)

  return (
    <div className="relative">
      <motion.button
        onClick={() => setIsLangOpen(!isLangOpen)}
        className={`flex items-center gap-2 px-4 py-2 ${
          isScrolled 
            ? 'bg-white/10 hover:bg-white/20' 
            : 'bg-white/5 hover:bg-white/10'
        } backdrop-blur-sm rounded-full transition-all border border-white/20 hover:border-white/30`}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        <span className="text-xl">{currentLanguage?.flag}</span>
        <span className="text-sm font-medium text-white">{currentLanguage?.name}</span>
        <motion.svg
          className="w-4 h-4 text-white/70"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          animate={{ rotate: isLangOpen ? 180 : 0 }}
          transition={{ duration: 0.3 }}
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </motion.svg>
      </motion.button>

      <AnimatePresence>
        {isLangOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -10 }}
            className="absolute right-0 mt-2 w-48 bg-black/90 backdrop-blur-md border border-gray-700 rounded-2xl p-2 shadow-2xl z-50"
          >
            <div className="flex flex-col gap-1">
              {languages.map((lang) => (
                <motion.button
                  key={lang.code}
                  onClick={() => changeLanguage(lang.code)}
                  className={`px-4 py-3 rounded-xl transition-all duration-300 flex items-center gap-3 ${
                    currentLang === lang.code
                      ? 'bg-blue-600/20 text-blue-300 border border-blue-500/30'
                      : 'hover:bg-gray-800/50 text-gray-300'
                  }`}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <span className="text-xl">{lang.flag}</span>
                  <div className="flex flex-col items-start">
                    <span className="font-medium">{lang.name}</span>
                    <span className="text-xs text-gray-400">{lang.fullName}</span>
                  </div>
                  {currentLang === lang.code && (
                    <motion.div
                      className="ml-auto w-2 h-2 bg-blue-400 rounded-full"
                      animate={{ scale: [1, 1.2, 1] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    />
                  )}
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

/* ------------------------------------------------- */
/*  ХУКИ  */
/* ------------------------------------------------- */
export const useScrollDetection = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return isScrolled;
};

export const useAuthStatus = () => {
  const [userName, setUserName] = useState<string | null>(null);
  const [userType, setUserType] = useState<string | null>(null);
  const [profileAvatar, setProfileAvatar] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const checkAuthStatus = async () => {
      try {
        // Проверяем наличие данных в localStorage
        const savedName = localStorage.getItem("userName");
        const savedType = localStorage.getItem("userType");
        const savedProfile = localStorage.getItem("social_profile_v1");
        
        if (savedName) {
          setUserName(savedName);
          setUserType(savedType);
          
          // Пытаемся получить аватар из сохраненного профиля
          if (savedProfile) {
            try {
              const profileData = JSON.parse(savedProfile);
              if (profileData.avatar) {
                setProfileAvatar(profileData.avatar);
              }
            } catch (e) {
              console.warn("Error parsing profile data:", e);
            }
          }
        }
        
        // Дополнительно проверяем на сервере
        const res = await fetch("http://localhost:5000/api/auth/check", {
          credentials: "include",
        });
        
        if (res.ok) {
          const data = await res.json();
          if (data.user) {
            setUserName(data.user.name || data.user.companyName);
            setUserType(data.user.type);
            
            // Получаем аватар с сервера
            if (data.user.avatar) {
              try {
                const avatarResponse = await fetch(`http://localhost:5000${data.user.avatar}`);
                if (avatarResponse.ok) {
                  const blob = await avatarResponse.blob();
                  const dataUrl = await new Promise<string>((resolve) => {
                    const reader = new FileReader();
                    reader.onload = () => resolve(reader.result as string);
                    reader.readAsDataURL(blob);
                  });
                  setProfileAvatar(dataUrl);
                }
              } catch (e) {
                console.warn("Error loading avatar:", e);
              }
            }
          }
        }
      } catch (error) {
        console.warn("Auth check failed:", error);
      } finally {
        setIsLoading(false);
      }
    };
    
    checkAuthStatus();
  }, []);

  const handleLogout = async () => {
    try {
      await fetch("http://localhost:5000/api/auth/logout", {
        method: "POST",
        credentials: "include",
      });
      
      // Очищаем локальные данные
      localStorage.removeItem("userName");
      localStorage.removeItem("userType");
      localStorage.removeItem("position");
      localStorage.removeItem("connections");
      localStorage.removeItem("about");
      localStorage.removeItem("social_profile_v1");
      localStorage.removeItem("profile");
      
      setUserName(null);
      setUserType(null);
      setProfileAvatar(null);
      
      // Редирект на страницу входа
      window.location.href = "/auth";
    } catch (error) {
      console.error("Logout error:", error);
    }
  };

  return {
    userName,
    userType,
    profileAvatar,
    isLoading,
    handleLogout,
    setProfileAvatar,
    setUserName,
    setUserType,
  };
};

/* ------------------------------------------------- */
/*  МОБАЙЛ-ЭЛЕМЕНТ (поддержка 3-х уровней)  */
/* ------------------------------------------------- */
export interface MobileMenuItemProps {
  item: MenuItem;
  pathname: string | null;
  setIsMobileMenuOpen: React.Dispatch<React.SetStateAction<boolean>>;
  textColor: string;
  activeColor: string;
}

export const MobileMenuItem = ({
  item,
  pathname,
  setIsMobileMenuOpen,
  textColor,
  activeColor,
}: MobileMenuItemProps) => {
  const [open, setOpen] = useState(false);
  const [deepOpen, setDeepOpen] = useState(false);

  return (
    <li className="border-b border-gray-700 pb-2">
      <div
        className="flex justify-between items-center py-2 cursor-pointer"
        onClick={() => (item.sublinks ? setOpen(!open) : setIsMobileMenuOpen(false))}
      >
        <Link href={item.path}>
          <span
            className={`${pathname?.startsWith(item.path) ? activeColor : textColor}`}
          >
            {item.name}
          </span>
        </Link>
        {item.sublinks && <span>{open ? "▲" : "▼"}</span>}
      </div>

      {item.sublinks && open && (
        <div className="pl-4 mt-1 space-y-1">
          {item.sublinks.map((sub, si) => (
            <div key={si}>
              <div
                className="flex justify-between items-center py-1 cursor-pointer text-gray-300"
                onClick={() =>
                  sub.sublinks ? setDeepOpen(!deepOpen) : setIsMobileMenuOpen(false)
                }
              >
                <Link href={sub.path} onClick={() => setIsMobileMenuOpen(false)}>
                  {sub.name}
                </Link>
                {sub.sublinks && <span className="text-sm">{deepOpen ? "▲" : "▼"}</span>}
              </div>

              {sub.sublinks && deepOpen && (
                <div className="pl-4 mt-1 space-y-1 max-h-60 overflow-y-auto">
                  {sub.sublinks.map((deep, di) => (
                    <Link
                      key={di}
                      href={deep.path}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="block text-sm text-gray-400 hover:text-white py-1"
                    >
                      {deep.name}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </li>
  );
};