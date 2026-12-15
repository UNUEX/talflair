// platform/components/ChatSidebar.tsx
import React, { useState, useRef, useEffect } from "react";
import { FiX, FiSend, FiImage, FiSmile, FiPaperclip } from "react-icons/fi";

interface Contact {
  id: number;
  name: string;
  avatar: string;
  isOnline: boolean;
  lastSeen?: string;
  status?: string;
  unreadMessages?: number;
}

interface Message {
  id: number;
  text: string;
  sender: 'me' | 'them';
  time: string;
  read: boolean;
}

interface ChatSidebarProps {
  contact: Contact;
  onClose: () => void;
}

const ChatSidebar: React.FC<ChatSidebarProps> = ({ contact, onClose }) => {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState<Message[]>([
    { id: 1, text: "Hey there! How are you doing?", sender: 'them', time: '10:30 AM', read: true },
    { id: 2, text: "I'm good! Just working on some projects. How about you?", sender: 'me', time: '10:32 AM', read: true },
    { id: 3, text: "Nice! I'm also busy with work. Want to catch up this weekend?", sender: 'them', time: '10:33 AM', read: true },
    { id: 4, text: "Sure! Saturday afternoon works for me.", sender: 'me', time: '10:35 AM', read: true },
    { id: 5, text: "Perfect! Let's meet at the usual cafe at 2 PM?", sender: 'them', time: '10:36 AM', read: false },
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const sendMessage = () => {
    if (!message.trim()) return;

    const newMessage: Message = {
      id: messages.length + 1,
      text: message,
      sender: 'me',
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      read: false
    };

    setMessages([...messages, newMessage]);
    setMessage("");

    // Simulate typing indicator
    setIsTyping(true);
    setTimeout(() => {
      const reply: Message = {
        id: messages.length + 2,
        text: "Got it! Looking forward to it.",
        sender: 'them',
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        read: false
      };
      setMessages(prev => [...prev, reply]);
      setIsTyping(false);
    }, 1500);
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  return (
    <aside className="hidden lg:flex flex-col fixed top-16 h-[calc(100vh-4rem)] w-96 bg-white dark:bg-gray-900 border-l border-gray-200 dark:border-gray-700 shadow-xl z-30">
      {/* Заголовок чата */}
      <div className="flex-shrink-0 h-16 border-b border-gray-200 dark:border-gray-700 flex items-center justify-between px-4">
        <div className="flex items-center gap-3">
          <div className="relative">
            <div className="w-10 h-10 rounded-full overflow-hidden">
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
              <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white dark:border-gray-900 rounded-full" />
            )}
          </div>
          <div>
            <h3 className="font-semibold text-gray-900 dark:text-gray-100">{contact.name}</h3>
            <p className="text-xs text-gray-500 dark:text-gray-400">
              {contact.isOnline ? 'Online' : contact.lastSeen}
            </p>
          </div>
        </div>
        <button
          onClick={onClose}
          className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors"
        >
          <FiX size={20} className="text-gray-500 dark:text-gray-400" />
        </button>
      </div>

      {/* История сообщений */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-gradient-to-b from-gray-50 to-white dark:from-gray-800 dark:to-gray-900">
        <div className="text-center my-4">
          <span className="px-3 py-1 bg-gray-100 dark:bg-gray-800 text-xs text-gray-500 dark:text-gray-400 rounded-full">
            Today
          </span>
        </div>

        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex ${msg.sender === 'me' ? 'justify-end' : 'justify-start'}`}
          >
            <div className="max-w-xs">
              <div className={`px-3 py-2 rounded-xl ${
                msg.sender === 'me'
                  ? 'bg-indigo-500 text-white rounded-br-md'
                  : 'bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-gray-100 rounded-bl-md'
              }`}>
                <p className="text-sm">{msg.text}</p>
                <div className="flex items-center justify-end gap-1 mt-1">
                  <span className={`text-xs ${
                    msg.sender === 'me' 
                      ? 'text-indigo-200' 
                      : 'text-gray-500 dark:text-gray-400'
                  }`}>
                    {msg.time}
                  </span>
                  {msg.sender === 'me' && (
                    <span className="text-xs text-indigo-200">
                      {msg.read ? '✓✓' : '✓'}
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}

        {/* Typing Indicator */}
        {isTyping && (
          <div className="flex justify-start">
            <div className="px-3 py-2 rounded-xl bg-gray-100 dark:bg-gray-800">
              <div className="flex gap-1">
                <div className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce" />
                <div className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                <div className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
              </div>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Поле ввода сообщения */}
      <div className="flex-shrink-0 border-t border-gray-200 dark:border-gray-700 p-3 bg-white dark:bg-gray-900">
        <div className="flex items-center gap-2">
          <button className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors">
            <FiPaperclip size={18} className="text-gray-500 dark:text-gray-400" />
          </button>
          <button className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors">
            <FiImage size={18} className="text-gray-500 dark:text-gray-400" />
          </button>
          <div className="flex-1 relative">
            <input
              type="text"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Type a message..."
              className="w-full px-4 py-2.5 bg-gray-100 dark:bg-gray-800 border-none rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:focus:ring-indigo-400"
            />
            <button className="absolute right-2 top-1/2 transform -translate-y-1/2 p-1 hover:bg-gray-200 dark:hover:bg-gray-700 rounded-full">
              <FiSmile size={18} className="text-gray-500 dark:text-gray-400" />
            </button>
          </div>
          <button
            onClick={sendMessage}
            disabled={!message.trim()}
            className={`p-2.5 rounded-full transition-colors ${
              message.trim()
                ? 'bg-indigo-500 text-white hover:bg-indigo-600'
                : 'bg-gray-200 dark:bg-gray-800 text-gray-400 cursor-not-allowed'
            }`}
          >
            <FiSend size={18} />
          </button>
        </div>
      </div>
    </aside>
  );
};

export default ChatSidebar;