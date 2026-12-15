// platform/components/Sidebar.tsx
import React, { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import {
  FiHome,
  FiUser,
  FiMessageSquare,
  FiUsers,
  FiBookmark,
  FiCalendar,
  FiBell,
  FiLogOut,
  FiCreditCard,
  FiTrendingUp,
  FiCompass,
  FiZap,
  FiChevronLeft,
  FiChevronRight,
  FiHash,
  FiGlobe,
  FiBox
} from "react-icons/fi";
import { NavItem } from "../types";

interface SidebarProps {
  activeNavItem: NavItem;
  setActiveNavItem: (item: NavItem) => void;
  handleLogout: () => void;
  collapsed: boolean;
  setCollapsed: (collapsed: boolean) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ 
  activeNavItem, 
  setActiveNavItem, 
  handleLogout,
  collapsed,
  setCollapsed
}) => {
  
  const navItems = [
    { id: "home" as NavItem, label: "Home", icon: FiHome, badge: null },
    { id: "ai" as NavItem, label: "AI Assistant", icon: FiBox, badge: "New" }, 
    { id: "profile" as NavItem, label: "Profile", icon: FiUser, badge: null },
    { id: "dashboard" as NavItem, label: "Dashboard", icon: FiTrendingUp, badge: "New" },
    { id: "messages" as NavItem, label: "Messages", icon: FiMessageSquare, badge: "3" },
    { id: "friends" as NavItem, label: "Friends", icon: FiUsers, badge: null },
    { id: "community" as NavItem, label: "Community", icon: FiCompass, badge: null },
    { id: "bank" as NavItem, label: "Bank", icon: FiCreditCard, badge: null },
    { id: "bookmarks" as NavItem, label: "Bookmarks", icon: FiBookmark, badge: "12" },
    { id: "events" as NavItem, label: "Events", icon: FiCalendar, badge: null },
    { id: "notifications" as NavItem, label: "Notifications", icon: FiBell, badge: "5" },
  ];
  
  const shortcuts = [
    { id: "trending" as NavItem, label: "#trending", icon: FiHash },
    { id: "global" as NavItem, label: "Global Feed", icon: FiGlobe },
    { id: "create" as NavItem, label: "Create", icon: FiZap },
  ];

  // Свернутый режим - компактный и фиксированный под хедером
  if (collapsed) {
    return (
      <motion.aside 
        initial={{ width: 0 }}
        animate={{ width: "5rem" }}
        className="hidden md:flex flex-col fixed left-0 top-16 h-[calc(100vh-4rem)] bg-white dark:bg-gray-900 border-r border-gray-100 dark:border-gray-800 shadow-sm z-40"
        style={{ height: 'calc(100vh - 4rem)' }}
      >
        {/* Логотип в компактном режиме */}
        <div className="p-4 border-b border-gray-100 dark:border-gray-800 flex items-center justify-center">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center text-white font-bold text-sm">
            CS
          </div>
        </div>
        
        {/* Компактная навигация - ВСЕ элементы видно сразу */}
        <div className="flex-1 py-2 px-1 space-y-1 overflow-y-auto">
          {navItems.map(({ id, icon: Icon, badge }) => (
            <motion.button
              key={id}
              onClick={() => setActiveNavItem(id)}
              className="relative w-full h-10 flex items-center justify-center group"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <div className={`w-8 h-8 flex items-center justify-center rounded-lg ${
                activeNavItem === id 
                  ? "bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400" 
                  : "text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800"
              }`}>
                <Icon size={18} />
              </div>
              
              {/* Бейдж уведомлений */}
              {badge && (
                <div className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-red-500 text-white text-[10px] rounded-full flex items-center justify-center">
                  {badge}
                </div>
              )}
              
              {/* Тулкип при наведении */}
              <div className="absolute left-full ml-2 px-2 py-1.5 bg-gray-900 text-white text-xs rounded-md opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap shadow-lg z-50">
                {navItems.find(item => item.id === id)?.label}
                {badge && <span className="ml-1 text-red-300">({badge})</span>}
              </div>
            </motion.button>
          ))}
        </div>

        {/* Кнопка разворачивания */}
        <div className="p-3 border-t border-gray-100 dark:border-gray-800">
          <motion.button
            onClick={() => setCollapsed(false)}
            className="w-9 h-9 flex items-center justify-center rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-500 dark:text-gray-400 mx-auto"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
          >
            <FiChevronRight size={16} />
          </motion.button>
        </div>
      </motion.aside>
    );
  }

  // Развернутый режим - фиксированный под хедером
  return (
    <motion.aside 
      initial={{ width: 0 }}
      animate={{ width: "16rem" }}
      className="hidden md:flex flex-col fixed left-0 top-16 h-[calc(100vh-4rem)] bg-white dark:bg-gray-900 border-r border-gray-100 dark:border-gray-800 shadow-sm z-40"
      style={{ height: 'calc(100vh - 4rem)' }}
    >
      {/* Заголовок с логотипом */}
      <div className="p-5 border-b border-gray-100 dark:border-gray-800 flex-shrink-0">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center text-white font-bold shadow-md">
              CS
            </div>
            <div>
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Talflair</h2>
              <p className="text-xs text-gray-500 dark:text-gray-400">Social platform</p>
            </div>
          </div>
          <motion.button
            onClick={() => setCollapsed(true)}
            className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-500 dark:text-gray-400"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
          >
            <FiChevronLeft size={18} />
          </motion.button>
        </div>
      </div>

      {/* Быстрые шорткаты */}
      <div className="p-4 border-b border-gray-100 dark:border-gray-800 flex-shrink-0">
        <div className="flex flex-wrap gap-2">
          {shortcuts.map(({ id, label, icon: Icon }) => (
            <motion.button
              key={id}
              onClick={() => setActiveNavItem(id)}
              className="flex items-center space-x-1.5 px-3 py-1.5 rounded-full bg-gray-50 dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 text-xs whitespace-nowrap"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Icon size={12} />
              <span>{label}</span>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Основная навигация */}
      <div className="flex-1 overflow-y-auto py-4">
        <div className="px-3">
          <h3 className="text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider px-3 mb-2">
            Navigation
          </h3>
          
          <div className="space-y-1">
            {navItems.map(({ id, label, icon: Icon, badge }) => (
              <motion.button
                key={id}
                onClick={() => setActiveNavItem(id)}
                className={`relative w-full flex items-center justify-between px-4 py-3 rounded-lg transition-all ${
                  activeNavItem === id 
                    ? "bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600 dark:text-indigo-400" 
                    : "hover:bg-gray-50 dark:hover:bg-gray-800 text-gray-700 dark:text-gray-300"
                }`}
                whileHover={{ x: 2 }}
                whileTap={{ scale: 0.98 }}
              >
                <div className="flex items-center">
                  <div className={`w-9 h-9 flex items-center justify-center rounded-lg mr-3 ${
                    activeNavItem === id 
                      ? "bg-indigo-100 dark:bg-indigo-800" 
                      : "bg-gray-100 dark:bg-gray-800"
                  }`}>
                    <Icon size={16} />
                  </div>
                  <span className="text-sm font-medium">{label}</span>
                </div>
                
                <div className="flex items-center space-x-2">
                  {badge && (
                    <div className={`text-xs px-2 py-1 rounded-full min-w-[20px] text-center ${
                      badge === "New" 
                        ? "bg-green-100 text-green-600 dark:bg-green-900 dark:text-green-300"
                        : "bg-indigo-100 text-indigo-600 dark:bg-indigo-900 dark:text-indigo-300"
                    }`}>
                      {badge}
                    </div>
                  )}
                  
                  {activeNavItem === id && (
                    <div className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse" />
                  )}
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      </div>
      
      {/* Выход */}
      <div className="p-4 border-t border-gray-100 dark:border-gray-800 flex-shrink-0">
        <motion.button
          onClick={handleLogout}
          className="w-full flex items-center justify-center p-3 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-700 dark:text-gray-300 transition-colors"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <FiLogOut className="mr-3" size={16} />
          <span className="text-sm font-medium">Logout</span>
        </motion.button>
      </div>
    </motion.aside>
  );
};

export default Sidebar;