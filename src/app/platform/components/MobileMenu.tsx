// platform/components/MobileMenu.tsx
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FiHome,
  FiUser,
  FiMessageSquare,
  FiUsers,
  FiBookmark,
  FiCalendar,
  FiBell,
  FiLogOut,
  FiX,
  FiGrid,
  FiChevronRight,
} from "react-icons/fi";
import { NavItem } from "../types";
import MarketplaceWidget from "./components/MarketplaceWidget";
import ContactsWidget from "./components/ContactsWidget";
import StoriesWidget from "./components/StoriesWidget";

interface MobileMenuProps {
  activeNavItem: NavItem;
  setActiveNavItem: (item: NavItem) => void;
  handleLogout: () => void;
}

const MobileMenu: React.FC<MobileMenuProps> = ({ activeNavItem, setActiveNavItem, handleLogout }) => {
  const [showWidgets, setShowWidgets] = useState(false);

  const navItems = [
    { id: "home" as NavItem, label: "Home", icon: FiHome },
    { id: "profile" as NavItem, label: "Profile", icon: FiUser },
    { id: "messages" as NavItem, label: "Messages", icon: FiMessageSquare },
    { id: "friends" as NavItem, label: "Friends", icon: FiUsers },
    { id: "bookmarks" as NavItem, label: "Bookmarks", icon: FiBookmark },
    { id: "events" as NavItem, label: "Events", icon: FiCalendar },
    { id: "notifications" as NavItem, label: "Notifications", icon: FiBell },
  ];

  // Виджеты для мобильного меню
  const mobileWidgets = [
    { id: "stories" as NavItem, label: "Stories", icon: "📖" },
    { id: "marketplace" as NavItem, label: "Marketplace", icon: "🛒" },
    { id: "contacts" as NavItem, label: "Contacts", icon: "👥" },
  ];

  // Рендер виджетов
  const renderWidgetContent = () => {
    switch (showWidgets) {
      case true:
        return (
          <>
            {/* Заголовок виджетов */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex items-center justify-between mb-6"
            >
              <button
                onClick={() => setShowWidgets(false)}
                className="flex items-center text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white"
              >
                <FiChevronRight className="rotate-180 mr-2" />
                Back to Menu
              </button>
              <h2 className="text-xl font-bold text-gray-900 dark:text-white">Widgets</h2>
            </motion.div>

            {/* Контент виджетов */}
            <div className="space-y-6 max-h-[70vh] overflow-y-auto pb-20">
              <StoriesWidget />
              <MarketplaceWidget />
              <ContactsWidget />
            </div>
          </>
        );

      default:
        return (
          <>
            {/* Заголовок меню */}
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Menu</h2>
              <button
                onClick={() => setActiveNavItem("home")}
                className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700"
              >
                <FiX size={24} />
              </button>
            </div>

            {/* Основная навигация */}
            <nav className="space-y-2 mb-6">
              {navItems.map(({ id, label, icon: Icon }) => (
                <motion.button
                  key={id}
                  onClick={() => {
                    setActiveNavItem(id);
                  }}
                  className={`flex items-center justify-between w-full p-4 rounded-xl transition-all ${
                    activeNavItem === id
                      ? "bg-indigo-500 text-white"
                      : "text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800"
                  }`}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <div className="flex items-center">
                    <Icon className="mr-3 text-lg" />
                    <span className="font-medium">{label}</span>
                  </div>
                  <FiChevronRight />
                </motion.button>
              ))}
            </nav>

            {/* Раздел виджетов */}
            <div className="mb-6">
              <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-3">
                Widgets
              </h3>
              <div className="space-y-2">
                {mobileWidgets.map(({ id, label, icon }) => (
                  <motion.button
                    key={id}
                    onClick={() => setShowWidgets(true)}
                    className="flex items-center justify-between w-full p-4 rounded-xl bg-gray-50 dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <div className="flex items-center">
                      <span className="text-xl mr-3">{icon}</span>
                      <span className="font-medium text-gray-700 dark:text-gray-300">{label}</span>
                    </div>
                    <FiChevronRight className="text-gray-400" />
                  </motion.button>
                ))}
              </div>
            </div>

            {/* Кнопка выхода */}
            <motion.button
              onClick={handleLogout}
              className="flex items-center justify-center w-full p-4 rounded-xl bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 hover:bg-red-100 dark:hover:bg-red-900/30 transition-colors mt-6"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <FiLogOut className="mr-3" />
              <span className="font-medium">Logout</span>
            </motion.button>
          </>
        );
    }
  };

  return (
    <AnimatePresence>
      {activeNavItem === "menu" && (
        <motion.div
          className="md:hidden fixed inset-0 z-40"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          {/* Overlay */}
          <motion.div
            className="absolute inset-0 bg-black/50"
            onClick={() => setActiveNavItem("home")}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />

          {/* Меню панель */}
          <motion.div
            className="absolute left-0 top-0 h-full w-80 max-w-[85%] bg-white dark:bg-gray-900 shadow-xl"
            initial={{ x: -300 }}
            animate={{ x: 0 }}
            exit={{ x: -300 }}
            transition={{ type: "spring", damping: 25 }}
          >
            <div className="h-full overflow-y-auto p-4 pt-6">
              {renderWidgetContent()}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default MobileMenu;