// platform/components/BookmarksPage.tsx
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiBookmark, FiX, FiChevronRight, FiMoreVertical, FiClock, FiUser } from "react-icons/fi";
import { HiOutlineTag } from "react-icons/hi";

interface Bookmark {
  id: string;
  type: "post" | "vacancy" | "course" | "event";
  title: string;
  author: { name: string; avatar?: string };
  image?: string;
  tags: string[];
  createdAt: number;
  description?: string;
  url?: string;
}

interface BookmarksPageProps {
  bookmarks: Bookmark[];
  bookmarkTab: "post" | "vacancy" | "course" | "event";
  setBookmarkTab: (tab: "post" | "vacancy" | "course" | "event") => void;
  onRemoveBookmark?: (id: string) => void;
}

const BookmarksPage: React.FC<BookmarksPageProps> = ({
  bookmarks,
  bookmarkTab,
  setBookmarkTab,
  onRemoveBookmark,
}) => {
  const [hoveredBookmark, setHoveredBookmark] = useState<string | null>(null);

  const filteredBookmarks = bookmarks
    .filter(bookmark => bookmark.type === bookmarkTab)
    .sort((a, b) => b.createdAt - a.createdAt);

  const typeIcons = {
    post: "📝",
    vacancy: "💼",
    course: "📚",
    event: "🎯",
  };

  const typeLabels = {
    post: "Post",
    vacancy: "Vacancy",
    course: "Course",
    event: "Event",
  };

  const formatTime = (timestamp: number) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

    if (diffDays === 0) return "Today";
    if (diffDays === 1) return "Yesterday";
    if (diffDays < 7) return `${diffDays}d ago`;
    if (diffDays < 30) return `${Math.floor(diffDays / 7)}w ago`;
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 sm:px-6">
      {/* Header */}
      <div className="mb-12">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-3xl font-light text-gray-900 dark:text-gray-100 mb-2">
              Bookmarks
            </h1>
            <p className="text-gray-400 dark:text-gray-500 text-sm">
              {bookmarks.length} saved items
            </p>
          </div>
          <div className="w-10 h-10 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center">
            <FiBookmark className="w-5 h-5 text-gray-400" />
          </div>
        </div>

        {/* Minimal Tabs */}
        <div className="flex space-x-1 border-b border-gray-200 dark:border-gray-800">
          {(["post", "vacancy", "course", "event"] as const).map((tab) => {
            const isActive = bookmarkTab === tab;
            const count = bookmarks.filter(b => b.type === tab).length;
            
            return (
              <button
                key={tab}
                onClick={() => setBookmarkTab(tab)}
                className={`relative px-4 py-3 text-sm font-medium transition-colors duration-200 ${
                  isActive
                    ? "text-gray-900 dark:text-gray-100"
                    : "text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300"
                }`}
              >
                <div className="flex items-center space-x-2">
                  <span>{typeIcons[tab]}</span>
                  <span>{typeLabels[tab]}</span>
                  {count > 0 && (
                    <span className={`text-xs px-1.5 py-0.5 rounded-full ${
                      isActive 
                        ? "bg-gray-900 dark:bg-gray-100 text-white dark:text-gray-900" 
                        : "bg-gray-100 dark:bg-gray-800 text-gray-400"
                    }`}>
                      {count}
                    </span>
                  )}
                </div>
                {isActive && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-gray-900 dark:bg-gray-100"
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Bookmarks List */}
      <div className="space-y-3">
        <AnimatePresence mode="popLayout">
          {filteredBookmarks.length > 0 ? (
            filteredBookmarks.map((bookmark) => (
              <motion.div
                key={bookmark.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.2 }}
                className="group relative"
                onMouseEnter={() => setHoveredBookmark(bookmark.id)}
                onMouseLeave={() => setHoveredBookmark(null)}
              >
                {/* Bookmark Card */}
                <div className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-xl hover:border-gray-200 dark:hover:border-gray-700 transition-all duration-200 overflow-hidden">
                  <div className="p-5">
                    <div className="flex items-start justify-between gap-4">
                      {/* Left Content */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start gap-3 mb-3">
                          <div className="flex-shrink-0 w-8 h-8 rounded-lg bg-gray-50 dark:bg-gray-800 flex items-center justify-center text-sm">
                            {typeIcons[bookmark.type]}
                          </div>
                          <div className="flex-1 min-w-0">
                            <h3 className="text-lg font-normal text-gray-900 dark:text-gray-100 leading-tight mb-1.5 line-clamp-2">
                              {bookmark.title}
                            </h3>
                            {bookmark.description && (
                              <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed line-clamp-2">
                                {bookmark.description}
                              </p>
                            )}
                          </div>
                        </div>

                        {/* Metadata */}
                        <div className="flex items-center flex-wrap gap-4 text-sm text-gray-400 dark:text-gray-500 mt-4">
                          <div className="flex items-center gap-1.5">
                            <FiUser className="w-3.5 h-3.5" />
                            <span>{bookmark.author.name}</span>
                          </div>
                          <div className="flex items-center gap-1.5">
                            <FiClock className="w-3.5 h-3.5" />
                            <span>{formatTime(bookmark.createdAt)}</span>
                          </div>
                          
                          {/* Tags */}
                          {bookmark.tags.length > 0 && (
                            <div className="flex items-center gap-1.5">
                              <HiOutlineTag className="w-3.5 h-3.5" />
                              <div className="flex items-center gap-1">
                                {bookmark.tags.slice(0, 2).map((tag, index) => (
                                  <React.Fragment key={tag}>
                                    <span className="text-xs">{tag}</span>
                                    {index < bookmark.tags.slice(0, 2).length - 1 && (
                                      <span className="text-gray-300">•</span>
                                    )}
                                  </React.Fragment>
                                ))}
                                {bookmark.tags.length > 2 && (
                                  <span className="text-xs text-gray-400">+{bookmark.tags.length - 2}</span>
                                )}
                              </div>
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Right Actions */}
                      <div className="flex items-center gap-2">
                        {/* Remove Button - Appears on hover */}
                        <motion.button
                          initial={{ opacity: 0, width: 0 }}
                          animate={{ 
                            opacity: hoveredBookmark === bookmark.id ? 1 : 0,
                            width: hoveredBookmark === bookmark.id ? "auto" : 0
                          }}
                          onClick={() => onRemoveBookmark?.(bookmark.id)}
                          className="text-red-400 hover:text-red-500 transition-colors"
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.95 }}
                        >
                          <FiX className="w-5 h-5" />
                        </motion.button>

                        {/* Link Button */}
                        {bookmark.url && (
                          <a
                            href={bookmark.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-gray-300 dark:text-gray-600 hover:text-gray-400 dark:hover:text-gray-500 transition-colors"
                          >
                            <FiChevronRight className="w-5 h-5" />
                          </a>
                        )}
                      </div>
                    </div>

                    {/* Preview Image */}
                    {bookmark.image && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ 
                          opacity: hoveredBookmark === bookmark.id ? 1 : 0,
                          height: hoveredBookmark === bookmark.id ? 120 : 0 
                        }}
                        className="overflow-hidden rounded-lg mt-4"
                      >
                        <img
                          src={bookmark.image}
                          alt="Preview"
                          className="w-full h-32 object-cover"
                        />
                      </motion.div>
                    )}
                  </div>

                  {/* Progress Indicator */}
                  <motion.div
                    className="h-0.5 bg-gradient-to-r from-gray-200 to-gray-200 dark:from-gray-800 dark:to-gray-800"
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: hoveredBookmark === bookmark.id ? 1 : 0 }}
                    transition={{ duration: 0.3 }}
                  />
                </div>
              </motion.div>
            ))
          ) : (
            // Empty State
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-16"
            >
              <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-gray-50 dark:bg-gray-800 flex items-center justify-center">
                <FiBookmark className="w-8 h-8 text-gray-300 dark:text-gray-600" />
              </div>
              <h3 className="text-xl font-light text-gray-400 dark:text-gray-500 mb-2">
                No bookmarks yet
              </h3>
              <p className="text-gray-400 dark:text-gray-600 text-sm max-w-xs mx-auto">
                Save items to this tab and they'll appear here
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Floating Add Button */}
      {filteredBookmarks.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="fixed bottom-6 right-6"
        >
          <div className="flex items-center gap-3">
            <div className="bg-white dark:bg-gray-900 shadow-lg rounded-xl px-4 py-2 text-sm text-gray-500">
              {filteredBookmarks.length} items
            </div>
            <button
              onClick={() => onRemoveBookmark?.(filteredBookmarks[0].id)}
              className="w-12 h-12 bg-white dark:bg-gray-900 shadow-lg rounded-full flex items-center justify-center text-gray-400 hover:text-red-400 transition-colors"
            >
              <FiX className="w-5 h-5" />
            </button>
          </div>
        </motion.div>
      )}
    </div>
  );
};

export default BookmarksPage;