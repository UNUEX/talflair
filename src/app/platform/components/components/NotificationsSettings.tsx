// platform/components/components/NotificationsSettings.tsx
import React, { useState } from "react";
import { motion } from "framer-motion";
import { toast } from "react-hot-toast";

const NotificationsSettings: React.FC = () => {
  const [settings, setSettings] = useState({
    email: true,
    push: true,
    likes: true,
    comments: true,
    friends: true,
    events: true,
  });

  const handleToggle = (key: keyof typeof settings) => {
    setSettings((prev) => ({ ...prev, [key]: !prev[key] }));
    toast.success("Настройки уведомлений обновлены!");
  };

  return (
    <motion.div
      className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-md border border-gray-200/30 dark:border-gray-700/30 rounded-2xl p-6 shadow-sm"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2 }}
    >
      <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">Настройки уведомлений</h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {[
          { key: "email", label: "Уведомления по email" },
          { key: "push", label: "Push-уведомления" },
          { key: "likes", label: "Лайки" },
          { key: "comments", label: "Комментарии" },
          { key: "friends", label: "Запросы в друзья" },
          { key: "events", label: "События" },
        ].map(({ key, label }) => (
          <div key={key} className="flex items-center justify-between">
            <span className="text-base text-gray-700 dark:text-gray-300">{label}</span>
            <motion.button
              onClick={() => handleToggle(key as keyof typeof settings)}
              className={`relative w-12 h-6 rounded-full p-1 ${
                settings[key as keyof typeof settings]
                  ? "bg-gradient-to-r from-indigo-600 to-purple-600"
                  : "bg-gray-200 dark:bg-gray-700"
              } transition`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <div
                className={`w-5 h-5 rounded-full bg-white shadow-md transform transition ${
                  settings[key as keyof typeof settings] ? "translate-x-6" : ""
                }`}
              />
            </motion.button>
          </div>
        ))}
      </div>
    </motion.div>
  );
};

export default NotificationsSettings;