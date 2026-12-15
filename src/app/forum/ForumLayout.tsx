// src/app/forum/ForumLayout.tsx
"use client";

import { motion, AnimatePresence, LayoutGroup } from "framer-motion";
import React from "react";
import { 
  FiChevronUp, 
  FiTrendingUp, 
  FiUsers, 
  FiMessageSquare, 
  FiFilter, 
  FiClock, 
  FiActivity,
  FiSearch,
  FiX
} from "react-icons/fi";
import Sidebar from "@/components/sidebar";
import AIAssistant from "@/components/ai-assistant";

// --- Types (Preserved exactly as requested) ---
interface ForumLayoutProps {
  // State from logic
  isLoading: boolean;
  isRedirecting: boolean;
  isCreatingPost: boolean;
  expandedPost: any;
  postType: 'question' | 'blog' | 'discussion' | 'news' | 'resource' | null;
  searchQuery: string;
  activeCategory: string | null;
  filteredPosts: any[];
  allPosts: any[];
  staticActiveUsers: any[];
  dynamicCategories: any[];
  
  // Functions from logic
  setIsCreatingPost: (value: boolean) => void;
  setActiveCategory: (value: string | null) => void;
  setSearchQuery: (value: string) => void;
  setExpandedPost: (value: any) => void;
  setPostType: (value: 'question' | 'blog' | 'discussion' | 'news' | 'resource' | null) => void;
  handleCreatePost: () => void;
  
  // Components
  renderForumHeader: () => React.ReactNode;
  renderMobileMenu: () => React.ReactNode;
  renderCategorySidebar: () => React.ReactNode;
  renderPostCard: (post: any) => React.ReactNode;
  renderPostDetails: (post: any) => React.ReactNode;
  renderPostForm: () => React.ReactNode;
  renderRecommendations: () => React.ReactNode;
  
  // UI state
  showScrollTop: boolean;
  scrollToTop: () => void;
  
  // Statistics
  statistics: Array<{ label: string; value: number; color: string }>;
}

// --- Animation Variants ---
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.05,
      delayChildren: 0.1
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 15 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { 
      type: "spring" as const, 
      stiffness: 50, 
      damping: 20 
    }
  }
} as const;

const modalVariants = {
  hidden: { opacity: 0, scale: 0.95, y: 20 },
  visible: { 
    opacity: 1, 
    scale: 1, 
    y: 0,
    transition: { type: "spring" as const,  duration: 0.4, bounce: 0.3 }
  },
  exit: { opacity: 0, scale: 0.95, y: 20, transition: { duration: 0.2 } }
};

export default function ForumLayout({
  isLoading,
  isRedirecting,
  isCreatingPost,
  expandedPost,
  postType,
  searchQuery,
  activeCategory,
  filteredPosts,
  allPosts,
  staticActiveUsers,
  dynamicCategories,
  setIsCreatingPost,
  setActiveCategory,
  setSearchQuery,
  setExpandedPost,
  setPostType,
  handleCreatePost,
  renderForumHeader,
  renderMobileMenu,
  renderCategorySidebar,
  renderPostCard,
  renderPostDetails,
  renderPostForm,
  renderRecommendations,
  showScrollTop,
  scrollToTop,
  statistics
}: ForumLayoutProps) {

  // Внутреннее состояние для фильтров UI (можно расширить логику позже)
  const [activeSort, setActiveSort] = React.useState("Новые");

  return (
    <AnimatePresence mode="wait">
      {!isRedirecting ? (
        <div className="min-h-screen bg-[#F8FAFC] font-sans text-slate-900 selection:bg-blue-100 selection:text-blue-900">
          {/* Ambient Background - более мягкий и глубокий */}
          <div className="fixed inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-blue-100/40 via-transparent to-transparent opacity-70" />
          <div className="fixed inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_left,_var(--tw-gradient-stops))] from-indigo-50/50 via-gray-50 to-white opacity-60" />
          
          {/* Header */}
          <header className="sticky top-0 z-40 bg-white/70 backdrop-blur-xl border-b border-slate-200/60 shadow-sm supports-[backdrop-filter]:bg-white/60">
            {renderForumHeader()}
          </header>

          {/* Mobile Menu */}
          {renderMobileMenu()}

          {/* Main Content Grid */}
          <main className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-6 lg:py-8">
            <Sidebar />
            
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              
              {/* --- Левая колонка (Navigation) --- */}
              <div className="hidden lg:block lg:col-span-3 space-y-8 sticky top-24">
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4 }}
                  className="space-y-6"
                >
                  {/* Category Module */}
                  <div className="bg-white/50 rounded-2xl p-1 backdrop-blur-sm border border-slate-200/60 shadow-sm overflow-hidden">
                     {renderCategorySidebar()}
                  </div>

                  {/* Active Users Module */}
                  <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-5">
                    <h2 className="text-sm font-bold text-slate-800 uppercase tracking-wider mb-4 flex items-center gap-2">
                      <FiUsers className="text-indigo-500" />
                      Community Leaders
                    </h2>
                    <div className="space-y-4">
                      {staticActiveUsers.map((user, idx) => (
                        <div
                          key={user.id}
                          className="group flex items-center gap-3 p-2 -mx-2 rounded-xl hover:bg-slate-50 transition-all cursor-pointer"
                        >
                          <div className="relative">
                            <img
                              src={user.avatar}
                              alt={user.name}
                              className="h-10 w-10 rounded-full border-2 border-white shadow-sm group-hover:scale-105 transition-transform"
                              loading="lazy"
                            />
                            {user.online && (
                              <span className="absolute bottom-0 right-0 block h-3 w-3 rounded-full bg-emerald-500 ring-2 ring-white" />
                            )}
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-semibold text-slate-700 truncate group-hover:text-blue-600 transition-colors">
                              {user.name}
                            </p>
                            <p className="text-xs text-slate-400 truncate">{user.role}</p>
                          </div>
                          <span className="text-xs font-bold text-slate-500 bg-slate-100 px-2 py-1 rounded-md">
                            {user.points}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              </div>

              {/* --- Центральная колонка (Feed) --- */}
              <div className="lg:col-span-6 space-y-6 min-w-0">
                
                {/* Advanced Search & Create Bar (Mobile/Tablet friendly) */}
                <div className="flex flex-col sm:flex-row gap-4 mb-2">
                  <div className="flex-1 relative group">
                    <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-500 transition-colors" />
                    <input 
                      type="text"
                      placeholder="Поиск дискуссий, вопросов..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full bg-white pl-10 pr-4 py-3 rounded-xl border border-slate-200 shadow-sm focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all placeholder:text-slate-400"
                    />
                  </div>
                  <button
                    onClick={() => setIsCreatingPost(true)}
                    className="hidden sm:flex items-center justify-center gap-2 bg-slate-900 hover:bg-slate-800 text-white px-6 py-3 rounded-xl font-medium shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all duration-200"
                  >
                     <span className="text-xl leading-none">+</span>
                     <span>Создать</span>
                  </button>
                </div>

                {/* Smart Filter Tabs */}
                <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-1.5 flex flex-wrap gap-1">
                  {[
                    { label: "Новые", icon: FiClock },
                    { label: "Популярные", icon: FiTrendingUp },
                    { label: "Обсуждаемые", icon: FiActivity }
                  ].map((filter) => (
                    <button
                      key={filter.label}
                      onClick={() => setActiveSort(filter.label)}
                      className={`
                        flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all relative z-10 flex-1 justify-center sm:justify-start
                        ${activeSort === filter.label 
                          ? "text-blue-600 bg-blue-50/80 ring-1 ring-blue-100" 
                          : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"}
                      `}
                    >
                      <filter.icon className={`h-4 w-4 ${activeSort === filter.label ? "text-blue-500" : "text-slate-400"}`} />
                      {filter.label}
                      {activeSort === filter.label && (
                        <motion.div
                          layoutId="activeFilter"
                          className="absolute inset-0 bg-white rounded-lg shadow-sm -z-10"
                          transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                        />
                      )}
                    </button>
                  ))}
                  
                  {activeCategory && (
                     <motion.button
                       initial={{ scale: 0.8, opacity: 0 }}
                       animate={{ scale: 1, opacity: 1 }}
                       onClick={() => setActiveCategory(null)}
                       className="flex items-center gap-1 px-3 py-2 text-xs font-semibold text-red-500 bg-red-50 hover:bg-red-100 rounded-lg ml-auto transition-colors"
                     >
                       <FiX /> Сброс: {dynamicCategories.find(c => c.id === activeCategory)?.name || activeCategory}
                     </motion.button>
                  )}
                </div>

                {/* Content Feed */}
                <div className="min-h-[500px]">
                  {isLoading ? (
                    <div className="space-y-4">
                      {[1, 2, 3].map((i) => (
                        <div key={i} className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm relative overflow-hidden">
                          <div className="animate-pulse flex space-x-4">
                            <div className="rounded-full bg-slate-200 h-10 w-10"></div>
                            <div className="flex-1 space-y-3 py-1">
                              <div className="h-2 bg-slate-200 rounded w-1/4"></div>
                              <div className="h-4 bg-slate-200 rounded w-3/4"></div>
                              <div className="space-y-2 pt-2">
                                <div className="h-2 bg-slate-200 rounded"></div>
                                <div className="h-2 bg-slate-200 rounded w-5/6"></div>
                              </div>
                            </div>
                          </div>
                          {/* Shimmer effect */}
                          <div className="absolute inset-0 -translate-x-full animate-[shimmer_2s_infinite] bg-gradient-to-r from-transparent via-white/40 to-transparent"></div>
                        </div>
                      ))}
                    </div>
                  ) : filteredPosts.length > 0 ? (
                    <LayoutGroup>
                      <motion.div 
                        variants={containerVariants}
                        initial="hidden"
                        animate="visible"
                        className="space-y-4"
                      >
                        {filteredPosts.map((post) => (
                          <motion.div
                            key={post.id}
                            variants={itemVariants}
                            layout
                            className="bg-white rounded-2xl shadow-[0_2px_8px_-2px_rgba(0,0,0,0.05)] border border-slate-200 hover:shadow-[0_8px_20px_-6px_rgba(0,0,0,0.08)] hover:border-blue-200 transition-all duration-300 group"
                          >
                            {/* Здесь мы рендерим переданную карточку, но контейнер добавляет ей стилей */}
                            {renderPostCard(post)}
                          </motion.div>
                        ))}
                      </motion.div>
                    </LayoutGroup>
                  ) : (
                    <motion.div 
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="flex flex-col items-center justify-center py-20 text-center bg-white rounded-3xl border border-dashed border-slate-300"
                    >
                      <div className="bg-blue-50 p-4 rounded-full mb-4">
                        <FiSearch className="h-8 w-8 text-blue-500" />
                      </div>
                      <h3 className="text-xl font-bold text-slate-800 mb-2">Ничего не найдено</h3>
                      <p className="text-slate-500 max-w-md mx-auto mb-8">
                        Мы не нашли постов по вашему запросу. Попробуйте изменить фильтры или станьте первым, кто поднимет эту тему.
                      </p>
                      <button
                        onClick={() => { setSearchQuery(""); setActiveCategory(null); }}
                        className="px-6 py-2.5 bg-white border border-slate-300 text-slate-700 font-medium rounded-xl hover:bg-slate-50 hover:border-slate-400 transition-all"
                      >
                        Сбросить фильтры
                      </button>
                    </motion.div>
                  )}
                </div>
              </div>

              {/* --- Правая колонка (Stats & Info) --- */}
              <div className="hidden lg:block lg:col-span-3 space-y-6 sticky top-24">
                
                {/* CTA Card */}
                <motion.div 
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 }}
                  className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-700 p-6 text-white shadow-lg shadow-blue-500/20"
                >
                  <div className="relative z-10">
                    <h2 className="text-xl font-bold mb-2">Есть вопрос?</h2>
                    <p className="text-blue-100 text-sm mb-6 leading-relaxed">
                      Сообщество экспертов готово помочь. Делитесь опытом или спрашивайте совета.
                    </p>
                    <button
                      onClick={() => setIsCreatingPost(true)}
                      className="w-full bg-white text-blue-700 px-4 py-3 rounded-xl font-bold text-sm hover:bg-blue-50 transition-colors shadow-sm"
                    >
                      Начать обсуждение
                    </button>
                  </div>
                  {/* Decor elements */}
                  <div className="absolute top-0 right-0 -mr-8 -mt-8 w-32 h-32 bg-white/10 rounded-full blur-2xl" />
                  <div className="absolute bottom-0 left-0 -ml-8 -mb-8 w-32 h-32 bg-indigo-500/30 rounded-full blur-2xl" />
                </motion.div>

                {/* Forum Statistics */}
                <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
                  <h2 className="text-sm font-bold text-slate-800 uppercase tracking-wider mb-5 flex items-center gap-2">
                    <FiActivity className="text-emerald-500" />
                    Статистика
                  </h2>
                  <div className="grid grid-cols-1 gap-4">
                    {statistics.map((stat) => (
                      <div key={stat.label} className="flex items-center justify-between p-3 rounded-xl bg-slate-50 hover:bg-slate-100 transition-colors">
                        <span className="text-sm font-medium text-slate-600">{stat.label}</span>
                        <span className={`text-lg font-bold ${stat.color}`}>
                          {stat.value.toLocaleString()}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Recommendations Slot */}
                <div className="bg-transparent">
                  {renderRecommendations()}
                </div>
              </div>
            </div>
          </main>

          {/* --- Modals --- */}
          
          {/* Create Post Modal */}
          <AnimatePresence>
            {isCreatingPost && (
              <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm"
                  onClick={() => setIsCreatingPost(false)}
                />
                <motion.div
                  variants={modalVariants}
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                  className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
                >
                  <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 bg-white sticky top-0 z-10">
                    <h2 className="text-xl font-bold text-slate-900">Создание публикации</h2>
                    <button
                      onClick={() => setIsCreatingPost(false)}
                      className="p-2 bg-slate-100 rounded-full text-slate-500 hover:text-slate-800 hover:bg-slate-200 transition-colors"
                    >
                      <FiX className="w-5 h-5" />
                    </button>
                  </div>
                  
                  <div className="p-6 overflow-y-auto custom-scrollbar">
                     {renderPostForm()}
                  </div>

                  {postType && (
                    <div className="p-4 border-t border-slate-100 bg-slate-50/50 flex justify-end gap-3">
                      <button
                        onClick={() => { setIsCreatingPost(false); setPostType(null); }}
                        className="px-5 py-2.5 text-slate-600 font-medium hover:bg-slate-100 rounded-xl transition-colors"
                      >
                        Отмена
                      </button>
                      <button
                        onClick={handleCreatePost}
                        className="px-6 py-2.5 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700 shadow-md hover:shadow-lg transition-all"
                      >
                        Опубликовать
                      </button>
                    </div>
                  )}
                </motion.div>
              </div>
            )}
          </AnimatePresence>

          {/* Post Details Modal (Expanded) */}
          <AnimatePresence>
            {expandedPost && (
              <div className="fixed inset-0 z-50 flex items-center justify-center p-0 sm:p-4">
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="fixed inset-0 bg-slate-900/70 backdrop-blur-md"
                  onClick={() => setExpandedPost(null)}
                />
                <motion.div
                  variants={modalVariants}
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                  className="relative w-full max-w-4xl bg-[#FCFCFD] sm:rounded-3xl shadow-2xl overflow-hidden h-full sm:h-auto sm:max-h-[92vh] flex flex-col"
                >
                  <div className="flex items-center justify-between px-6 py-4 bg-white border-b border-slate-100 sticky top-0 z-20">
                    <h2 className="text-lg font-bold text-slate-700 truncate pr-4">
                      {expandedPost.title || "Просмотр публикации"}
                    </h2>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => setExpandedPost(null)}
                        className="p-2 bg-slate-100 rounded-full text-slate-500 hover:text-red-500 hover:bg-red-50 transition-colors"
                      >
                        <FiX className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                  
                  <div className="flex-1 overflow-y-auto p-0 sm:p-2">
                    {renderPostDetails(expandedPost)}
                  </div>
                </motion.div>
              </div>
            )}
          </AnimatePresence>

          {/* Mobile FAB (Floating Action Button) */}
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => setIsCreatingPost(true)}
            className="fixed bottom-6 right-6 md:hidden z-40 w-14 h-14 bg-blue-600 text-white rounded-full shadow-xl shadow-blue-600/30 flex items-center justify-center"
            aria-label="Создать пост"
          >
            <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 4v16m8-8H4" />
            </svg>
          </motion.button>

          {/* Scroll To Top */}
          <AnimatePresence>
            {showScrollTop && (
              <motion.button
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                onClick={scrollToTop}
                className="fixed bottom-6 left-6 z-40 w-12 h-12 bg-white/80 backdrop-blur text-slate-800 border border-slate-200 rounded-full shadow-lg flex items-center justify-center hover:bg-white hover:border-blue-300 transition-all group"
                aria-label="Наверх"
              >
                <FiChevronUp className="h-5 w-5 group-hover:-translate-y-0.5 transition-transform" />
              </motion.button>
            )}
          </AnimatePresence>

          {/* AI Assistant */}
          <AIAssistant />
        </div>
      ) : (
        // Redirect Screen
        <div className="fixed inset-0 bg-slate-900 flex flex-col items-center justify-center z-50">
          <motion.div 
             animate={{ rotate: 360 }}
             transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
             className="w-12 h-12 border-[3px] border-t-blue-500 border-slate-700 rounded-full mb-6" 
          />
          <h2 className="text-xl font-semibold text-white mb-2">Перенаправление...</h2>
          <p className="text-slate-400 text-sm">Пожалуйста, войдите в систему</p>
        </div>
      )}
    </AnimatePresence>
  );
}