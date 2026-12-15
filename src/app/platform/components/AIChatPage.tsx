// platform/components/AIChatPage.tsx
"use client";

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion } from 'framer-motion';
import { 
  FaRobot, 
  FaUser, 
  FaPaperPlane, 
  FaSpinner,
  FaPlus,
  FaTrash,
  FaRegCopy,
  FaRegStar,
  FaStar,
  FaSearch,
  FaSync,
  FaCog,
  FaHistory,
  FaBrain,
  FaComments
} from 'react-icons/fa';
import { MdClose, MdSmartToy, MdOutlineDataArray } from 'react-icons/md';
import { IoSparkles } from 'react-icons/io5';

interface Message {
  text: string;
  sender: 'user' | 'ai';
  time: string;
  stage?: string;
  suggestions?: string[];
}

interface ChatHistory {
  id: string;
  title: string;
  preview: string;
  date: string;
  messageCount: number;
  isFavorite: boolean;
  userId: string;
  userStage: string;
  userProgress: number;
  lastMessageTime: number;
  agentMode: 'smart' | 'mock';
}

const AIChatPage: React.FC = () => {
  // Режимы агента
  const [agentMode, setAgentMode] = useState<'smart' | 'mock'>('smart');
  const [isLoading, setIsLoading] = useState(false);
  
  // Состояния пользователя
  const [userStage, setUserStage] = useState<string>('onboarding');
  const [userProgress, setUserProgress] = useState<number>(0);
  const [userId, setUserId] = useState<string>('');

  // Чат
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputMessage, setInputMessage] = useState('');
  
  // История чатов
  const [chatHistory, setChatHistory] = useState<ChatHistory[]>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('talflair_chat_history');
      return saved ? JSON.parse(saved) : [];
    }
    return [];
  });
  
  const [activeChatId, setActiveChatId] = useState<string>('');
  const [searchQuery, setSearchQuery] = useState('');
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  
  const chatEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Быстрые вопросы в зависимости от этапа
  const quickQuestions = {
    onboarding: [
      "Расскажите о ваших интересах",
      "Чем вы увлекаетесь в свободное время?",
      "Какие сферы деятельности вас привлекают?"
    ],
    interests: [
      "Какие навыки у вас уже есть?",
      "Что вы уже умеете делать?",
      "Опишите ваш текущий опыт"
    ],
    skills: [
      "Какую цель хотите достичь?",
      "Кем видите себя через 6 месяцев?",
      "Чего хотите достичь с помощью обучения?"
    ],
    goals: [
      "Сколько времени можете уделять?",
      "Есть ли бюджет на обучение?",
      "Какие у вас ограничения?"
    ],
    analysis: [
      "Давайте создадим план!",
      "Какие варианты вы предлагаете?",
      "Что дальше?"
    ]
  };

  const currentQuickQuestions = quickQuestions[userStage as keyof typeof quickQuestions] || quickQuestions.onboarding;
  const apiEndpoint = 'http://localhost:5000/api/ai/navigator';

  // Названия этапов
  const getStageName = (stage: string): string => {
    const stageNames: Record<string, string> = {
      onboarding: "Знакомство",
      interests: "Интересы",
      skills: "Навыки",
      goals: "Цели",
      constraints: "Ограничения",
      analysis: "Анализ",
      plan_generation: "Генерация плана",
      refinement: "Уточнение",
      active: "Обучение",
      monitoring: "Мониторинг"
    };
    return stageNames[stage] || stage;
  };

  // Инициализация нового пользователя
  const generateUserId = () => {
    return `user_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  };

  // Загрузка состояния агента
  const loadAgentState = useCallback(async (chatId: string) => {
    const chat = chatHistory.find(c => c.id === chatId);
    if (!chat) return;

    try {
      const response = await fetch(`${apiEndpoint}?userId=${chat.userId}&mode=${chat.agentMode || agentMode}`);
      if (response.ok) {
        const data = await response.json();
        if (data.success) {
          setUserStage(data.stage || 'onboarding');
          setUserProgress(data.progress || 0);
          setUserId(chat.userId);
          setAgentMode(chat.agentMode || 'smart');
        }
      }
    } catch (error) {
      console.error('Ошибка загрузки состояния:', error);
    }
  }, [chatHistory, agentMode]);

  // Загрузка сообщений чата
  const loadChatMessages = useCallback((chatId: string) => {
    if (typeof window !== 'undefined') {
      const savedMessages = localStorage.getItem(`talflair_chat_${chatId}`);
      if (savedMessages) {
        const messages = JSON.parse(savedMessages);
        setMessages(messages);
      } else {
        const initialMessage: Message = {
          text: agentMode === 'smart' 
            ? "Привет! Я ваш AI-навигатор TalFlair. Помогу найти ваш образовательный путь. Расскажите, что вас интересует?"
            : "Привет! Я тестовый помощник. Давайте создадим учебный план вместе. С чего начнем?",
          sender: 'ai',
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };
        setMessages([initialMessage]);
      }
    }
  }, [agentMode]);

  // Сохранение сообщений
  const saveChatMessages = useCallback((chatId: string, messages: Message[]) => {
    if (typeof window !== 'undefined') {
      localStorage.setItem(`talflair_chat_${chatId}`, JSON.stringify(messages));
    }
  }, []);

  // Сохранение истории
  const saveChatHistory = useCallback((history: ChatHistory[]) => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('talflair_chat_history', JSON.stringify(history));
    }
  }, []);

  // Создание нового чата
  const handleNewChat = useCallback(() => {
    const newUserId = generateUserId();
    const newChat: ChatHistory = {
      id: Date.now().toString(),
      title: `Новый диалог ${chatHistory.length + 1}`,
      preview: 'Начните разговор',
      date: new Date().toLocaleDateString('ru-RU', { day: 'numeric', month: 'short' }),
      messageCount: 0,
      isFavorite: false,
      userId: newUserId,
      userStage: 'onboarding',
      userProgress: 0,
      lastMessageTime: Date.now(),
      agentMode: agentMode
    };

    const updatedHistory = [newChat, ...chatHistory];
    setChatHistory(updatedHistory);
    saveChatHistory(updatedHistory);
    
    setActiveChatId(newChat.id);
    setUserId(newUserId);
    setUserStage('onboarding');
    setUserProgress(0);

    const initialMessage: Message = {
      text: agentMode === 'smart'
        ? "Привет! Я ваш AI-навигатор TalFlair. Помогу найти ваш образовательный путь. Расскажите, что вас интересует?"
        : "Привет! Я тестовый помощник. Давайте создадим учебный план вместе. С чего начнем?",
      sender: 'ai',
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages([initialMessage]);
    saveChatMessages(newChat.id, [initialMessage]);
  }, [chatHistory, agentMode, saveChatHistory, saveChatMessages]);

  // Отправка сообщения
  const handleSendMessage = useCallback(async (message?: string) => {
    const text = message || inputMessage;
    if (!text.trim() || isLoading) return;

    const activeChat = chatHistory.find(chat => chat.id === activeChatId);
    if (!activeChat) return;

    const currentUserId = activeChat.userId;
    const currentAgentMode = activeChat.agentMode;

    // Сообщение пользователя
    const userMessage: Message = {
      text: text,
      sender: 'user',
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    const newMessages = [...messages, userMessage];
    setMessages(newMessages);
    setInputMessage('');
    setIsLoading(true);

    try {
      const response = await fetch(apiEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message: text,
          userId: currentUserId,
          action: 'chat',
          mode: currentAgentMode
        })
      });

      if (response.ok) {
        const data = await response.json();
        
        const aiMessage: Message = {
          text: data.message?.text || "Получен ответ от AI",
          sender: 'ai',
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          stage: data.profile?.stage,
          suggestions: data.message?.suggestions
        };

        const updatedMessages = [...newMessages, aiMessage];
        setMessages(updatedMessages);
        saveChatMessages(activeChatId, updatedMessages);

        // Обновление истории
        const updatedHistory = chatHistory.map(chat => {
          if (chat.id === activeChatId) {
            return {
              ...chat,
              title: chat.title === `Новый диалог ${chatHistory.length}` ? 
                text.substring(0, 30) + (text.length > 30 ? '...' : '') : chat.title,
              preview: text.length > 50 ? text.substring(0, 50) + '...' : text,
              date: new Date().toLocaleDateString('ru-RU', { day: 'numeric', month: 'short' }),
              messageCount: chat.messageCount + 1,
              userStage: data.profile?.stage || chat.userStage,
              userProgress: data.profile?.progress || chat.userProgress,
              lastMessageTime: Date.now()
            };
          }
          return chat;
        });

        setChatHistory(updatedHistory);
        saveChatHistory(updatedHistory);

        // Обновление состояния
        if (data.profile) {
          setUserStage(data.profile.stage);
          setUserProgress(data.profile.progress);
        }
      } else {
        throw new Error('Ошибка сервера');
      }
    } catch (error) {
      console.error('Ошибка отправки:', error);
      
      const fallbackMessage: Message = {
        text: "Извините, произошла ошибка соединения. Попробуйте еще раз.",
        sender: 'ai',
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      const updatedMessages = [...newMessages, fallbackMessage];
      setMessages(updatedMessages);
      saveChatMessages(activeChatId, updatedMessages);
    } finally {
      setIsLoading(false);
    }
  }, [inputMessage, isLoading, activeChatId, messages, chatHistory, saveChatMessages, saveChatHistory]);

  // Сброс диалога
  const handleResetChat = useCallback(async () => {
    if (!activeChatId || !confirm("Сбросить текущий диалог?")) return;

    try {
      const activeChat = chatHistory.find(chat => chat.id === activeChatId);
      if (activeChat) {
        const response = await fetch(`${apiEndpoint}/reset`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            userId: activeChat.userId,
            mode: activeChat.agentMode
          })
        });

        if (response.ok) {
          // Создаем новую сессию с тем же ID
          const newUserId = generateUserId();
          
          const resetMessage: Message = {
            text: activeChat.agentMode === 'smart'
              ? "Диалог сброшен. Давайте начнем сначала! Расскажите, что вас интересует?"
              : "Начинаем новый диалог! Как я могу помочь?",
            sender: 'ai',
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
          };

          setMessages([resetMessage]);
          saveChatMessages(activeChatId, [resetMessage]);

          // Обновляем историю
          const updatedHistory = chatHistory.map(chat => {
            if (chat.id === activeChatId) {
              return {
                ...chat,
                userId: newUserId,
                userStage: 'onboarding',
                userProgress: 0,
                preview: 'Диалог сброшен',
                lastMessageTime: Date.now()
              };
            }
            return chat;
          });

          setChatHistory(updatedHistory);
          saveChatHistory(updatedHistory);
          setUserId(newUserId);
          setUserStage('onboarding');
          setUserProgress(0);
        }
      }
    } catch (error) {
      console.error('Ошибка сброса:', error);
    }
  }, [activeChatId, chatHistory, saveChatMessages, saveChatHistory]);

  // Переключение режима агента
  const toggleAgentMode = useCallback(() => {
    const newMode = agentMode === 'smart' ? 'mock' : 'smart';
    setAgentMode(newMode);

    if (activeChatId) {
      const updatedHistory = chatHistory.map(chat => {
        if (chat.id === activeChatId) {
          return { ...chat, agentMode: newMode };
        }
        return chat;
      });
      setChatHistory(updatedHistory);
      saveChatHistory(updatedHistory);

      // Обновляем приветственное сообщение
      const welcomeMessage: Message = {
        text: newMode === 'smart'
          ? "Переключено на интеллектуальный режим. Я ваш AI-навигатор TalFlair. Чем могу помочь?"
          : "Переключено на тестовый режим. Я помощник для демонстрации. С чего начнем?",
        sender: 'ai',
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setMessages([welcomeMessage]);
      saveChatMessages(activeChatId, [welcomeMessage]);
    }
  }, [agentMode, activeChatId, chatHistory, saveChatHistory, saveChatMessages]);

  // Удаление чата
  const handleDeleteChat = useCallback((id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (!confirm("Удалить этот чат?")) return;

    const updatedHistory = chatHistory.filter(chat => chat.id !== id);
    setChatHistory(updatedHistory);
    saveChatHistory(updatedHistory);

    if (typeof window !== 'undefined') {
      localStorage.removeItem(`talflair_chat_${id}`);
    }

    if (activeChatId === id) {
      if (updatedHistory.length > 0) {
        setActiveChatId(updatedHistory[0].id);
      } else {
        handleNewChat();
      }
    }
  }, [chatHistory, activeChatId, saveChatHistory, handleNewChat]);

  // Избранное
  const handleToggleFavorite = useCallback((id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const updatedHistory = chatHistory.map(chat => 
      chat.id === id ? { ...chat, isFavorite: !chat.isFavorite } : chat
    );
    setChatHistory(updatedHistory);
    saveChatHistory(updatedHistory);
  }, [chatHistory, saveChatHistory]);

  // Выбор чата
  const handleSelectChat = useCallback((chatId: string) => {
    setActiveChatId(chatId);
    loadChatMessages(chatId);
    loadAgentState(chatId);
  }, [loadChatMessages, loadAgentState]);

  // Сортировка чатов
  const sortedChatHistory = [...chatHistory].sort((a, b) => {
    if (a.isFavorite && !b.isFavorite) return -1;
    if (!a.isFavorite && b.isFavorite) return 1;
    return b.lastMessageTime - a.lastMessageTime;
  });

  const filteredChatHistory = sortedChatHistory.filter(chat =>
    chat.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    chat.preview.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Группировка чатов по дате
  const groupedChats = filteredChatHistory.reduce((groups, chat) => {
    const today = new Date();
    const chatDate = new Date(chat.lastMessageTime);
    
    let group;
    if (today.toDateString() === chatDate.toDateString()) {
      group = 'Сегодня';
    } else if (today.getTime() - chatDate.getTime() < 7 * 24 * 60 * 60 * 1000) {
      group = 'На этой неделе';
    } else {
      group = 'Ранее';
    }
    
    if (!groups[group]) groups[group] = [];
    groups[group].push(chat);
    return groups;
  }, {} as Record<string, ChatHistory[]>);

  // Рендер сообщения
  const renderMessage = (msg: Message, index: number) => {
    const isAi = msg.sender === 'ai';
    
    return (
      <motion.div
        key={index}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.2 }}
        className={`flex ${isAi ? 'justify-start' : 'justify-end'} mb-6`}
      >
        <div className={`max-w-[85%] ${isAi ? 'ml-4' : 'mr-4'}`}>
          <div className={`flex items-start gap-3 ${!isAi && 'flex-row-reverse'}`}>
            {/* Аватар */}
            <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
              isAi 
                ? 'bg-gradient-to-br from-gray-700 to-gray-900 border border-gray-600'
                : 'bg-gradient-to-br from-blue-500 to-blue-600'
            }`}>
              {isAi ? (
                <FaRobot className="w-4 h-4 text-gray-300" />
              ) : (
                <FaUser className="w-4 h-4 text-white" />
              )}
            </div>
            
            {/* Сообщение */}
            <div className={`flex flex-col ${!isAi && 'items-end'}`}>
              <div className={`px-4 py-3 rounded-2xl ${
                isAi 
                  ? 'bg-gray-800 text-gray-100 rounded-tl-none border border-gray-700'
                  : 'bg-blue-500 text-white rounded-tr-none'
              }`}>
                <div className="whitespace-pre-line text-sm md:text-base leading-relaxed">
                  {msg.text}
                </div>
                
                {msg.suggestions && msg.suggestions.length > 0 && isAi && (
                  <div className="mt-3 pt-3 border-t border-gray-600">
                    <div className="text-xs text-gray-400 mb-2">Вы можете:</div>
                    <div className="flex flex-wrap gap-2">
                      {msg.suggestions.map((suggestion, i) => (
                        <button
                          key={i}
                          onClick={() => handleSendMessage(suggestion)}
                          className="text-xs px-3 py-1.5 bg-gray-700 hover:bg-gray-600 rounded-full transition-colors text-gray-300"
                        >
                          {suggestion}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
              
              {/* Время и действия */}
              <div className={`flex items-center gap-2 mt-1 px-1 ${!isAi && 'flex-row-reverse'}`}>
                <span className="text-xs text-gray-500">
                  {msg.time}
                </span>
                {isAi && (
                  <button
                    onClick={() => navigator.clipboard.writeText(msg.text)}
                    className="text-xs text-gray-500 hover:text-gray-400 transition-colors"
                    title="Копировать"
                  >
                    <FaRegCopy className="w-3 h-3" />
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    );
  };

  // Рендер элемента истории
  const renderChatItem = (chat: ChatHistory) => {
    const isActive = activeChatId === chat.id;
    const stageName = getStageName(chat.userStage);
    
    return (
      <div
        key={chat.id}
        onClick={() => handleSelectChat(chat.id)}
        className={`p-3 rounded-lg cursor-pointer transition-all duration-200 ${
          isActive 
            ? 'bg-gray-800 border-l-2 border-blue-500' 
            : 'hover:bg-gray-800/50'
        }`}
      >
        <div className="flex items-start justify-between">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <h4 className="font-medium text-gray-100 truncate">
                {chat.title}
              </h4>
              {chat.agentMode === 'smart' && (
                <span className="text-xs px-1.5 py-0.5 bg-blue-500/20 text-blue-300 rounded-full">
                  AI
                </span>
              )}
            </div>
            
            <p className="text-sm text-gray-400 truncate mb-2">
              {chat.preview}
            </p>
            
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="text-xs text-gray-500">
                  {chat.date}
                </span>
                <span className="text-xs px-2 py-0.5 bg-gray-700 rounded-full text-gray-300">
                  {stageName}
                </span>
              </div>
              
              <div className="flex items-center gap-1">
                <span className="text-xs text-gray-500">
                  {chat.messageCount} сообщ.
                </span>
                <div 
                  onClick={(e) => handleToggleFavorite(chat.id, e)}
                  className="p-1 hover:text-yellow-400 cursor-pointer"
                >
                  {chat.isFavorite ? (
                    <FaStar className="w-3 h-3 text-yellow-400" />
                  ) : (
                    <FaRegStar className="w-3 h-3 text-gray-500" />
                  )}
                </div>
              </div>
            </div>
            
            {/* Прогресс бар */}
            {chat.userProgress > 0 && (
              <div className="mt-2">
                <div className="flex items-center justify-between text-xs text-gray-400 mb-1">
                  <span>Прогресс</span>
                  <span>{chat.userProgress}%</span>
                </div>
                <div className="h-1 w-full bg-gray-700 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-blue-500 to-blue-600 transition-all duration-500"
                    style={{ width: `${chat.userProgress}%` }}
                  />
                </div>
              </div>
            )}
          </div>
          
          <button
            onClick={(e) => handleDeleteChat(chat.id, e)}
            className="ml-2 p-1.5 text-gray-500 hover:text-red-400 transition-colors"
            title="Удалить чат"
          >
            <FaTrash className="w-3 h-3" />
          </button>
        </div>
      </div>
    );
  };

  // Инициализация при загрузке
  useEffect(() => {
    if (chatHistory.length === 0) {
      handleNewChat();
    } else if (!activeChatId) {
      setActiveChatId(chatHistory[0].id);
      loadChatMessages(chatHistory[0].id);
      loadAgentState(chatHistory[0].id);
    }
  }, []);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  useEffect(() => {
    if (activeChatId) {
      inputRef.current?.focus();
    }
  }, [activeChatId]);

  return (
    <div className="flex h-screen bg-gray-950 text-gray-100">
      {/* Боковая панель */}
      <div className={`${isSidebarOpen ? 'w-80' : 'w-0'} flex flex-col border-r border-gray-800 transition-all duration-300 overflow-hidden`}>
        {isSidebarOpen && (
          <>
            {/* Заголовок боковой панели */}
            <div className="p-6 border-b border-gray-800">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-semibold text-white">Чаты</h2>
                <button
                  onClick={handleNewChat}
                  className="p-2.5 bg-gray-800 hover:bg-gray-700 rounded-lg transition-colors"
                  title="Новый чат"
                >
                  <FaPlus className="w-4 h-4" />
                </button>
              </div>
              
              {/* Поиск */}
              <div className="relative">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Поиск чатов..."
                  className="w-full bg-gray-800 text-white px-4 py-2.5 rounded-lg pl-10 focus:outline-none focus:ring-1 focus:ring-gray-600"
                />
                <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              </div>
            </div>

            {/* Список чатов */}
            <div className="flex-1 overflow-y-auto p-4">
              {Object.entries(groupedChats).map(([group, chats]) => (
                <div key={group} className="mb-6 last:mb-0">
                  <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3 px-1">
                    {group}
                  </h3>
                  <div className="space-y-2">
                    {chats.map(renderChatItem)}
                  </div>
                </div>
              ))}
              
              {filteredChatHistory.length === 0 && (
                <div className="text-center py-8">
                  <FaComments className="w-12 h-12 text-gray-700 mx-auto mb-3" />
                  <p className="text-gray-500">Чаты не найдены</p>
                </div>
              )}
            </div>

            {/* Статус внизу */}
            <div className="p-4 border-t border-gray-800">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-gradient-to-br from-gray-700 to-gray-900 border border-gray-600 flex items-center justify-center">
                  <FaUser className="w-4 h-4 text-gray-300" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-white">Пользователь</p>
                  <p className="text-xs text-gray-400">Образовательный навигатор</p>
                </div>
              </div>
            </div>
          </>
        )}
      </div>

      {/* Основная область */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Заголовок */}
        <header className="px-6 py-4 border-b border-gray-800">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button
                onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                className="p-2 hover:bg-gray-800 rounded-lg transition-colors"
              >
                <div className="w-5 h-5 flex flex-col justify-center gap-1">
                  <div className="w-4 h-0.5 bg-gray-400"></div>
                  <div className="w-4 h-0.5 bg-gray-400"></div>
                  <div className="w-4 h-0.5 bg-gray-400"></div>
                </div>
              </button>
              
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-gray-700 to-gray-900 border border-gray-600 flex items-center justify-center">
                  <FaRobot className="w-5 h-5 text-gray-300" />
                </div>
                <div>
                  <h1 className="text-lg font-semibold text-white">TalFlair AI</h1>
                  <div className="flex items-center gap-3">
                    <span className="text-sm text-gray-400">
                      Этап: <span className="font-medium">{getStageName(userStage)}</span>
                    </span>
                    {userProgress > 0 && (
                      <>
                        <span className="text-gray-600">•</span>
                        <div className="flex items-center gap-2">
                          <div className="w-20 h-1.5 bg-gray-800 rounded-full overflow-hidden">
                            <div 
                              className="h-full bg-gradient-to-r from-blue-500 to-blue-600 transition-all duration-500"
                              style={{ width: `${userProgress}%` }}
                            />
                          </div>
                          <span className="text-xs text-gray-400">{userProgress}%</span>
                        </div>
                      </>
                    )}
                  </div>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3">
              {/* Переключатель режима */}
              <button
                onClick={toggleAgentMode}
                className={`px-3 py-1.5 rounded-lg flex items-center gap-2 text-sm transition-all ${
                  agentMode === 'smart'
                    ? 'bg-gradient-to-r from-blue-500 to-blue-600 text-white shadow-lg shadow-blue-500/20'
                    : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
                }`}
              >
                {agentMode === 'smart' ? (
                  <>
                    <FaBrain className="w-3.5 h-3.5" />
                    <span>AI Режим</span>
                  </>
                ) : (
                  <>
                    <MdOutlineDataArray className="w-4 h-4" />
                    <span>Тестовый режим</span>
                  </>
                )}
              </button>

              {/* Сброс чата */}
              <button
                onClick={handleResetChat}
                className="p-2 text-gray-400 hover:text-white hover:bg-gray-800 rounded-lg transition-colors"
                title="Сбросить диалог"
              >
                <FaSync className="w-4 h-4" />
              </button>

              {/* Новый чат */}
              <button
                onClick={handleNewChat}
                className="p-2 text-gray-400 hover:text-white hover:bg-gray-800 rounded-lg transition-colors"
                title="Новый чат"
              >
                <FaPlus className="w-4 h-4" />
              </button>
            </div>
          </div>
        </header>

        {/* Сообщения */}
        <main className="flex-1 overflow-y-auto">
          <div className="max-w-3xl mx-auto py-8 px-4">
            {messages.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-20">
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-gray-800 to-gray-900 border border-gray-700 flex items-center justify-center mb-6">
                  <MdSmartToy className="w-10 h-10 text-gray-400" />
                </div>
                <h2 className="text-2xl font-semibold text-white mb-3">
                  {agentMode === 'smart' ? 'AI Образовательный Навигатор' : 'Тестовый Помощник'}
                </h2>
                <p className="text-gray-400 max-w-md mb-8">
                  {agentMode === 'smart'
                    ? "Я помогу найти ваш образовательный путь и создать персонализированный план развития."
                    : "Демонстрационный режим для тестирования функционала."}
                </p>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-w-lg">
                  {currentQuickQuestions.map((question, index) => (
                    <button
                      key={index}
                      onClick={() => handleSendMessage(question)}
                      className="p-4 text-left rounded-xl border border-gray-800 hover:border-gray-700 hover:bg-gray-900/50 transition-colors"
                    >
                      <div className="font-medium text-white mb-1">{question}</div>
                      <div className="text-sm text-gray-500">Нажмите, чтобы отправить</div>
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <div className="space-y-6">
                {messages.map((msg, index) => renderMessage(msg, index))}
                
                {isLoading && (
                  <motion.div 
                    className="flex justify-start"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                  >
                    <div className="ml-4 max-w-[85%] flex items-start gap-3">
                      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-gray-700 to-gray-900 border border-gray-600 flex items-center justify-center">
                        <FaRobot className="w-4 h-4 text-gray-300" />
                      </div>
                      <div className="px-4 py-3 rounded-2xl bg-gray-800 border border-gray-700 rounded-tl-none">
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 bg-gray-500 rounded-full animate-pulse" />
                          <div className="w-2 h-2 bg-gray-500 rounded-full animate-pulse delay-150" />
                          <div className="w-2 h-2 bg-gray-500 rounded-full animate-pulse delay-300" />
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
                <div ref={chatEndRef} />
              </div>
            )}
          </div>
        </main>

        {/* Поле ввода */}
        <footer className="border-t border-gray-800">
          <div className="max-w-3xl mx-auto p-4">
            {/* Быстрые вопросы */}
            {messages.length > 0 && currentQuickQuestions.length > 0 && (
              <div className="mb-4">
                <div className="flex flex-wrap gap-2 justify-center">
                  {currentQuickQuestions.slice(0, 3).map((question, index) => (
                    <button
                      key={index}
                      onClick={() => handleSendMessage(question)}
                      disabled={isLoading}
                      className="px-3 py-1.5 text-sm bg-gray-800 hover:bg-gray-700 text-gray-300 rounded-full transition-colors disabled:opacity-50"
                    >
                      {question}
                    </button>
                  ))}
                </div>
              </div>
            )}
            
            <div className="relative">
              <div className="flex items-center border border-gray-700 rounded-xl bg-gray-900/50 focus-within:border-gray-600">
                <input
                  ref={inputRef}
                  type="text"
                  value={inputMessage}
                  onChange={(e) => setInputMessage(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && !isLoading && handleSendMessage()}
                  placeholder={
                    agentMode === 'smart'
                      ? "Напишите сообщение для AI-навигатора..."
                      : "Напишите сообщение в тестовом режиме..."
                  }
                  disabled={isLoading}
                  className="flex-1 bg-transparent text-white px-4 py-3 rounded-xl focus:outline-none pr-12 placeholder-gray-500 disabled:opacity-50"
                />
                <button
                  onClick={() => handleSendMessage()}
                  disabled={!inputMessage.trim() || isLoading}
                  className={`absolute right-3 top-1/2 transform -translate-y-1/2 p-2 rounded-lg ${
                    inputMessage.trim() && !isLoading
                      ? 'bg-gradient-to-r from-blue-500 to-blue-600 text-white hover:opacity-90'
                      : 'text-gray-500'
                  }`}
                  title="Отправить"
                >
                  {isLoading ? (
                    <FaSpinner className="w-4 h-4 animate-spin" />
                  ) : (
                    <FaPaperPlane className="w-4 h-4" />
                  )}
                </button>
              </div>
              
              <div className="flex items-center justify-between mt-3">
                <div className="text-xs text-gray-500">
                  {agentMode === 'smart' ? (
                    <>
                      <span className="flex items-center gap-1">
                        <IoSparkles className="w-3 h-3" />
                        AI-навигатор активен
                      </span>
                    </>
                  ) : (
                    "Тестовый режим - демонстрационные данные"
                  )}
                </div>
                <div className="text-xs text-gray-500">
                  {userStage && getStageName(userStage)}
                </div>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default AIChatPage;