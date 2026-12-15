//components/ai-assistant/AiAssistant.tsx
"use client";
import React, { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaBars, FaExpand, FaCompress, FaPaperPlane, FaHistory, FaPlus, FaBook } from "react-icons/fa";
import { MdClose, MdRefresh, MdChat } from "react-icons/md";
import { Message, FAQItem } from "./types";
import { FaRobot, FaUser } from "react-icons/fa";
import { IoSparkles } from "react-icons/io5";

interface AIAssistantProps {
  questions?: FAQItem[];
  position?: "bottom-right" | "bottom-left" | "top-right" | "top-left";
  defaultOpen?: boolean;
  userId?: string;
  apiEndpoint?: string;
}

const defaultQuestions: FAQItem[] = [
  { 
    ru: "Как начать пользоваться платформой?", 
    kz: "Платформаны қалай пайдалануға болады?",
    answer: "Для начала работы зарегистрируйтесь на сайте, затем заполните профиль и выберите интересующие вас университеты или курсы."
  },
  { 
    ru: "Какие университеты сотрудничают с платформой?", 
    kz: "Платформамен қандай университеттер ынтымақтасады?",
    answer: "Мы сотрудничаем с ведущими университетами Казахстана."
  },
  { 
    ru: "Есть ли мобильное приложение?", 
    kz: "Мобильді қосымша бар ма?",
    answer: "Да, наше мобильное приложение доступно в App Store и Google Play."
  },
  { 
    ru: "Как сбросить пароль?", 
    kz: "Құпия сөзді қалай қалпына келтіруге болады?",
    answer: "На странице входа нажмите 'Забыли пароль?' и следуйте инструкциям. Вам на почту придет ссылка для сброса."
  },
  { 
    ru: "Какие документы нужны для поступления?", 
    kz: "Оқуға түсу үшін қандай құжаттар қажет?",
    answer: "Обычно требуется аттестат, результаты ЕНТ/КТА, Точный список зависит от вуза."
  },
  { 
    ru: "Как связаться с поддержкой?", 
    kz: "Қолдау қызметіне қалай хабарласуға болады?",
    answer: "Вы можете написать на support."
  },
  { 
    ru: "Есть ли платные функции?", 
    kz: "Ақылы функциялар бар ма?",
    answer: "Основные функции бесплатны. Премиум-подписка дает доступ к персональному ментору и расширенной аналитике."
  },
  { 
    ru: "Как добавить университет в избранное?", 
    kz: "Университетті қалай таңдаулыларға қосуға болады?",
    answer: "На странице университета нажмите на иконку звезды в верхнем правом углу."
  },
  { 
    ru: "Где посмотреть сроки подачи документов?", 
    kz: "Құжаттарды тапсыру мерзімдерін қайдан көруге болады?",
    answer: "В разделе 'Университеты' выберите нужный вуз - там есть календарь важных дат."
  },
  { 
    ru: "Как узнать про гранты и стипендии?", 
    kz: "Гранттар мен стипендиялар туралы қайдан білуге болады?",
    answer: "В профиле каждого университета есть раздел 'Финансирование' с актуальной информацией."
  }
];

// Тип для истории чатов
interface ChatSession {
  id: string;
  title: string;
  messages: Message[];
  createdAt: string;
  mode: 'agent' | 'faq';
}

// Компонент феникса для кнопки
const PhoenixButtonIcon: React.FC<{ className?: string }> = ({ className = "" }) => (
  <div 
    className={className}
    style={{
      backgroundImage: "url('/img/vio.png')",
      backgroundSize: 'contain',
      backgroundPosition: 'center',
      backgroundRepeat: 'no-repeat',
      width: '60px',
      height: '60px',
      filter: 'drop-shadow(0 0 8px rgba(89, 0, 255, 0.6))',
    }}
  />
);

// Компонент иконки феникса
const PhoenixIcon: React.FC<{ size?: number; className?: string }> = ({ size = 30, className = "" }) => (
  <img 
    src="/img/vio.png" 
    alt="Phoenix" 
    width={size} 
    height={size}
    className={className}
    style={{ 
      objectFit: 'contain',
      filter: 'drop-shadow(0 0 4px rgba(119, 0, 255, 0.4))'
    }}
  />
);

const AIAssistant: React.FC<AIAssistantProps> = ({
  questions = defaultQuestions,
  position = "bottom-right",
  defaultOpen = false,
  userId = `user_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
  apiEndpoint = 'http://localhost:5000/api/ai/navigator'
}) => {
  const [isOpen, setIsOpen] = useState(defaultOpen);
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [userStage, setUserStage] = useState<string>('onboarding');
  const [userProgress, setUserProgress] = useState<number>(0);
  const [showAgentMode, setShowAgentMode] = useState(false);

  const [chatSessions, setChatSessions] = useState<ChatSession[]>([
    {
      id: 'current',
      title: 'Текущий диалог',
      messages: [],
      createdAt: new Date().toISOString(),
      mode: 'faq'
    }
  ]);
  const [currentChatId, setCurrentChatId] = useState<string>('current');
  const [showHistory, setShowHistory] = useState(false);

  const chatEndRef = useRef<HTMLDivElement>(null);
  const [isMaximized, setIsMaximized] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const [showQuestions, setShowQuestions] = useState(false);

  // Функция для обработки FAQ режима
  const handleFAQMessage = useCallback((text: string) => {
    const exactMatch = questions.find(q => 
      q.ru.toLowerCase() === text.toLowerCase() || 
      q.kz.toLowerCase() === text.toLowerCase()
    );
    
    if (exactMatch) {
      return exactMatch.answer;
    }
    
    const lowerText = text.toLowerCase();
    const keywordMapping: Record<string, string> = {
      'парол': 'Как сбросить пароль?',
      'приложен': 'Есть ли мобильное приложение?',
      'университет': 'Какие университеты сотрудничают с платформой?',
      'документ': 'Какие документы нужны для поступления?',
      'поддерж': 'Как связаться с поддержкой?',
      'платн': 'Есть ли платные функции?',
      'избранн': 'Как добавить университет в избранное?',
      'срок': 'Где посмотреть сроки подачи документов?',
      'грант': 'Как узнать про гранты и стипендии?',
      'стипенди': 'Как узнать про гранты и стипендии?',
      'начать': 'Как начать пользоваться платформой?',
      'регистрац': 'Как начать пользоваться платформой?'
    };
    
    for (const [keyword, questionText] of Object.entries(keywordMapping)) {
      if (lowerText.includes(keyword)) {
        const question = questions.find(q => q.ru === questionText);
        if (question) return question.answer;
      }
    }
    
    return "Извините, я не нашел ответ на ваш вопрос в FAQ. Вы можете попробовать задать его по-другому или переключиться в режим интеллектуального агента.";
  }, [questions]);

  // Создание нового чата
  const createNewChat = () => {
    const newChatId = `chat_${Date.now()}_${Math.random().toString(36).substr(2, 6)}`;
    const newChat: ChatSession = {
      id: newChatId,
      title: `Диалог ${chatSessions.length}`,
      messages: [],
      createdAt: new Date().toISOString(),
      mode: showAgentMode ? 'agent' : 'faq'
    };
    
    setChatSessions(prev => [newChat, ...prev]);
    setCurrentChatId(newChatId);
    setMessages([]);
  };

  // Переключение между чатами
  const switchChat = (chatId: string) => {
    const chat = chatSessions.find(c => c.id === chatId);
    if (chat) {
      setCurrentChatId(chatId);
      setMessages(chat.messages);
      setShowAgentMode(chat.mode === 'agent');
    }
    setShowHistory(false);
  };

  // Обновление сообщений в текущем чате
  useEffect(() => {
    if (currentChatId && messages.length > 0) {
      setChatSessions(prev => prev.map(chat => 
        chat.id === currentChatId 
          ? { ...chat, messages, mode: showAgentMode ? 'agent' : 'faq' }
          : chat
      ));
    }
  }, [messages, currentChatId, showAgentMode]);

  // Основная функция отправки сообщения
  const handleSendMessage = useCallback(async (msg?: string) => {
    const text = msg || message;
    if (text.trim() === "" || isLoading) return;
    
    // Если это новый чат, создаем его
    if (currentChatId === 'current' && chatSessions[0]?.id === 'current') {
      createNewChat();
    }
    
    const userMessage: Message = {
      text: text,
      sender: 'user',
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    
    setMessages(prev => [...prev, userMessage]);
    setMessage("");
    setIsLoading(true);
    
    try {
      if (showAgentMode) {
        // Режим агента
        const response = await fetch(apiEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ message: text, userId, action: 'chat' })
        });
        
        if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
        
        const agentResponse = await response.json();
        
        if (agentResponse.success) {
          const aiMessage: Message = {
            text: agentResponse.message.text,
            sender: 'ai',
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
          };
          
          setMessages(prev => [...prev, aiMessage]);
          
          if (agentResponse.profile) {
            setUserStage(agentResponse.profile.stage || userStage);
            setUserProgress(agentResponse.profile.progress || 0);
          }
        } else {
          setMessages(prev => [...prev, {
            text: "Извините, агент временно недоступен.",
            sender: 'ai',
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
          }]);
        }
      } else {
        // Режим FAQ
        await new Promise(resolve => setTimeout(resolve, 500));
        const answer = handleFAQMessage(text);
        
        const aiMessage: Message = {
          text: answer,
          sender: 'ai',
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };
        
        setMessages(prev => [...prev, aiMessage]);
      }
      
    } catch (error) {
      console.error('Ошибка отправки сообщения:', error);
      
      const fallbackResponse = showAgentMode 
        ? "Ошибка подключения к агенту. Попробуйте режим FAQ."
        : "Извините, произошла ошибка. Попробуйте переформулировать вопрос.";
      
      setMessages(prev => [...prev, {
        text: fallbackResponse, 
        sender: 'ai',
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }]);
    } finally {
      setIsLoading(false);
    }
  }, [message, isLoading, userId, apiEndpoint, showAgentMode, handleFAQMessage, userStage, currentChatId, chatSessions]);

  // Функция сброса
  const handleReset = async () => {
    if (showAgentMode) {
      if (confirm("Сбросить диалог с агентом?")) {
        try {
          const response = await fetch(apiEndpoint, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ action: 'reset', userId })
          });
          
          if (response.ok) {
            setMessages([]);
            setUserStage('onboarding');
            setUserProgress(0);
            
            setMessages(prev => [...prev, {
              text: "Диалог сброшен. Давайте начнем сначала! Расскажите, чем вы увлекаетесь?",
              sender: 'ai',
              time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
            }]);
          }
        } catch (error) {
          console.error('Ошибка сброса:', error);
        }
      }
    } else {
      if (confirm("Очистить историю переписки?")) {
        setMessages([]);
      }
    }
  };

  // Получение названия этапа
  const getStageName = (stage: string): string => {
    const stageNames: Record<string, string> = {
      onboarding: "Знакомство",
      interests: "Интересы",
      skills: "Навыки",
      goals: "Цели",
      constraints: "Ограничения",
      analysis: "Анализ",
      plan_generation: "Генерация плана",
      refinement: "Уточнение плана",
      active: "Активное обучение",
      monitoring: "Мониторинг"
    };
    return stageNames[stage] || stage;
  };

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen]);

  const getPositionClass = () => {
    switch (position) {
      case "bottom-left": return "bottom-8 left-8";
      case "top-right": return "top-8 right-8";
      case "top-left": return "top-8 left-8";
      default: return "bottom-8 right-8";
    }
  };

  // Рендер сообщений
  const renderMessage = (msg: Message, index: number) => {
    return (
      <motion.div
        key={index}
        className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'} mb-4`}
        initial={{ opacity: 0, y: msg.sender === 'user' ? 10 : -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.2 }}
      >
        <div className={`max-w-[80%] flex ${msg.sender === 'user' ? 'flex-row-reverse' : 'flex-row'} items-start gap-2`}>
          <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
            msg.sender === 'user' 
              ? showAgentMode ? 'bg-gradient-to-r from-blue-500 to-cyan-400' : 'bg-gradient-to-r from-indigo-500 to-purple-400'
              : showAgentMode ? 'bg-gradient-to-r from-purple-500 to-pink-500' : 'bg-gradient-to-r from-emerald-500 to-teal-400'
          }`}>
            {msg.sender === 'user' ? (
              <FaUser className="w-4 h-4 text-white" />
            ) : (
              showAgentMode ? <FaRobot className="w-4 h-4 text-white" /> : <FaBook className="w-4 h-4 text-white" />
            )}
          </div>
          
          <div className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}>
            <div 
              className={`p-3 rounded-2xl ${msg.sender === 'user' 
                ? showAgentMode 
                  ? 'bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-br-none' 
                  : 'bg-gradient-to-r from-indigo-500 to-purple-500 text-white rounded-br-none'
                : showAgentMode 
                  ? 'bg-gradient-to-r from-gray-700 to-gray-800 text-white rounded-bl-none border border-gray-600'
                  : 'bg-gradient-to-r from-emerald-500/20 to-teal-500/20 text-white rounded-bl-none border border-emerald-500/30'
              }`}
            >
              <p className="text-sm md:text-base">{msg.text}</p>
            </div>
            
            <div className="flex items-center gap-2 mt-1">
              <span className="text-xs text-gray-400">{msg.time}</span>
              <span className="text-xs text-gray-500">
                {msg.sender === 'user' ? 'Вы' : showAgentMode ? 'AI Агент' : 'FAQ База'}
              </span>
            </div>
          </div>
        </div>
      </motion.div>
    );
  };

  return (
    <>
      <motion.div
        className={`fixed ${getPositionClass()} z-50`}
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: 'spring', damping: 10, stiffness: 100 }}
      >
        <motion.button
          onClick={() => setIsOpen(!isOpen)}
          className="relative group cursor-pointer border-none outline-none bg-transparent p-0"
          style={{
            width: '80px',
            height: '80px',
            background: 'transparent',
            borderRadius: '50%',
            overflow: 'visible'
          }}
          whileHover={{ scale: 1.15 }}
          whileTap={{ scale: 0.9 }}
          aria-label="AI Assistant"
        >
          <div className="relative w-full h-full">
            <motion.div 
              className="absolute inset-0 rounded-full"
              style={{
                background: showAgentMode 
                  ? 'radial-gradient(circle, rgba(147, 51, 234, 0.6) 0%, rgba(139, 92, 246, 0.3) 100%)'
                  : 'radial-gradient(circle, rgba(16, 185, 129, 0.6) 0%, rgba(20, 184, 166, 0.3) 100%)',
                filter: 'blur(4px)',
              }}
              animate={{ 
                scale: isOpen ? 1.1 : 1,
                opacity: isOpen ? 0.7 : 0.4
              }}
            />
            
            <motion.div
              className="absolute inset-0 flex items-center justify-center"
              animate={{ 
                rotate: isOpen ? 360 : 0,
                scale: isOpen ? 1.1 : 1
              }}
              transition={{ 
                rotate: { duration: 0.8, ease: "easeInOut" },
                scale: { duration: 0.3 }
              }}
            >
              <PhoenixButtonIcon />
            </motion.div>
            
            <motion.div 
              className="absolute inset-0"
              style={{
                border: showAgentMode 
                  ? '2px solid rgba(147, 51, 234, 0.3)' 
                  : '2px solid rgba(16, 185, 129, 0.3)',
                borderRadius: '50%',
              }}
              animate={{
                scale: [1, 1.2, 1],
                opacity: [0.5, 0.8, 0.5],
              }}
              transition={{ duration: 2, repeat: Infinity, repeatType: "loop" }}
            />
          </div>

          {/* Бейдж режима */}
          {!isOpen && (
            <motion.div 
              className={`absolute -top-2 -right-2 rounded-full w-7 h-7 flex items-center justify-center text-xs font-bold text-white shadow-lg ${
                showAgentMode 
                  ? 'bg-gradient-to-br from-purple-600 to-pink-600' 
                  : 'bg-gradient-to-br from-emerald-600 to-teal-600'
              }`}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.5 }}
              style={{ border: '2px solid rgba(255, 255, 255, 0.3)' }}
            >
              {showAgentMode ? 'AI' : 'FAQ'}
            </motion.div>
          )}
          
          <motion.div 
            className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            style={{
              background: showAgentMode 
                ? 'radial-gradient(circle, rgba(147, 51, 234, 0.3) 0%, transparent 70%)'
                : 'radial-gradient(circle, rgba(16, 185, 129, 0.3) 0%, transparent 70%)',
              filter: 'blur(10px)',
            }}
          />
        </motion.button>
      </motion.div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="fixed inset-0 z-40 backdrop-blur-sm bg-black/30"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            className={`fixed ${isMaximized ? 'inset-0 flex items-center justify-center z-50' : `${getPositionClass()} z-50`}`}
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.9 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          >
            <div className={`${isMaximized ? 'w-[90vw] h-[90vh]' : 'w-96 h-[32rem]'} ${
              showAgentMode 
                ? 'bg-gradient-to-b from-gray-900 to-gray-800' 
                : 'bg-gradient-to-b from-gray-900 to-emerald-900/20'
            } rounded-2xl shadow-2xl border ${showAgentMode ? 'border-gray-700/50' : 'border-emerald-500/20'} overflow-hidden flex flex-col relative`}>
              
              {/* Заголовок */}
              <div className={`p-4 flex justify-between items-center ${
                showAgentMode 
                  ? 'bg-gradient-to-r from-purple-600 via-pink-600 to-rose-600' 
                  : 'bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600'
              }`}>
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-white/10 rounded-full">
                    <PhoenixIcon size={20} />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="text-white font-bold text-lg">Talflair AI</h3>
                      <div className={`px-2 py-1 rounded-full text-xs font-medium flex items-center gap-1 ${
                        showAgentMode 
                          ? 'bg-white/20 text-white' 
                          : 'bg-emerald-500/30 text-emerald-100'
                      }`}>
                        {showAgentMode ? (
                          <>
                            <IoSparkles className="w-3 h-3" />
                            AI Агент
                          </>
                        ) : (
                          <>
                            <FaBook className="w-3 h-3" />
                            FAQ База
                          </>
                        )}
                      </div>
                    </div>
                    <div className="flex items-center gap-2 mt-1">
                      <p className="text-xs text-white/80">
                        {showAgentMode 
                          ? `Этап: ${getStageName(userStage)}` 
                          : `${questions.length} готовых ответов`
                        }
                      </p>
                      {showAgentMode && userProgress > 0 && (
                        <div className="w-16 h-1.5 bg-white/20 rounded-full overflow-hidden">
                          <div 
                            className="h-full bg-gradient-to-r from-amber-400 to-yellow-400 transition-all duration-500"
                            style={{ width: `${userProgress}%` }}
                          />
                        </div>
                      )}
                    </div>
                  </div>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => setShowHistory(!showHistory)}
                    className="text-white/80 hover:text-white p-2 rounded-full hover:bg-white/10 transition-colors"
                    title="История чатов"
                  >
                    <FaHistory size={14} />
                  </button>
                  <button
                    onClick={createNewChat}
                    className="text-white/80 hover:text-white p-2 rounded-full hover:bg-white/10 transition-colors"
                    title="Новый чат"
                  >
                    <FaPlus size={14} />
                  </button>
                  <button
                    onClick={() => setShowAgentMode(!showAgentMode)}
                    className={`p-2 rounded-full transition-colors ${
                      showAgentMode 
                        ? 'bg-white/20 text-white' 
                        : 'bg-emerald-500/30 text-white'
                    }`}
                    title={showAgentMode ? "Переключить на FAQ" : "Переключить на агента"}
                  >
                    {showAgentMode ? <FaRobot size={14} /> : <FaBook size={14} />}
                  </button>
                  <button
                    onClick={handleReset}
                    className="text-white/80 hover:text-white p-2 rounded-full hover:bg-white/10 transition-colors"
                    title={showAgentMode ? "Сбросить агента" : "Очистить чат"}
                  >
                    <MdRefresh size={16} />
                  </button>
                  <button
                    onClick={() => setIsMaximized(!isMaximized)}
                    className="text-white/80 hover:text-white p-2 rounded-full hover:bg-white/10 transition-colors"
                    title={isMaximized ? "Свернуть" : "На весь экран"}
                  >
                    {isMaximized ? <FaCompress size={14} /> : <FaExpand size={14} />}
                  </button>
                  <button
                    onClick={() => setIsOpen(false)}
                    className="text-white/80 hover:text-white p-2 rounded-full hover:bg-white/10 transition-colors"
                    title="Закрыть"
                  >
                    <MdClose size={18} />
                  </button>
                </div>
              </div>

              {/* Основное содержимое */}
              <div className="flex flex-1 overflow-hidden">
                {/* История чатов */}
                {showHistory && (
                  <motion.div
                    className="w-64 bg-gray-800/80 border-r border-gray-700/50 overflow-y-auto p-4"
                    initial={{ x: -100, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    exit={{ x: -100, opacity: 0 }}
                  >
                    <div className="flex items-center justify-between mb-4">
                      <h4 className="text-white font-semibold">История чатов</h4>
                      <button
                        onClick={() => setShowHistory(false)}
                        className="text-gray-400 hover:text-white"
                      >
                        <MdClose size={18} />
                      </button>
                    </div>
                    <div className="space-y-2">
                      {chatSessions.map((chat) => (
                        <button
                          key={chat.id}
                          onClick={() => switchChat(chat.id)}
                          className={`w-full text-left p-3 text-sm rounded-lg transition-all ${
                            currentChatId === chat.id
                              ? showAgentMode
                                ? 'bg-purple-500/20 text-white border border-purple-500/30'
                                : 'bg-emerald-500/20 text-white border border-emerald-500/30'
                              : 'bg-gray-700/50 hover:bg-gray-700 text-gray-200'
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <div className="font-medium truncate">{chat.title}</div>
                            <div className={`text-xs px-1.5 py-0.5 rounded ${
                              chat.mode === 'agent' 
                                ? 'bg-purple-500/30 text-purple-200' 
                                : 'bg-emerald-500/30 text-emerald-200'
                            }`}>
                              {chat.mode === 'agent' ? 'AI' : 'FAQ'}
                            </div>
                          </div>
                          <div className="text-xs text-gray-400 mt-1">
                            {new Date(chat.createdAt).toLocaleDateString()} • {chat.messages.length} сообщ.
                          </div>
                        </button>
                      ))}
                    </div>
                  </motion.div>
                )}

                {/* Боковая панель с FAQ */}
                {isMaximized && !showHistory && (
                  <div className="w-64 bg-gray-800/50 border-r border-gray-700/50 overflow-y-auto p-4">
                    <h4 className="text-white font-semibold mb-4">Частые вопросы</h4>
                    <div className="space-y-2">
                      {questions.map((q, i) => (
                        <button
                          key={i}
                          onClick={() => handleSendMessage(q.ru)}
                          className="w-full text-left p-3 text-sm bg-gray-700/50 hover:bg-gray-700 rounded-lg transition-colors text-gray-200"
                        >
                          <div className="font-medium">{q.ru}</div>
                          <div className="text-xs text-gray-400 mt-1">{q.kz}</div>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                <div className="flex-1 flex flex-col">
                  {/* Заголовок текущего чата */}
                  {currentChatId !== 'current' && (
                    <div className="px-4 py-2 bg-gray-800/30 border-b border-gray-700/50">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <MdChat className="text-gray-400" size={16} />
                          <span className="text-sm text-white truncate">
                            {chatSessions.find(c => c.id === currentChatId)?.title}
                          </span>
                        </div>
                        <button
                          onClick={createNewChat}
                          className="text-xs text-blue-400 hover:text-blue-300"
                        >
                          + Новый чат
                        </button>
                      </div>
                    </div>
                  )}

                  {/* История сообщений */}
                  <div className="flex-1 p-4 overflow-y-auto scrollbar-thin scrollbar-thumb-gray-600 scrollbar-track-transparent">
                    {messages.length === 0 ? (
                      <div className="h-full flex flex-col items-center justify-center text-center p-6">
                        <div className={`p-6 rounded-full mb-4 ${
                          showAgentMode
                            ? 'bg-gradient-to-r from-purple-500/20 via-pink-500/20 to-rose-500/20'
                            : 'bg-gradient-to-r from-emerald-500/20 via-teal-500/20 to-cyan-500/20'
                        }`}>
                          <PhoenixIcon size={50} />
                        </div>
                        <h3 className="text-xl font-semibold text-white mb-2">
                          {showAgentMode ? "Привет! Я AI-агент TALFLAIR" : "Добро пожаловать в FAQ базу"}
                        </h3>
                        <p className="text-gray-400 mb-6">
                          {showAgentMode 
                            ? "Я помогу вам с персонализированным учебным планом" 
                            : "Здесь вы найдете ответы на частые вопросы"}
                        </p>
                        
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full max-w-md mb-6">
                          {questions.slice(0, 4).map((q, i) => (
                            <button
                              key={i}
                              onClick={() => handleSendMessage(q.ru)}
                              className="text-sm bg-gray-700/50 hover:bg-gray-700 text-gray-200 px-3 py-2 rounded-lg transition-colors"
                            >
                              {q.ru}
                            </button>
                          ))}
                        </div>
                        
                        <div className="flex items-center gap-4">
                          <button
                            onClick={createNewChat}
                            className="px-4 py-2 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-lg font-medium flex items-center gap-2 hover:opacity-90 transition-opacity"
                          >
                            <FaPlus />
                            Начать новый диалог
                          </button>
                          <button
                            onClick={() => setShowHistory(true)}
                            className="px-4 py-2 bg-gray-700 text-gray-200 rounded-lg font-medium flex items-center gap-2 hover:bg-gray-600 transition-colors"
                          >
                            <FaHistory />
                            История
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div className="space-y-4">
                        {messages.map((msg, index) => renderMessage(msg, index))}
                        {isLoading && (
                          <motion.div 
                            className="flex justify-start"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                          >
                            <div className="max-w-[80%] flex items-start gap-2">
                              <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
                                showAgentMode
                                  ? 'bg-gradient-to-r from-purple-500 to-pink-500'
                                  : 'bg-gradient-to-r from-emerald-500 to-teal-400'
                              }`}>
                                {showAgentMode ? (
                                  <FaRobot className="w-4 h-4 text-white" />
                                ) : (
                                  <FaBook className="w-4 h-4 text-white" />
                                )}
                              </div>
                              <div className={`p-3 rounded-2xl rounded-bl-none border ${
                                showAgentMode
                                  ? 'bg-gradient-to-r from-gray-700 to-gray-800 border-gray-600'
                                  : 'bg-gradient-to-r from-emerald-500/20 to-teal-500/20 border-emerald-500/30'
                              }`}>
                                <div className="flex items-center gap-2">
                                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-pulse" />
                                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-pulse delay-150" />
                                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-pulse delay-300" />
                                </div>
                              </div>
                            </div>
                          </motion.div>
                        )}
                        <div ref={chatEndRef} />
                      </div>
                    )}
                  </div>

                  {/* Ввод сообщения */}
                  <div className={`p-4 border-t ${
                    showAgentMode ? 'border-gray-700/50 bg-gray-900/50' : 'border-emerald-500/10 bg-emerald-900/10'
                  } relative`}>
                    <div className="flex items-end gap-2">
                      {!isMaximized && !showHistory && (
                        <button
                          onClick={() => setShowQuestions(!showQuestions)}
                          className={`p-3 rounded-full shadow-lg transition ${
                            showAgentMode 
                              ? 'bg-gray-800 hover:bg-gray-700' 
                              : 'bg-emerald-800/50 hover:bg-emerald-700/50'
                          }`}
                          aria-label="Частые вопросы"
                        >
                          <FaBars size={20} className="text-white" />
                        </button>
                      )}

                      <div className="flex-1 relative">
                        <input
                          ref={inputRef}
                          type="text"
                          value={message}
                          onChange={(e) => setMessage(e.target.value)}
                          onKeyPress={(e) => e.key === 'Enter' && !isLoading && handleSendMessage()}
                          placeholder={
                            showAgentMode 
                              ? "Задайте вопрос AI-агенту..." 
                              : "Напишите вопрос для поиска в FAQ..."
                          }
                          disabled={isLoading}
                          className={`w-full text-white px-4 py-3 rounded-xl focus:outline-none focus:ring-2 border pr-12 disabled:opacity-50 ${
                            showAgentMode
                              ? 'bg-gray-800/70 focus:ring-purple-500/50 border-gray-700/50'
                              : 'bg-emerald-800/30 focus:ring-emerald-500/50 border-emerald-500/20'
                          }`}
                        />
                        {message && (
                          <button
                            onClick={() => setMessage('')}
                            className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-300"
                          >
                            <MdClose size={18} />
                          </button>
                        )}
                      </div>

                      <button
                        onClick={() => handleSendMessage()}
                        disabled={!message.trim() || isLoading}
                        className={`p-3 rounded-xl flex items-center justify-center ${
                          message.trim() && !isLoading
                            ? showAgentMode
                              ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white hover:opacity-90'
                              : 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white hover:opacity-90'
                            : showAgentMode
                              ? 'bg-gray-700 text-gray-500 cursor-not-allowed'
                              : 'bg-emerald-800/50 text-emerald-500/50 cursor-not-allowed'
                        }`}
                        aria-label="Send message"
                      >
                        {isLoading ? (
                          <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        ) : (
                          <FaPaperPlane size={20} />
                        )}
                      </button>
                    </div>

                    {/* Всплывающие вопросы */}
                    <AnimatePresence>
                      {showQuestions && (
                        <motion.div
                          className={`absolute left-4 bottom-24 w-64 rounded-lg shadow-xl overflow-hidden z-20 ${
                            showAgentMode ? 'bg-gray-800' : 'bg-emerald-900'
                          }`}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 20 }}
                          transition={{ duration: 0.2 }}
                        >
                          <div className="max-h-64 overflow-y-auto p-2">
                            {questions.map((q, i) => (
                              <button
                                key={i}
                                onClick={() => {
                                  handleSendMessage(q.ru);
                                  setShowQuestions(false);
                                }}
                                className={`w-full text-left p-3 text-sm rounded-lg transition-colors text-gray-200 mb-1 ${
                                  showAgentMode
                                    ? 'bg-gray-700/50 hover:bg-gray-700'
                                    : 'bg-emerald-800/50 hover:bg-emerald-800'
                                }`}
                              >
                                {q.ru}
                              </button>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                    
                    <div className="flex items-center justify-between mt-3">
                      <div className="flex items-center gap-3">
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => setShowHistory(true)}
                            className="text-xs text-gray-400 hover:text-gray-300 transition-colors flex items-center gap-1"
                          >
                            <FaHistory size={10} />
                            {chatSessions.length} чатов
                          </button>
                          <button
                            onClick={createNewChat}
                            className="text-xs text-blue-400 hover:text-blue-300 transition-colors flex items-center gap-1"
                          >
                            <FaPlus size={10} />
                            Новый
                          </button>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className={`text-xs px-2 py-1 rounded ${
                          showAgentMode
                            ? 'bg-purple-500/20 text-purple-300'
                            : 'bg-emerald-500/20 text-emerald-300'
                        }`}>
                          {showAgentMode ? '🤖 AI Режим' : '📚 FAQ Режим'}
                        </div>
                        <button
                          onClick={() => setShowAgentMode(!showAgentMode)}
                          className="text-xs text-blue-400 hover:text-blue-300 transition-colors"
                        >
                          {showAgentMode ? "Перейти к FAQ" : "Включить AI"}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default AIAssistant;