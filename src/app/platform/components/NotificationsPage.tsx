// platform/components/NotificationsPage.tsx
import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiHeart, FiMessageCircle, FiUserPlus, FiCalendar } from "react-icons/fi";
import NotificationsSettings from "./components/NotificationsSettings";

interface Notification {
  id: string;
  type: "like" | "comment" | "friend" | "invitation";
  content: string;
  from: { name: string; avatar?: string };
  createdAt: number;
  action?: { label: string; onClick: () => void };
}

interface NotificationsPageProps {
  notifications: Notification[];
  groupNotifications: () => {
    today: Notification[];
    thisWeek: Notification[];
    earlier: Notification[];
  };
}

const NotificationsPage: React.FC<NotificationsPageProps> = ({
  notifications,
  groupNotifications,
}) => {
  const grouped = groupNotifications();

  return (
    <div className="max-w-4xl mx-auto p-4 sm:p-6 space-y-6">
      <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">Notifications</h2>
      <NotificationsSettings />
      {Object.entries(grouped).map(([period, notifs]) => (
        notifs.length > 0 && (
          <div key={period} className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
              {period === "today" ? "Today" : period === "thisWeek" ? "This Week" : "Earlier"}
            </h3>
            <div className="space-y-3">
              <AnimatePresence>
                {notifs.map((notification) => (
                  <motion.div
                    key={notification.id}
                    className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-4 flex items-center space-x-4"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2 }}
                  >
                    <div className="w-10 h-10 rounded-full overflow-hidden">
                      <img src={notification.from.avatar || "/avatars/default.jpg"} alt="Author" className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center space-x-2">
                        {notification.type === "like" && <FiHeart className="text-red-500 w-5 h-5" />}
                        {notification.type === "comment" && <FiMessageCircle className="text-indigo-500 w-5 h-5" />}
                        {notification.type === "friend" && <FiUserPlus className="text-green-500 w-5 h-5" />}
                        {notification.type === "invitation" && <FiCalendar className="text-purple-500 w-5 h-5" />}
                        <span className="text-base font-medium text-gray-900 dark:text-gray-100">{notification.content}</span>
                      </div>
                      <div className="text-sm text-gray-500 dark:text-gray-400">{new Date(notification.createdAt).toLocaleString()}</div>
                    </div>
                    {notification.action && (
                      <motion.button
                        onClick={notification.action.onClick}
                        className="px-4 py-1.5 rounded-full bg-indigo-500 text-white hover:bg-indigo-600"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        {notification.action.label}
                      </motion.button>
                    )}
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </div>
        )
      ))}
    </div>
  );
};

export default NotificationsPage;