// platform/components/Header.tsx
import React from "react";
import { motion } from "framer-motion";
import { FiBell, FiMoon, FiSun, FiMenu, FiSearch, FiBriefcase, FiBook, FiHome, FiMessageSquare, FiTrendingUp, FiShoppingBag, FiUser } from "react-icons/fi";
import { useRouter } from "next/navigation";
import { NavItem } from "../types";

interface HeaderProps {
  isDarkMode: boolean;
  setIsDarkMode: (value: boolean) => void;
  searchQuery: string;
  setSearchQuery: (value: string) => void;
  profile: {
    name: string;
    avatar?: string;
  };
  setActiveNavItem: (item: NavItem) => void;
  activeNavItem: NavItem;
}

const platformIcons = [
  { 
    icon: <FiBriefcase size={20} />, 
    label: "Карьера", 
    path: "/programm",
    color: "text-blue-500 hover:text-blue-600 dark:text-blue-400 dark:hover:text-blue-300",
    navItem: "home" as NavItem
  },
  { 
    icon: <FiBook size={20} />, 
    label: "Курсы", 
    path: "/course",
    color: "text-purple-500 hover:text-purple-600 dark:text-purple-400 dark:hover:text-purple-300",
    navItem: "home" as NavItem
  },
  { 
    icon: <FiHome size={20} />, 
    label: "Образование", 
    path: "/university",
    color: "text-green-500 hover:text-green-600 dark:text-green-400 dark:hover:text-green-300",
    navItem: "home" as NavItem
  },
  { 
    icon: <FiMessageSquare size={20} />, 
    label: "Форум", 
    path: "/forum",
    color: "text-orange-500 hover:text-orange-600 dark:text-orange-400 dark:hover:text-orange-300",
    navItem: "home" as NavItem
  },
  { 
    icon: <FiTrendingUp size={20} />, 
    label: "Бизнес", 
    path: "/business",
    color: "text-red-500 hover:text-red-600 dark:text-red-400 dark:hover:text-red-300",
    navItem: "home" as NavItem
  },
  { 
    icon: <FiShoppingBag size={20} />, 
    label: "Маркет", 
    path: "/store",
    color: "text-indigo-500 hover:text-indigo-600 dark:text-indigo-400 dark:hover:text-indigo-300",
    navItem: "home" as NavItem
  },
    { 
    icon: <FiHome size={20} />, 
    label: "Хаб", 
    path: "/platform/Hub",
    color: "text-indigo-500 hover:text-indigo-600 dark:text-indigo-400 dark:hover:text-indigo-300",
    navItem: "home" as NavItem
  },
];

const Header: React.FC<HeaderProps> = ({
  isDarkMode,
  setIsDarkMode,
  searchQuery,
  setSearchQuery,
  profile,
  setActiveNavItem,
  activeNavItem,
}) => {
  const router = useRouter();

  const handleIconClick = (path: string, label: string, navItem: NavItem) => {
    setActiveNavItem(navItem);
    router.push(path);
    console.log(`Navigating to ${label}: ${path}`);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white dark:bg-gray-800 shadow-md h-16 border-b border-gray-200 dark:border-gray-700">
      <div className="h-full mx-auto px-4 flex items-center justify-between gap-4">
        {/* Левая часть: меню и 6 иконок платформы */}
        <div className="flex items-center gap-4">
          <motion.button
            onClick={() => setActiveNavItem(activeNavItem === "menu" ? "home" : "menu")}
            className="p-2.5 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <FiMenu size={22} className="text-gray-700 dark:text-gray-300" />
          </motion.button>
          
          <div className="hidden md:flex items-center gap-0">
            {platformIcons.map((item, index) => (
              <motion.button
                key={index}
                onClick={() => handleIconClick(item.path, item.label, item.navItem)} 
                className={`group relative p-3 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-700 transition-all duration-200 ${item.color}`}
                title={item.label}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {item.icon}
                <div className="absolute -bottom-10 left-1/2 transform -translate-x-1/2 px-3 py-1.5 bg-gray-800 dark:bg-gray-900 text-white text-sm rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap pointer-events-none z-10 shadow-lg">
                  {item.label}
                  <div className="absolute -top-1 left-1/2 transform -translate-x-1/2 w-3 h-3 bg-gray-800 dark:bg-gray-900 rotate-45"></div>
                </div>
              </motion.button>
            ))}
          </div>
        </div>
        
        {/* Центральная часть: поиск */}
        <div className="flex-1 max-w-2xl">
          <div className="relative">
            <FiSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 dark:text-gray-500" size={20} />
            <input
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search posts, people, events..."
              className="w-full pl-12 pr-4 py-3 rounded-xl bg-gray-100 dark:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:focus:ring-indigo-400 text-gray-800 dark:text-gray-200 placeholder-gray-500 dark:placeholder-gray-400 transition-all"
            />
          </div>
        </div>
        
        {/* Правая часть: уведомления, тема, профиль */}
        <div className="flex items-center gap-2">
          <motion.button
            onClick={() => setActiveNavItem("notifications")}
            className="p-3 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors relative"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <FiBell size={22} className="text-gray-700 dark:text-gray-300" />
            <div className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full flex items-center justify-center">
              <span className="text-xs text-white font-bold">3</span>
            </div>
          </motion.button>
          
          <motion.button
            onClick={() => setIsDarkMode(!isDarkMode)}
            className="p-3 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            {isDarkMode ? (
              <FiSun size={22} className="text-yellow-500" />
            ) : (
              <FiMoon size={22} className="text-gray-700 dark:text-gray-300" />
            )}
          </motion.button>
          
          <motion.div 
            className="flex items-center gap-3 p-1.5 pl-3 pr-4 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors cursor-pointer"
            onClick={() => setActiveNavItem("profile")}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-indigo-100 dark:border-indigo-900">
              {profile.avatar ? (
                <img src={profile.avatar} alt={profile.name} className="w-full h-full object-cover" />
              ) : (
                <div className="w-full h-full bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center">
                  <FiUser size={18} className="text-white" />
                </div>
              )}
            </div>
            <div className="hidden lg:block">
              <p className="text-sm font-semibold text-gray-800 dark:text-gray-200">{profile.name}</p>
              <p className="text-xs text-gray-500 dark:text-gray-400">Профиль</p>
            </div>
          </motion.div>
        </div>
      </div>
      
      {/* Мобильная версия иконок */}
      <div className="md:hidden absolute bottom-0 left-0 right-0 transform translate-y-full bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 py-2 px-3 shadow-lg">
        <div className="flex items-center justify-between overflow-x-auto scrollbar-hide gap-1">
          {platformIcons.map((item, index) => (
            <motion.button
              key={index}
              onClick={() => handleIconClick(item.path, item.label, item.navItem)} 
              className={`flex flex-col items-center p-2 min-w-16 ${item.color}`}
              whileTap={{ scale: 0.95 }}
            >
              {item.icon}
              <span className="text-xs mt-1 font-medium">{item.label}</span>
            </motion.button>
          ))}
        </div>
      </div>
      
      <style jsx>{`
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </header>
  );
};

export default Header;