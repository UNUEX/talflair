// platform/components/components/ChatWindow.tsx
import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { FiSend } from "react-icons/fi";
import { toast } from "react-hot-toast";

interface Chat {
  id: string;
  user: { name: string; avatar?: string; isOnline: boolean };
  lastMessage: string;
  lastMessageTime: number;
}

interface Profile {
  name: string;
  avatar?: string;
}

interface Message {
  id: string;
  from: string;
  text: string;
  createdAt: number;
  attachment?: string | null;
}

interface ChatWindowProps {
  chatId: string;
  chats: Chat[];
  profile: Profile;
}

function id() {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 9)}`;
}

const ChatWindow: React.FC<ChatWindowProps> = ({ chatId, chats, profile }) => {
  const chat = chats.find((c) => c.id === chatId);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: id(),
      from: "Jacob Jones",
      text: "Morning everyone! Can anyone tell me what do you think about my design?",
      createdAt: Date.now() - 1000 * 60 * 60 * 2,
    },
    {
      id: id(),
      from: "Dianne Russell",
      text: "This design is so beautiful. Just work with color palette a bit more, thanks",
      createdAt: Date.now() - 1000 * 60 * 60 * 1,
    },
    {
      id: id(),
      from: "Theresa Webb",
      text: "@Cody and @Esther what do you think about this?",
      createdAt: Date.now() - 1000 * 60 * 30,
      attachment: "/img/design-preview.png"
    }
  ]);
  
  const [newMessage, setNewMessage] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = async () => {
    if (!newMessage.trim()) return;
    const message: Message = {
      id: id(),
      from: profile.name,
      text: newMessage.trim(),
      createdAt: Date.now(),
    };
    setMessages((prev) => [...prev, message]);
    setNewMessage("");
    toast.success("Message sent!");
  };

  return (
    <div className="flex flex-col h-full">
      {/* Заголовок чата */}
      {chat && (
        <div className="border-b border-gray-200 dark:border-gray-700 p-4 flex items-center space-x-3">
          <div className="w-10 h-10 rounded-full overflow-hidden relative">
            <img src={chat.user.avatar || "/avatars/default.jpg"} alt="Avatar" className="w-full h-full object-cover" />
            {chat.user.isOnline && (
              <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-white dark:border-gray-800" />
            )}
          </div>
          <div>
            <div className="text-base font-semibold text-gray-900 dark:text-gray-100">{chat.user.name}</div>
            <div className="text-sm text-gray-500 dark:text-gray-400">{chat.user.isOnline ? "Online" : "Offline"}</div>
          </div>
        </div>
      )}
      
      {/* Сообщения */}
      <div className="flex-1 p-4 overflow-y-auto space-y-4">
        {messages.map((message) => (
          <motion.div
            key={message.id}
            className={`flex ${message.from === profile.name ? "justify-end" : "justify-start"}`}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2 }}
          >
            <div
              className={`max-w-md p-4 rounded-lg ${
                message.from === profile.name 
                  ? "bg-indigo-500 text-white" 
                  : "bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-gray-100"
              }`}
            >
              <div className="text-sm mb-1 font-medium">{message.from}</div>
              <div className="text-base">{message.text}</div>
              {message.attachment && (
                <img 
                  src={message.attachment} 
                  alt="Attachment" 
                  className="mt-2 rounded-lg object-cover max-w-full"
                />
              )}
              <div className="text-xs text-gray-300 dark:text-gray-400 mt-2 text-right">
                {new Date(message.createdAt).toLocaleTimeString()}
              </div>
            </div>
          </motion.div>
        ))}
        <div ref={messagesEndRef} />
      </div>
      
      {/* Поле ввода сообщения */}
      <div className="border-t border-gray-200 dark:border-gray-700 p-4">
        <div className="flex items-center space-x-3">
          <input
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            placeholder="Type something..."
            className="flex-1 p-3 rounded-lg bg-gray-100 dark:bg-gray-700 border border-gray-200 dark:border-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:focus:ring-indigo-400"
            onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
          />
          <motion.button
            onClick={sendMessage}
            className="px-4 py-2 rounded-lg bg-indigo-500 text-white hover:bg-indigo-600"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <FiSend size={20} />
          </motion.button>
        </div>
      </div>
    </div>
  );
};

export default ChatWindow;