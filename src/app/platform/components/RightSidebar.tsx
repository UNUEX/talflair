// platform/components/RightSidebar.tsx
import React, { useState } from "react";
import { motion } from "framer-motion";
import { FiSearch, FiMoreVertical, FiMessageSquare, FiVideo, FiUserPlus, FiFilter, FiCheck, FiX } from "react-icons/fi";

interface Contact {
  id: number;
  name: string;
  avatar: string;
  isOnline: boolean;
  lastSeen?: string;
  status?: string;
  unreadMessages?: number;
}

interface RightSidebarProps {
  collapsed: boolean;
  setCollapsed: (collapsed: boolean) => void;
}

// Mock данные для контактов с расширенной информацией
const mockContacts: Contact[] = [
  { 
    id: 1, 
    name: "Anna Smith", 
    avatar: "/img/user.jpg", 
    isOnline: true, 
    lastSeen: "2 min ago",
    status: "Available",
    unreadMessages: 3
  },
  { 
    id: 2, 
    name: "John Doe", 
    avatar: "/img/robert.jpg", 
    isOnline: true, 
    lastSeen: "Online",
    status: "Working remotely"
  },
  { 
    id: 3, 
    name: "Emma Stone", 
    avatar: "/img/contact.png", 
    isOnline: false, 
    lastSeen: "2 hours ago",
    status: "In a meeting"
  },
  { 
    id: 4, 
    name: "Mike Johnson", 
    avatar: "/img/aut2.png", 
    isOnline: true, 
    lastSeen: "Online",
    status: "Available for chat",
    unreadMessages: 1
  },
  { 
    id: 5, 
    name: "Sarah Wilson", 
    avatar: "/avatars/emma.jpg", 
    isOnline: false, 
    lastSeen: "Yesterday",
    status: "On vacation"
  },
  { 
    id: 6, 
    name: "David Brown", 
    avatar: "/avatars/john.jpg", 
    isOnline: true, 
    lastSeen: "Online",
    status: "Active now"
  },
  { 
    id: 7, 
    name: "Lisa Taylor", 
    avatar: "/img/contact.png", 
    isOnline: true, 
    lastSeen: "5 min ago",
    status: "Working"
  },
  { 
    id: 8, 
    name: "Robert Chen", 
    avatar: "/img/user.jpg", 
    isOnline: false, 
    lastSeen: "3 days ago",
    status: "Offline"
  },
    { 
    id: 9, 
    name: "Robert Chen", 
    avatar: "/img/user.jpg", 
    isOnline: false, 
    lastSeen: "3 days ago",
    status: "Offline"
  },
];

const RightSidebar: React.FC<RightSidebarProps> = ({ collapsed, setCollapsed }) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState<"all" | "online" | "recent">("all");
  const [selectedContacts, setSelectedContacts] = useState<number[]>([]);
  const [activeChatContact, setActiveChatContact] = useState<Contact | null>(null);

  // Фильтрация контактов
  const filteredContacts = mockContacts.filter(contact => {
    // Поиск по имени
    const matchesSearch = contact.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         contact.status?.toLowerCase().includes(searchQuery.toLowerCase());
    
    // Фильтрация по статусу
    if (activeFilter === "online") return matchesSearch && contact.isOnline;
    if (activeFilter === "recent") {
      const recentlyActive = contact.lastSeen?.includes("min") || 
                            contact.lastSeen?.includes("hour") || 
                            contact.lastSeen === "Online";
      return matchesSearch && recentlyActive;
    }
    
    return matchesSearch;
  });

  // Обработчик выбора контакта
  const toggleContactSelection = (id: number) => {
    setSelectedContacts(prev => 
      prev.includes(id) 
        ? prev.filter(contactId => contactId !== id)
        : [...prev, id]
    );
  };

  // Обработчик открытия чата с контактом
  const openChatWithContact = (contact: Contact) => {
    setActiveChatContact(contact);
  };

  // Обработчик закрытия чата
  const closeChat = () => {
    setActiveChatContact(null);
  };

  // Свернутый режим
  if (collapsed) {
    return (
      <aside className="hidden lg:flex flex-col fixed right-0 top-16 h-[calc(100vh-4rem)] w-16 bg-white dark:bg-gray-900 border-l border-gray-100 dark:border-gray-800 shadow-sm z-30">
        <div className="p-4 border-b border-gray-100 dark:border-gray-800 flex items-center justify-center">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-pink-500 to-orange-500 flex items-center justify-center text-white font-bold text-sm">
            W
          </div>
        </div>
        
        <div className="flex-1 py-4 px-1 space-y-4 overflow-y-auto flex flex-col items-center">
          {mockContacts.slice(0, 9).map((contact) => (
            <div 
              key={contact.id} 
              className="relative group cursor-pointer"
              title={`${contact.name} ${contact.isOnline ? '(Online)' : '(Offline)'}`}
              onClick={() => openChatWithContact(contact)}
            >
              <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-transparent group-hover:border-indigo-400 transition-all duration-200">
                <img 
                  src={contact.avatar} 
                  alt={contact.name}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = "/avatars/default.jpg";
                  }}
                />
              </div>
              
              {contact.isOnline && (
                <div className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 rounded-full border border-white dark:border-gray-900"></div>
              )}
              
              {contact.unreadMessages && (
                <div className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 text-white text-[10px] rounded-full flex items-center justify-center">
                  {contact.unreadMessages}
                </div>
              )}
              
              <div className="absolute right-full mr-2 top-1/2 -translate-y-1/2 px-2 py-1.5 bg-gray-900 text-white text-xs rounded-md opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap shadow-lg z-50">
                {contact.name}
                {contact.isOnline && (
                  <span className="block text-[10px] text-green-400 mt-0.5">Online</span>
                )}
              </div>
            </div>
          ))}
          
          <div className="relative group mt-2">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-800 dark:to-gray-700 flex items-center justify-center text-gray-500 dark:text-gray-400 text-xs hover:from-gray-200 hover:to-gray-300 dark:hover:from-gray-700 dark:hover:to-gray-600 transition-all cursor-pointer">
              +{Math.max(0, mockContacts.length - 6)}
            </div>
            
            <div className="absolute right-full mr-2 top-1/2 -translate-y-1/2 px-2 py-1.5 bg-gray-900 text-white text-xs rounded-md opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap shadow-lg z-50">
              Все контакты
            </div>
          </div>
        </div>
        
        <div className="p-3 border-t border-gray-100 dark:border-gray-800">
          <button
            onClick={() => setCollapsed(false)}
            className="w-9 h-9 flex items-center justify-center rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-500 dark:text-gray-400 mx-auto transition-colors"
            title="Развернуть"
          >
            <span className="transform -rotate-90 text-sm">‹</span>
          </button>
        </div>
      </aside>
    );
  }

  // Развернутый режим - УЛУЧШЕННАЯ ВЕРСИЯ
  return (
    <>
      <aside className="hidden lg:flex flex-col fixed right-0 top-16 h-[calc(100vh-4rem)] w-80 bg-white dark:bg-gray-900 border-l border-gray-100 dark:border-gray-800 shadow-sm z-30 overflow-hidden">
        {/* Заголовок с поиском */}
        <div className="flex-shrink-0">
          <div className="p-5 border-b border-gray-100 dark:border-gray-800 flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-pink-500 to-orange-500 flex items-center justify-center text-white font-bold shadow-md">
                <FiMessageSquare size={18} />
              </div>
              <div>
                <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Contacts</h2>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  {filteredContacts.length} {filteredContacts.length === 1 ? 'contact' : 'contacts'}
                </p>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              {selectedContacts.length > 0 && (
                <motion.button
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-500 dark:text-gray-400"
                  onClick={() => setSelectedContacts([])}
                >
                  <FiX size={16} />
                </motion.button>
              )}
              <button
                onClick={() => setCollapsed(true)}
                className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-500 dark:text-gray-400 transition-colors"
                title="Свернуть"
              >
                <span className="transform rotate-90">‹</span>
              </button>
            </div>
          </div>

          {/* Поиск и фильтры */}
          <div className="p-4 border-b border-gray-100 dark:border-gray-800 space-y-3">
            <div className="relative">
              <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 dark:text-gray-500" size={16} />
              <input
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search contacts..."
                className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-gray-100 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:focus:ring-indigo-400 text-sm"
              />
            </div>
            
            <div className="flex items-center justify-between">
              <div className="flex space-x-1">
                {["all", "online", "recent"].map((filter) => (
                  <button
                    key={filter}
                    onClick={() => setActiveFilter(filter as any)}
                    className={`px-3 py-1.5 rounded-full text-xs transition-all ${
                      activeFilter === filter
                        ? "bg-indigo-500 text-white"
                        : "bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700"
                    }`}
                  >
                    {filter === "all" ? "All" : filter === "online" ? "Online" : "Recent"}
                  </button>
                ))}
              </div>
              <button className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-500 dark:text-gray-400">
                <FiFilter size={16} />
              </button>
            </div>
          </div>

          {/* Быстрые действия при выборе */}
          {selectedContacts.length > 0 && (
            <motion.div 
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-3 border-b border-gray-100 dark:border-gray-800 bg-indigo-50 dark:bg-indigo-900/20"
            >
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  {selectedContacts.length} selected
                </span>
                <div className="flex space-x-2">
                  <button 
                    className="p-1.5 rounded-lg bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-600 dark:text-gray-400"
                    onClick={() => {
                      const firstContact = mockContacts.find(c => selectedContacts.includes(c.id));
                      if (firstContact) openChatWithContact(firstContact);
                    }}
                  >
                    <FiMessageSquare size={16} />
                  </button>
                  <button className="p-1.5 rounded-lg bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-600 dark:text-gray-400">
                    <FiVideo size={16} />
                  </button>
                  <button className="p-1.5 rounded-lg bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-600 dark:text-gray-400">
                    <FiUserPlus size={16} />
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </div>

        {/* Список контактов */}
        <div className="flex-1 overflow-y-auto">
          <div className="divide-y divide-gray-100 dark:divide-gray-800">
            {filteredContacts.length > 0 ? (
              filteredContacts.map((contact) => (
                <motion.div
                  key={contact.id}
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  className={`p-3 hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors cursor-pointer group ${
                    selectedContacts.includes(contact.id) ? 'bg-indigo-50 dark:bg-indigo-900/20' : ''
                  }`}
                  onClick={() => openChatWithContact(contact)}
                >
                  <div className="flex items-center space-x-3">
                    {/* Аватар с селектором */}
                    <div className="relative">
                      <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-transparent group-hover:border-indigo-400 transition-all">
                        <img
                          src={contact.avatar}
                          alt={contact.name}
                          className="w-full h-full object-cover"
                          onError={(e) => {
                            (e.target as HTMLImageElement).src = "/avatars/default.jpg";
                          }}
                        />
                      </div>
                      
                      {/* Индикатор онлайн статуса */}
                      <div className={`absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-white dark:border-gray-800 ${
                        contact.isOnline ? 'bg-green-500' : 'bg-gray-400'
                      }`} />
                      
                      {/* Чекбокс селектора */}
                      <div className={`absolute top-0 left-0 w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all ${
                        selectedContacts.includes(contact.id)
                          ? 'bg-indigo-500 border-indigo-500'
                          : 'bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-600 opacity-0 group-hover:opacity-100'
                      }`}
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleContactSelection(contact.id);
                      }}>
                        {selectedContacts.includes(contact.id) && (
                          <FiCheck size={12} className="text-white" />
                        )}
                      </div>
                    </div>

                    {/* Информация о контакте */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <div className="font-medium text-gray-900 dark:text-gray-100 truncate">
                          {contact.name}
                        </div>
                        {contact.unreadMessages && (
                          <div className="w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
                            {contact.unreadMessages}
                          </div>
                        )}
                      </div>
                      
                      <div className="flex items-center space-x-2 mt-1">
                        <div className={`text-xs ${
                          contact.isOnline ? 'text-green-600 dark:text-green-400' : 'text-gray-500 dark:text-gray-400'
                        }`}>
                          {contact.isOnline ? 'Online' : contact.lastSeen}
                        </div>
                        <div className="w-1 h-1 rounded-full bg-gray-300 dark:bg-gray-600"></div>
                        <div className="text-xs text-gray-500 dark:text-gray-400 truncate max-w-[120px]">
                          {contact.status}
                        </div>
                      </div>
                    </div>

                    {/* Кнопки действий */}
                    <div className="flex items-center space-x-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button 
                        className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-500 dark:text-gray-400"
                        onClick={(e) => {
                          e.stopPropagation();
                          openChatWithContact(contact);
                        }}
                      >
                        <FiMessageSquare size={16} />
                      </button>
                      <button 
                        className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-500 dark:text-gray-400"
                        onClick={(e) => {
                          e.stopPropagation();
                          // Действие для звонка
                        }}
                      >
                        <FiVideo size={16} />
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))
            ) : (
              <div className="p-8 text-center">
                <div className="w-16 h-16 mx-auto rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center mb-4">
                  <FiSearch className="text-gray-400 dark:text-gray-500" size={24} />
                </div>
                <p className="text-gray-500 dark:text-gray-400">No contacts found</p>
                <p className="text-sm text-gray-400 dark:text-gray-500 mt-1">
                  Try a different search or filter
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Информация и кнопка добавления */}
        <div className="flex-shrink-0 border-t border-gray-100 dark:border-gray-800">
          <div className="p-4 flex items-center justify-between">
            <div className="text-xs text-gray-500 dark:text-gray-400">
              <p>{mockContacts.filter(c => c.isOnline).length} online</p>
              <p>© 2024 TalFlair</p>
            </div>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="p-2.5 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 text-white hover:opacity-90 transition-opacity"
              title="Add new contact"
            >
              <FiUserPlus size={18} />
            </motion.button>
          </div>
        </div>
      </aside>

      {/* Окно чата */}
      {activeChatContact && (
        <div className="fixed right-80 top-16 h-[calc(100vh-4rem)] w-96 bg-white dark:bg-gray-900 border-l border-gray-200 dark:border-gray-700 shadow-xl z-40">
          {/* Заголовок чата */}
          <div className="h-16 border-b border-gray-200 dark:border-gray-700 flex items-center justify-between px-4 bg-white dark:bg-gray-900">
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="w-10 h-10 rounded-full overflow-hidden">
                  <img 
                    src={activeChatContact.avatar} 
                    alt={activeChatContact.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                {activeChatContact.isOnline && (
                  <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white dark:border-gray-900 rounded-full" />
                )}
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 dark:text-gray-100">{activeChatContact.name}</h3>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  {activeChatContact.isOnline ? 'Online' : activeChatContact.lastSeen}
                </p>
              </div>
            </div>
            <button
              onClick={closeChat}
              className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg"
            >
              <FiX size={18} className="text-gray-500 dark:text-gray-400" />
            </button>
          </div>

          {/* История сообщений */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            <div className="text-center my-4">
              <span className="px-3 py-1 bg-gray-100 dark:bg-gray-800 text-xs text-gray-500 dark:text-gray-400 rounded-full">
                Today
              </span>
            </div>

            {/* Примеры сообщений */}
            <div className="flex justify-start">
              <div className="max-w-xs bg-gray-100 dark:bg-gray-800 rounded-xl p-3 rounded-bl-none">
                <p className="text-sm text-gray-900 dark:text-gray-100">Hey there! How are you?</p>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 text-right">10:30 AM</p>
              </div>
            </div>

            <div className="flex justify-end">
              <div className="max-w-xs bg-indigo-500 text-white rounded-xl p-3 rounded-br-none">
                <p className="text-sm">I'm good! How about you?</p>
                <p className="text-xs text-indigo-200 mt-1 text-right">10:32 AM ✓✓</p>
              </div>
            </div>
          </div>

          {/* Поле ввода сообщения */}
          <div className="border-t border-gray-200 dark:border-gray-700 p-3">
            <div className="flex items-center gap-2">
              <input
                type="text"
                placeholder="Type a message..."
                className="flex-1 px-4 py-2.5 bg-gray-100 dark:bg-gray-800 border-none rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
              <button className="p-2.5 bg-indigo-500 text-white rounded-full hover:bg-indigo-600 transition-colors">
                <FiMessageSquare size={18} />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default RightSidebar;