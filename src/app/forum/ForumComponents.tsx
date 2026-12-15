// src/app/forum/ForumComponents.tsx
import { motion, AnimatePresence, Variants } from "framer-motion";
import React from "react";
import {
  FiSearch, FiBell, FiUser, FiHome, FiPlus, FiArrowUp,
  FiArrowDown, FiShare2, FiMoreHorizontal, FiMessageSquare,
  FiX, FiSend
} from "react-icons/fi";
import { FaRegCommentAlt, FaRegBookmark, FaBookmark } from "react-icons/fa";
import { IoMdNotificationsOutline } from "react-icons/io";
import { RiQuestionLine, RiArticleLine, RiDiscussLine, RiNewspaperLine, RiBookLine } from "react-icons/ri";

export default function ForumComponents(logic: any) {
  
  const postVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.4,
        ease: 'easeOut' as const,
      },
    },
    hover: {
      scale: 1.02,
      boxShadow: '0 12px 24px -6px rgba(0, 0, 0, 0.08)',
      transition: {
        duration: 0.3,
        ease: 'easeOut' as const,
      },
    },
  };

  const voteVariants: Variants = {
    upvoted: {
      color: '#f97316',
      y: -2,
    },
    downvoted: {
      color: '#3b82f6',
      y: 2,
    },
    neutral: {
      color: '#6b7280',
      y: 0,
    },
    hover: {
      scale: 1.2,
    },
  };

  const renderForumHeader = () => {
    return (
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex items-center">
              <div className="flex-shrink-0 flex items-center">
                <motion.div
                  whileHover={{ rotate: 10 }}
                  className="bg-blue-600 text-white p-2 rounded-lg"
                >
                  <FiMessageSquare className="h-6 w-6" />
                </motion.div>
                <motion.h1
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="ml-3 text-2xl font-bold text-gray-900 hidden md:block"
                >
                  Quelle
                </motion.h1>
              </div>
              <nav className="hidden md:ml-8 md:flex md:space-x-4">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => logic.setActiveCategory(null)}
                  className={`flex items-center px-3 py-2 text-sm font-medium rounded-lg transition-colors ${!logic.activeCategory ? 'bg-blue-50 text-blue-700' : 'text-gray-600 hover:bg-gray-100'}`}
                >
                  <FiHome className="mr-2" /> Главная
                </motion.button>
                {logic.dynamicCategories.map((category: any) => (
                  <motion.button
                    key={category.id}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => logic.setActiveCategory(category.name)}
                    className={`flex items-center px-3 py-2 text-sm font-medium rounded-lg transition-colors ${logic.activeCategory === category.name ? 'bg-blue-50 text-blue-700' : 'text-gray-600 hover:bg-gray-100'}`}
                  >
                    {category.icon} <span className="ml-2">{category.name}</span>
                  </motion.button>
                ))}
              </nav>
            </div>
            <div className="flex-1 max-w-md mx-4 hidden md:block">
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="relative"
              >
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <FiSearch className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  type="text"
                  placeholder="Поиск вопросов, блогов, пользователей..."
                  className="block w-full pl-10 pr-3 py-2.5 border border-gray-200 rounded-lg bg-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                  value={logic.searchQuery}
                  onChange={(e) => logic.setSearchQuery(e.target.value)}
                />
              </motion.div>
            </div>
            <div className="flex items-center space-x-2">
              <motion.button
                whileHover={{ scale: 1.1 }}
                className="p-2 rounded-full text-gray-600 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 md:hidden"
              >
                <span className="sr-only">Поиск</span>
                <FiSearch className="h-6 w-6" />
              </motion.button>
              <div className="relative">
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  onClick={() => logic.setNotificationsOpen(!logic.notificationsOpen)}
                  className="p-2 rounded-full text-gray-600 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <span className="sr-only">Уведомления</span>
                  <IoMdNotificationsOutline className="h-6 w-6" />
                  <motion.span
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ repeat: Infinity, repeatDelay: 3 }}
                    className="absolute top-0 right-0 block h-2 w-2 rounded-full bg-red-500 ring-2 ring-white"
                  ></motion.span>
                </motion.button>
                <AnimatePresence>
                  {logic.notificationsOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -20 }}
                      className="origin-top-right absolute right-0 mt-2 w-80 rounded-xl shadow-lg py-2 bg-white ring-1 ring-black ring-opacity-5 focus:outline-none z-50"
                    >
                      <div className="px-4 py-2 border-b border-gray-200">
                        <h3 className="text-lg font-semibold text-gray-900">Уведомления</h3>
                      </div>
                      <div className="py-1">
                        <motion.a
                          whileHover={{ x: 5 }}
                          href="#" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                        >
                          Новый ответ на ваш вопрос
                        </motion.a>
                        <motion.a
                          whileHover={{ x: 5 }}
                          href="#" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                        >
                          3 новых комментария в обсуждении
                        </motion.a>
                        <motion.a
                          whileHover={{ x: 5 }}
                          href="#" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                        >
                          Ваш пост получил 5 голосов
                        </motion.a>
                      </div>
                      <div className="px-4 py-2 border-t border-gray-200">
                        <a href="#" className="text-sm text-blue-600 hover:text-blue-800">Показать все</a>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
              <div className="relative">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  onClick={() => logic.setUserMenuOpen(!logic.userMenuOpen)}
                  className="flex text-sm rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <span className="sr-only">Открыть меню пользователя</span>
                  <motion.img
                    whileHover={{ rotate: 5 }}
                    className="h-9 w-9 rounded-full border border-gray-200"
                    src={logic.avatarForHeader || logic.userData?.avatar || "/img/user.jpg"}
                    alt={logic.userName || logic.userData?.name || "User"}
                  />
                </motion.button>
                <AnimatePresence>
                  {logic.userMenuOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -20 }}
                      className="origin-top-right absolute right-0 mt-2 w-48 rounded-xl shadow-lg py-2 bg-white ring-1 ring-black ring-opacity-5 focus:outline-none z-50"
                    >
                      {logic.userData ? (
                        <>
                          <div className="px-4 py-2 border-b border-gray-200">
                            <p className="text-sm font-medium text-gray-900">{logic.userData.name}</p>
                            <p className="text-xs text-gray-500">
                              {logic.userData.type === 'user' ? 'Пользователь' : 'Организация'}
                            </p>
                          </div>
                          <motion.a
                            whileHover={{ x: 5 }}
                            href="/platform"
                            className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                          >
                            Ваш профиль
                          </motion.a>
                          <motion.a
                            whileHover={{ x: 5 }}
                            href="#"
                            className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                          >
                            Закладки
                          </motion.a>
                          <motion.a
                            whileHover={{ x: 5 }}
                            href="#"
                            className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                          >
                            Настройки
                          </motion.a>
                          <div className="border-t border-gray-200"></div>
                          <motion.button
                            whileHover={{ x: 5 }}
                            onClick={logic.handleLogout}
                            className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                          >
                            Выйти
                          </motion.button>
                        </>
                      ) : (
                        <>
                          <motion.a
                            whileHover={{ x: 5 }}
                            href="/auth"
                            className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                          >
                            Войти
                          </motion.a>
                          <motion.a
                            whileHover={{ x: 5 }}
                            href="/auth"
                            className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                          >
                            Зарегистрироваться
                          </motion.a>
                        </>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => logic.setIsCreatingPost(true)}
                className="ml-3 hidden md:inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-lg shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
              >
                <FiPlus className="mr-1.5" /> Создать ветку
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => logic.setMobileMenuOpen(!logic.mobileMenuOpen)}
                className="md:hidden ml-3 inline-flex items-center justify-center p-2 rounded-lg text-gray-600 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <span className="sr-only">Открыть меню</span>
                <svg className="block h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </motion.button>
            </div>
          </div>
        </div>
      </header>
    );
  };

  const renderMobileMenu = () => {
    return (
      <AnimatePresence>
        {logic.mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden overflow-hidden bg-white shadow-sm"
          >
            <div className="pt-2 pb-3 space-y-1">
              <div className="px-4">
                <input
                  type="text"
                  placeholder="Поиск..."
                  className="block w-full pl-10 pr-3 py-2.5 border border-gray-200 rounded-lg bg-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                  value={logic.searchQuery}
                  onChange={(e) => logic.setSearchQuery(e.target.value)}
                />
              </div>
              <motion.button
                whileHover={{ x: 5 }}
                onClick={() => { logic.setActiveCategory(null); logic.setMobileMenuOpen(false); }}
                className={`block w-full text-left px-4 py-2 text-base font-medium rounded-lg ${!logic.activeCategory ? 'bg-blue-50 text-blue-700' : 'text-gray-600 hover:bg-gray-100'}`}
              >
                Главная
              </motion.button>
              {logic.dynamicCategories.map((category: any) => (
                <motion.button
                  key={category.id}
                  whileHover={{ x: 5 }}
                  onClick={() => { logic.setActiveCategory(category.name); logic.setMobileMenuOpen(false); }}
                  className={`block w-full text-left px-4 py-2 text-base font-medium rounded-lg ${logic.activeCategory === category.name ? 'bg-blue-50 text-blue-700' : 'text-gray-600 hover:bg-gray-100'}`}
                >
                  <span className="inline-flex items-center">
                    {category.icon} <span className="ml-2">{category.name}</span>
                  </span>
                  <span className="ml-auto text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded-full">
                    {category.threads}
                  </span>
                </motion.button>
              ))}
              <motion.button
                whileHover={{ x: 5 }}
                onClick={() => logic.setIsCreatingPost(true)}
                className="block w-full text-left px-4 py-2 text-base font-medium text-blue-600 hover:bg-blue-50"
              >
                Создать ветку
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    );
  };

  const renderCategorySidebar = () => {
    return (
      <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100 hidden lg:block">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Категории</h2>
        <div className="space-y-2">
          {logic.dynamicCategories.map((category: any) => (
            <motion.button
              key={category.id}
              whileHover={{ x: 5 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => logic.setActiveCategory(category.name)}
              className={`w-full flex items-center px-3 py-2 text-sm font-medium rounded-lg
                transition-colors ${logic.activeCategory === category.name ? 'bg-blue-50 text-blue-700' : 'text-gray-600 hover:bg-gray-100'}`}
            >
              <span className="inline-flex items-center">
                {category.icon}
                <span className="ml-2">{category.name}</span>
              </span>
              <span className="ml-auto text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded-full">
                {category.threads}
              </span>
            </motion.button>
          ))}
        </div>
      </div>
    );
  };

  const renderTrendingTags = () => {
    return (
      <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Популярные теги</h2>
        <div className="flex flex-wrap gap-2">
          {logic.staticTrendingTags.map((tag: any) => (
            <motion.span
              key={tag.id}
              whileHover={{ scale: 1.05 }}
              className="inline-flex items-center px-3 py-1.5 rounded-full text-xs font-medium bg-gray-100 text-gray-700 hover:bg-gray-200 cursor-pointer"
            >
              #{tag.name}
              <span className="ml-1 text-gray-500">{tag.posts}</span>
            </motion.span>
          ))}
        </div>
      </div>
    );
  };

  const renderActiveUsers = () => {
    return (
      <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Активные пользователи</h2>
        <div className="space-y-3">
          {logic.staticActiveUsers.map((user: any) => (
            <motion.div
              key={user.id}
              whileHover={{ x: 5 }}
              className="flex items-center"
            >
              <div className="relative">
                <img
                  src={user.avatar}
                  alt={user.name}
                  className="h-10 w-10 rounded-full border border-gray-200"
                />
                {user.online && (
                  <span className="absolute bottom-0 right-0 block h-3 w-3 rounded-full bg-green-500 ring-2 ring-white"></span>
                )}
              </div>
              <div className="ml-3">
                <p className="text-sm font-medium text-gray-900">{user.name}</p>
                <p className="text-xs text-gray-500">{user.role}</p>
              </div>
              <div className="ml-auto text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded-full">
                {user.points}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    );
  };

  const renderPostCard = (post: any) => {
    return (
      <motion.div
        variants={postVariants}
        whileHover="hover"
        className="bg-white rounded-xl shadow-sm p-6 border border-gray-100 cursor-pointer"
        onClick={() => logic.setExpandedPost(post)}
      >
        <div className="flex items-center space-x-3 mb-4">
          <img
            src={logic.getAvatarUrl(post.author.avatar)}
            alt={post.author.name}
            className="w-10 h-10 rounded-full border border-gray-200"
          />
          <div>
            <p className="text-sm font-medium text-gray-900">{post.author.name}</p>
            <p className="text-xs text-gray-500">{post.author.role}</p>
          </div>
        </div>
        {post.image && post.type === 'blog' && (
          <div className="relative h-64 w-full overflow-hidden rounded-lg mb-4">
            <motion.img
              src={post.image}
              alt={post.title}
              className="w-full h-full object-cover"
              initial={{ opacity: 0.7 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-gray-900/40 to-transparent"></div>
          </div>
        )}
        <div className="flex items-center space-x-2 mb-3">
          <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${logic.categories.find((c: any) => c.name === post.category)?.color} text-white`}>
            {post.category}
          </span>
          <span className="text-xs text-gray-500">{post.timestamp}</span>
          {post.readTime && post.type === 'blog' && (
            <span className="text-xs text-gray-500">{post.readTime}</span>
          )}
        </div>
        <h3 className="text-lg font-semibold text-gray-900 mb-2">{post.title}</h3>
        <p className="text-gray-600 text-sm line-clamp-3">{post.content}</p>
        {post.source && post.type === 'news' && (
          <p className="text-xs text-gray-500 mt-2">
            Источник: <a href={post.source} className="text-blue-600 hover:underline">{post.source}</a>
          </p>
        )}
        {post.link && post.type === 'resource' && (
          <p className="text-xs text-gray-500 mt-2">
            <a href={post.link} className="text-blue-600 hover:underline">Перейти к ресурсу</a>
          </p>
        )}
        <div className="flex flex-wrap gap-2 mt-3">
          {Array.from(new Set(post.tags)).map((tag: any, index: number) => (
            <span
              key={`${tag}-${index}`}
              className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-700"
            >
              #{tag}
            </span>
          ))}
        </div>
        <div className="flex items-center justify-between mt-4">
          <div className="flex items-center space-x-4">
            {post.type === 'question' && (
              <div className="flex items-center space-x-2">
                <motion.button
                  onClick={(e) => { e.stopPropagation(); logic.handleUpvote(post.id); }}
                  animate={post.isUpvoted ? "upvoted" : "neutral"}
                  whileHover="hover"
                  variants={voteVariants}
                >
                  <FiArrowUp className="h-5 w-5" />
                </motion.button>
                <span className="text-sm font-medium text-gray-900">{post.votes}</span>
                <motion.button
                  onClick={(e) => { e.stopPropagation(); logic.handleDownvote(post.id); }}
                  animate={post.isDownvoted ? "downvoted" : "neutral"}
                  whileHover="hover"
                  variants={voteVariants}
                >
                  <FiArrowDown className="h-5 w-5" />
                </motion.button>
              </div>
            )}
            <div className="flex items-center space-x-2 text-gray-600">
              <FaRegCommentAlt className="h-4 w-4" />
              <span className="text-sm">{post.commentsCount}</span>
            </div>
            <motion.button
              onClick={(e) => { e.stopPropagation(); logic.toggleBookmark(post.id); }}
              whileHover={{ scale: 1.1 }}
              className="text-gray-600 hover:text-gray-800"
            >
              {post.isBookmarked ? (
                <FaBookmark className="h-5 w-5 text-yellow-500" />
              ) : (
                <FaRegBookmark className="h-5 w-5" />
              )}
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.1 }}
              className="text-gray-600 hover:text-gray-800"
              onClick={(e) => e.stopPropagation()}
            >
              <FiShare2 className="h-5 w-5" />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.1 }}
              className="text-gray-600 hover:text-gray-800"
              onClick={(e) => e.stopPropagation()}
            >
              <FiMoreHorizontal className="h-5 w-5" />
            </motion.button>
          </div>
        </div>
      </motion.div>
    );
  };

  const renderPostDetails = (post: any) => {
    return (
      <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
        <div className="flex items-center space-x-3 mb-4">
          <img
            src={logic.getAvatarUrl(post.author.avatar)}
            alt={post.author.name}
            className="h-12 w-12 rounded-full border border-gray-200"
          />
          <div>
            <p className="text-sm font-medium text-gray-900">{post.author.name}</p>
            <p className="text-xs text-gray-500">{post.author.role}</p>
            <p className="text-xs text-gray-500">{new Date(post.timestamp).toLocaleString()}</p>
          </div>
        </div>
        <h3 className="text-xl font-semibold text-gray-900 mb-3">{post.title}</h3>
        <p className="text-gray-600 mb-4">{post.content}</p>
        {post.image && (
          <img src={post.image} alt="Post image" className="w-full h-64 object-cover rounded-lg mb-4" />
        )}
        <div className="flex items-center space-x-4 mb-4">
          <button
            onClick={() => logic.handleUpvote(post.id)}
            className={`flex items-center space-x-1 ${post.isUpvoted ? 'text-blue-600' : 'text-gray-500'}`}
          >
            <FiArrowUp className="h-5 w-5" />
            <span>{post.votes}</span>
          </button>
          <button
            onClick={() => logic.handleDownvote(post.id)}
            className={`flex items-center space-x-1 ${post.isDownvoted ? 'text-red-600' : 'text-gray-500'}`}
          >
            <FiArrowDown className="h-5 w-5" />
          </button>
          <span className="flex items-center space-x-1 text-gray-500">
            <FaRegCommentAlt className="h-4 w-4" />
            <span>{post.commentsCount}</span>
          </span>
        </div>
        
        <div className="mt-8 border-t border-gray-200 pt-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Комментарии ({post.commentsCount})</h3>
          
          {logic.isLoadingComments ? (
            <div className="space-y-4 mb-6">
              {[...Array(3)].map((_, i) => (
                <div key={i} className="flex space-x-3 animate-pulse">
                  <div className="w-8 h-8 bg-gray-200 rounded-full"></div>
                  <div className="flex-1 bg-gray-100 rounded-lg p-3">
                    <div className="h-4 bg-gray-200 rounded w-1/4 mb-2"></div>
                    <div className="h-3 bg-gray-200 rounded w-3/4"></div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="space-y-4 mb-6">
              {logic.comments.map((comment: any, index: number) => {
                if (!comment._id) {
                  console.warn('Comment missing _id in renderPostDetails:', comment);
                }
                return (
                  <motion.div
                    key={comment._id || `comment-${index}`}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex space-x-3"
                  >
                    <div className="flex-1 bg-gray-50 rounded-lg p-3">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium text-gray-900">
                          {comment.author?.name || "Аноним"}
                        </span>
                        <span className="text-xs text-gray-500">
                          {comment.createdAt ? new Date(comment.createdAt).toLocaleString('ru') : 'Неизвестно'}
                        </span>
                      </div>
                      <p className="text-sm text-gray-700 mt-1">{comment.content}</p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          )}

          <div className="border-t border-gray-200 pt-4">
            <textarea
              value={logic.newComment}
              onChange={(e) => logic.setNewComment(e.target.value)}
              placeholder="Напишите ваш комментарий..."
              rows={3}
              className="w-full border border-gray-200 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none text-gray-900 placeholder-gray-500"
            />
            <div className="flex justify-end mt-2">
              <button
                onClick={() => logic.addComment(post.id, post.type)}
                disabled={!logic.newComment.trim() || logic.isAddingComment}
                className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition"
              >
                {logic.isAddingComment ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                    Отправка...
                  </>
                ) : (
                  <>
                    <FiSend className="mr-2" />
                    Отправить
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const renderStatistics = () => {
    return (
      <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Статистика форума</h2>
        <div className="space-y-3">
          <div className="flex justify-between items-center">
            <span className="text-gray-600">Всего постов</span>
            <span className="font-semibold">{logic.allPosts.length}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-gray-600">Активных пользователей</span>
            <span className="font-semibold">{logic.staticActiveUsers.length}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-gray-600">Новых сегодня</span>
            <span className="font-semibold">
              {logic.allPosts.filter((post: any) => new Date(post.timestamp).toDateString() === new Date().toDateString()).length}
            </span>
          </div>
        </div>
      </div>
    );
  };

  const renderRecommendations = () => {
    return (
      <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Рекомендуемые обсуждения</h2>
        <div className="space-y-4">
          {logic.filteredPosts.slice(0, 3).map((post: any, index: number) => {
            if (!post.id) {
              console.warn('Recommended post missing id:', post);
            }
            return (
              <motion.div
                key={post.id || `recommended-post-${index}`}
                whileHover={{ x: 5 }}
                className="cursor-pointer"
                onClick={() => logic.setExpandedPost(post)}
              >
                <h4 className="text-sm font-medium text-gray-900 line-clamp-2">{post.title}</h4>
                <div className="flex items-center mt-2 text-xs text-gray-500">
                  <span>{post.commentsCount} комментариев</span>
                  <span className="mx-2">•</span>
                  <span>{post.votes} голосов</span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    );
  };

  const renderPostForm = () => {
    if (!logic.postType) {
      return (
        <div className="space-y-6">
          <h3 className="text-2xl font-semibold text-gray-900 text-center">Выберите тип ветки</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => logic.setPostType('question')}
              className="border border-gray-200 rounded-xl p-5 flex flex-col items-center bg-white hover:bg-blue-50 transition-colors shadow-sm"
            >
              <RiQuestionLine className="text-blue-600 text-4xl mb-3" />
              <h4 className="text-lg font-semibold text-blue-700">Вопрос</h4>
              <p className="text-sm text-gray-600 text-center mt-2">Задайте вопрос сообществу и получите ответы</p>
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => logic.setPostType('blog')}
              className="border border-gray-200 rounded-xl p-5 flex flex-col items-center bg-white hover:bg-purple-50 transition-colors shadow-sm"
            >
              <RiArticleLine className="text-purple-600 text-4xl mb-3" />
              <h4 className="text-lg font-semibold text-purple-700">Блог</h4>
              <p className="text-sm text-gray-600 text-center mt-2">Поделитесь своими мыслями и опытом</p>
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => logic.setPostType('discussion')}
              className="border border-gray-200 rounded-xl p-5 flex flex-col items-center bg-white hover:bg-green-50 transition-colors shadow-sm"
            >
              <RiDiscussLine className="text-green-600 text-4xl mb-3" />
              <h4 className="text-lg font-semibold text-green-700">Обсуждение</h4>
              <p className="text-sm text-gray-600 text-center mt-2">Начните дискуссию на интересующую тему</p>
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => logic.setPostType('news')}
              className="border border-gray-200 rounded-xl p-5 flex flex-col items-center bg-white hover:bg-red-50 transition-colors shadow-sm"
            >
              <RiNewspaperLine className="text-red-600 text-4xl mb-3" />
              <h4 className="text-lg font-semibold text-red-700">Новость</h4>
              <p className="text-sm text-gray-600 text-center mt-2">Поделитесь актуальными новостями</p>
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => logic.setPostType('resource')}
              className="border border-gray-200 rounded-xl p-5 flex flex-col items-center bg-white hover:bg-yellow-50 transition-colors shadow-sm"
            >
              <RiBookLine className="text-yellow-600 text-4xl mb-3" />
              <h4 className="text-lg font-semibold text-yellow-700">Ресурс</h4>
              <p className="text-sm text-gray-600 text-center mt-2">Предоставьте полезный материал</p>
            </motion.button>
          </div>
        </div>
      );
    }

    switch (logic.postType) {
      case 'question':
        return (
          <div className="space-y-5">
            <div className="flex items-center justify-between">
              <h3 className="text-2xl font-semibold text-gray-900">Создать вопрос</h3>
              <button
                onClick={() => logic.setPostType(null)}
                className="text-gray-600 hover:text-gray-800"
              >
                <FiX className="h-6 w-6" />
              </button>
            </div>
            <div>
              <label htmlFor="question-title" className="block text-sm font-medium text-gray-700 mb-1.5">Заголовок вопроса</label>
              <input
                type="text"
                id="question-title"
                className="w-full border border-gray-200 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500 transition text-gray-900 placeholder-gray-500"
                placeholder="Как лучше подготовиться к экзаменам?"
                value={logic.questionForm.title}
                onChange={(e) => logic.setQuestionForm({ ...logic.questionForm, title: e.target.value })}
              />
            </div>
            <div>
              <label htmlFor="question-content" className="block text-sm font-medium text-gray-700 mb-1.5">Подробное описание</label>
              <textarea
                id="question-content"
                rows={6}
                className="w-full border border-gray-200 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500 transition text-gray-900 placeholder-gray-500"
                placeholder="Опишите ваш вопрос подробно, чтобы получить более точные ответы..."
                value={logic.questionForm.content}
                onChange={(e) => logic.setQuestionForm({ ...logic.questionForm, content: e.target.value })}
              />
            </div>
            <div>
              <label htmlFor="question-tags" className="block text-sm font-medium text-gray-700 mb-1.5">Теги</label>
              <div className="flex items-center">
                <input
                  type="text"
                  id="question-tags"
                  className="flex-1 border border-gray-200 rounded-l-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500 transition text-gray-900 placeholder-gray-500"
                  placeholder="Добавьте теги (ENT, подготовка)"
                  value={logic.questionForm.tagInput}
                  onChange={(e) => logic.setQuestionForm({ ...logic.questionForm, tagInput: e.target.value })}
                  onKeyDown={(e) => e.key === 'Enter' && logic.handleAddTag('question')}
                />
                <button
                  type="button"
                  onClick={() => logic.handleAddTag('question')}
                  className="bg-blue-600 text-white px-4 py-2.5 rounded-r-lg hover:bg-blue-700 transition"
                >
                  Добавить
                </button>
              </div>
              <div className="flex flex-wrap gap-2 mt-3">
                {logic.questionForm.tags.map((tag: string, index: number) => (
                  <motion.span
                    key={`${tag}-${index}`}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="inline-flex items-center bg-blue-100 text-blue-700 text-sm px-3 py-1.5 rounded-full"
                  >
                    #{tag}
                    <button
                      onClick={() => logic.handleRemoveTag('question', tag)}
                      className="ml-1.5 text-blue-600 hover:text-blue-800"
                    >
                      <FiX className="h-4 w-4" />
                    </button>
                  </motion.span>
                ))}
              </div>
            </div>
          </div>
        );

      case 'blog':
        return (
          <div className="space-y-5">
            <div className="flex items-center justify-between">
              <h3 className="text-2xl font-semibold text-gray-900">Создать блог</h3>
              <button
                onClick={() => logic.setPostType(null)}
                className="text-gray-600 hover:text-gray-800"
              >
                <FiX className="h-6 w-6" />
              </button>
            </div>
            <div>
              <label htmlFor="blog-title" className="block text-sm font-medium text-gray-700 mb-1.5">Заголовок блога</label>
              <input
                type="text"
                id="blog-title"
                className="w-full border border-gray-200 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-purple-500 transition text-gray-900 placeholder-gray-500"
                placeholder="Мой опыт поступления в университет"
                value={logic.blogForm.title}
                onChange={(e) => logic.setBlogForm({ ...logic.blogForm, title: e.target.value })}
              />
            </div>
            <div>
              <label htmlFor="blog-image" className="block text-sm font-medium text-gray-700 mb-1.5">
                Изображение (обязательно)
              </label>
              <input
                type="file"
                id="blog-image"
                accept="image/*"
                onChange={logic.handleImageSelect}
                className="w-full border border-gray-200 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-purple-500 transition text-gray-900"
              />
              {logic.imagePreview && (
                <div className="mt-2">
                  <img 
                    src={logic.imagePreview} 
                    alt="Preview" 
                    className="w-full h-48 object-cover rounded-lg" 
                  />
                  <button
                    type="button"
                    onClick={() => {
                      logic.setSelectedImage(null);
                      logic.setImagePreview('');
                    }}
                    className="mt-2 text-sm text-red-600 hover:text-red-800"
                  >
                    Удалить изображение
                  </button>
                </div>
              )}
            </div>
            <div>
              <label htmlFor="blog-content" className="block text-sm font-medium text-gray-700 mb-1.5">Содержание</label>
              <textarea
                id="blog-content"
                rows={8}
                className="w-full border border-gray-200 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-purple-500 transition text-gray-900 placeholder-gray-500"
                placeholder="Напишите содержание вашего блога..."
                value={logic.blogForm.content}
                onChange={(e) => logic.setBlogForm({ ...logic.blogForm, content: e.target.value })}
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="blog-read-time" className="block text-sm font-medium text-gray-700 mb-1.5">Время чтения</label>
                <input
                  type="text"
                  id="blog-read-time"
                  className="w-full border border-gray-200 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-purple-500 transition text-gray-900 placeholder-gray-500"
                  placeholder="5 мин чтения"
                  value={logic.blogForm.readTime}
                  onChange={(e) => logic.setBlogForm({ ...logic.blogForm, readTime: e.target.value })}
                />
              </div>
              <div>
                <label htmlFor="blog-tags" className="block text-sm font-medium text-gray-700 mb-1.5">Теги</label>
                <div className="flex items-center">
                  <input
                    type="text"
                    id="blog-tags"
                    className="flex-1 border border-gray-200 rounded-l-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-purple-500 transition text-gray-900 placeholder-gray-500"
                    placeholder="Добавьте теги (образование, опыт)"
                    value={logic.blogForm.tagInput}
                    onChange={(e) => logic.setBlogForm({ ...logic.blogForm, tagInput: e.target.value })}
                    onKeyDown={(e) => e.key === 'Enter' && logic.handleAddTag('blog')}
                  />
                  <button
                    type="button"
                    onClick={() => logic.handleAddTag('blog')}
                    className="bg-purple-600 text-white px-4 py-2.5 rounded-r-lg hover:bg-purple-700 transition"
                  >
                    Добавить
                  </button>
                </div>
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              {logic.blogForm.tags.map((tag: string, index: number) => (
                <motion.span
                  key={`${tag}-${index}`}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="inline-flex items-center bg-purple-100 text-purple-700 text-sm px-3 py-1.5 rounded-full"
                >
                  #{tag}
                  <button
                    onClick={() => logic.handleRemoveTag('blog', tag)}
                    className="ml-1.5 text-purple-600 hover:text-purple-800"
                  >
                    <FiX className="h-4 w-4" />
                  </button>
                </motion.span>
              ))}
            </div>
          </div>
        );

      case 'discussion':
        return (
          <div className="space-y-5">
            <div className="flex items-center justify-between">
              <h3 className="text-2xl font-semibold text-gray-900">Создать обсуждение</h3>
              <button
                onClick={() => logic.setPostType(null)}
                className="text-gray-600 hover:text-gray-800"
              >
                <FiX className="h-6 w-6" />
              </button>
            </div>
            <div>
              <label htmlFor="discussion-title" className="block text-sm font-medium text-gray-700 mb-1.5">Тема обсуждения</label>
              <input
                type="text"
                id="discussion-title"
                className="w-full border border-gray-200 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-green-500 transition text-gray-900 placeholder-gray-500"
                placeholder="Какие навыки нужны современному специалисту?"
                value={logic.discussionForm.title}
                onChange={(e) => logic.setDiscussionForm({ ...logic.discussionForm, title: e.target.value })}
              />
            </div>
            <div>
              <label htmlFor="discussion-content" className="block text-sm font-medium text-gray-700 mb-1.5">Описание темы</label>
              <textarea
                id="discussion-content"
                rows={6}
                className="w-full border border-gray-200 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-green-500 transition text-gray-900 placeholder-gray-500"
                placeholder="Опишите тему для обсуждения более подробно..."
                value={logic.discussionForm.content}
                onChange={(e) => logic.setDiscussionForm({ ...logic.discussionForm, content: e.target.value })}
              />
            </div>
            <div>
              <label htmlFor="discussion-tags" className="block text-sm font-medium text-gray-700 mb-1.5">Теги</label>
              <div className="flex items-center">
                <input
                  type="text"
                  id="discussion-tags"
                  className="flex-1 border border-gray-200 rounded-l-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-green-500 transition text-gray-900 placeholder-gray-500"
                  placeholder="Добавьте теги (карьера, навыки)"
                  value={logic.discussionForm.tagInput}
                  onChange={(e) => logic.setDiscussionForm({ ...logic.discussionForm, tagInput: e.target.value })}
                  onKeyDown={(e) => e.key === 'Enter' && logic.handleAddTag('discussion')}
                />
                <button
                  type="button"
                  onClick={() => logic.handleAddTag('discussion')}
                  className="bg-green-600 text-white px-4 py-2.5 rounded-r-lg hover:bg-green-700 transition"
                >
                  Добавить
                </button>
              </div>
              <div className="flex flex-wrap gap-2 mt-3">
                {logic.discussionForm.tags.map((tag: string, index: number) => (
                  <motion.span
                    key={`${tag}-${index}`}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="inline-flex items-center bg-green-100 text-green-700 text-sm px-3 py-1.5 rounded-full"
                  >
                    #{tag}
                    <button
                      onClick={() => logic.handleRemoveTag('discussion', tag)}
                      className="ml-1.5 text-green-600 hover:text-green-800"
                    >
                      <FiX className="h-4 w-4" />
                    </button>
                  </motion.span>
                ))}
              </div>
            </div>
          </div>
        );

      case 'news':
        return (
          <div className="space-y-5">
            <div className="flex items-center justify-between">
              <h3 className="text-2xl font-semibold text-gray-900">Создать новость</h3>
              <button
                onClick={() => logic.setPostType(null)}
                className="text-gray-600 hover:text-gray-800"
              >
                <FiX className="h-6 w-6" />
              </button>
            </div>
            <div>
              <label htmlFor="news-title" className="block text-sm font-medium text-gray-700 mb-1.5">Заголовок новости</label>
              <input
                type="text"
                id="news-title"
                className="w-full border border-gray-200 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-red-500 transition text-gray-900 placeholder-gray-500"
                placeholder="Новый курс по машинному обучению"
                value={logic.newsForm.title}
                onChange={(e) => logic.setNewsForm({ ...logic.newsForm, title: e.target.value })}
              />
            </div>
            <div>
              <label htmlFor="news-source" className="block text-sm font-medium text-gray-700 mb-1.5">Источник</label>
              <input
                type="text"
                id="news-source"
                className="w-full border border-gray-200 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-red-500 transition text-gray-900 placeholder-gray-500"
                placeholder="Название источника или ссылка"
                value={logic.newsForm.source}
                onChange={(e) => logic.setNewsForm({ ...logic.newsForm, source: e.target.value })}
              />
            </div>
            <div>
              <label htmlFor="news-content" className="block text-sm font-medium text-gray-700 mb-1.5">Содержание новости</label>
              <textarea
                id="news-content"
                rows={6}
                className="w-full border border-gray-200 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-red-500 transition text-gray-900 placeholder-gray-500"
                placeholder="Подробности новости..."
                value={logic.newsForm.content}
                onChange={(e) => logic.setNewsForm({ ...logic.newsForm, content: e.target.value })}
              />
            </div>
            <div>
              <label htmlFor="news-tags" className="block text-sm font-medium text-gray-700 mb-1.5">Теги</label>
              <div className="flex items-center">
                <input
                  type="text"
                  id="news-tags"
                  className="flex-1 border border-gray-200 rounded-l-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-red-500 transition text-gray-900 placeholder-gray-500"
                  placeholder="Добавьте теги (курсы, ML)"
                  value={logic.newsForm.tagInput}
                  onChange={(e) => logic.setNewsForm({ ...logic.newsForm, tagInput: e.target.value })}
                  onKeyDown={(e) => e.key === 'Enter' && logic.handleAddTag('news')}
                />
                <button
                  type="button"
                  onClick={() => logic.handleAddTag('news')}
                  className="bg-red-600 text-white px-4 py-2.5 rounded-r-lg hover:bg-red-700 transition"
                >
                  Добавить
                </button>
              </div>
              <div className="flex flex-wrap gap-2 mt-3">
                {logic.newsForm.tags.map((tag: string, index: number) => (
                  <motion.span
                    key={`${tag}-${index}`}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="inline-flex items-center bg-red-100 text-red-700 text-sm px-3 py-1.5 rounded-full"
                  >
                    #{tag}
                    <button
                      onClick={() => logic.handleRemoveTag('news', tag)}
                      className="ml-1.5 text-red-600 hover:text-red-800"
                    >
                      <FiX className="h-4 w-4" />
                    </button>
                  </motion.span>
                ))}
              </div>
            </div>
          </div>
        );

      case 'resource':
        return (
          <div className="space-y-5">
            <div className="flex items-center justify-between">
              <h3 className="text-2xl font-semibold text-gray-900">Создать ресурс</h3>
              <button
                onClick={() => logic.setPostType(null)}
                className="text-gray-600 hover:text-gray-800"
              >
                <FiX className="h-6 w-6" />
              </button>
            </div>
            <div>
              <label htmlFor="resource-title" className="block text-sm font-medium text-gray-700 mb-1.5">Заголовок ресурса</label>
              <input
                type="text"
                id="resource-title"
                className="w-full border border-gray-200 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-yellow-500 transition text-gray-900 placeholder-gray-500"
                placeholder="Руководство по подготовке к ENT"
                value={logic.resourceForm.title}
                onChange={(e) => logic.setResourceForm({ ...logic.resourceForm, title: e.target.value })}
              />
            </div>
            <div>
              <label htmlFor="resource-link" className="block text-sm font-medium text-gray-700 mb-1.5">Ссылка на ресурс</label>
              <input
                type="text"
                id="resource-link"
                className="w-full border border-gray-200 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-yellow-500 transition text-gray-900 placeholder-gray-500"
                placeholder="https://example.com/resource"
                value={logic.resourceForm.link}
                onChange={(e) => logic.setResourceForm({ ...logic.resourceForm, link: e.target.value })}
              />
            </div>
            <div>
              <label htmlFor="resource-content" className="block text-sm font-medium text-gray-700 mb-1.5">Описание ресурса</label>
              <textarea
                id="resource-content"
                rows={6}
                className="w-full border border-gray-200 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-yellow-500 transition text-gray-900 placeholder-gray-500"
                placeholder="Опишите, чем полезен этот ресурс..."
                value={logic.resourceForm.content}
                onChange={(e) => logic.setResourceForm({ ...logic.resourceForm, content: e.target.value })}
              />
            </div>
            <div>
              <label htmlFor="resource-tags" className="block text-sm font-medium text-gray-700 mb-1.5">Теги</label>
              <div className="flex items-center">
                <input
                  type="text"
                  id="resource-tags"
                  className="flex-1 border border-gray-200 rounded-l-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-yellow-500 transition text-gray-900 placeholder-gray-500"
                  placeholder="Добавьте теги (ENT, учебные материалы)"
                  value={logic.resourceForm.tagInput}
                  onChange={(e) => logic.setResourceForm({ ...logic.resourceForm, tagInput: e.target.value })}
                  onKeyDown={(e) => e.key === 'Enter' && logic.handleAddTag('resource')}
                />
                <button
                  type="button"
                  onClick={() => logic.handleAddTag('resource')}
                  className="bg-yellow-600 text-white px-4 py-2.5 rounded-r-lg hover:bg-yellow-700 transition"
                >
                  Добавить
                </button>
              </div>
              <div className="flex flex-wrap gap-2 mt-3">
                {logic.resourceForm.tags.map((tag: string, index: number) => (
                  <motion.span
                    key={`${tag}-${index}`}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="inline-flex items-center bg-yellow-100 text-yellow-700 text-sm px-3 py-1.5 rounded-full"
                  >
                    #{tag}
                    <button
                      onClick={() => logic.handleRemoveTag('resource', tag)}
                      className="ml-1.5 text-yellow-600 hover:text-yellow-800"
                    >
                      <FiX className="h-4 w-4" />
                    </button>
                  </motion.span>
                ))}
              </div>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return {
    renderForumHeader,
    renderMobileMenu,
    renderCategorySidebar,
    renderTrendingTags,
    renderActiveUsers,
    renderPostCard,
    renderPostDetails,
    renderStatistics,
    renderRecommendations,
    renderPostForm
  };
}