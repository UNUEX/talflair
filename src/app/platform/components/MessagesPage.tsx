import React, { useState, useRef, useEffect, KeyboardEvent, MouseEvent } from 'react';
import { 
  Search, MoreVertical, Send, Smile, Image, Plus, 
  Phone, Video, UserPlus, Pin, Archive, Trash2,
  Check, CheckCheck, MoreHorizontal, Paperclip,
  Calendar, MapPin, Link as LinkIcon, Camera, Settings,
  Star, Users, FileText, Music, Video as VideoIcon, Download
} from 'lucide-react';

// Type definitions
interface Message {
  id: number;
  sender: 'me' | 'them';
  text: string;
  time: string;
  read: boolean;
}

interface Conversation {
  id: number;
  name: string;
  avatar: string;
  lastMessage: string;
  time: string;
  unread: number;
  online: boolean;
  muted?: boolean;
  pinned?: boolean;
  isGroup?: boolean;
  members?: number;
}

interface UserProfile {
  id: number;
  name: string;
  username: string;
  avatar: string;
  bio: string;
  location?: string;
  website?: string;
  joinedDate: string;
  postsCount: number;
  followersCount: number;
  followingCount: number;
  isFollowing: boolean;
  isVerified: boolean;
}

interface MessagesPageProps {
  activeChat: string | null;
  setActiveChat: (chatId: string | null) => void;
  chats: any[];
  profile: { name: string; avatar?: string };
  isDarkMode?: boolean; // Add dark mode prop
}

export default function MessagesPage({ activeChat, setActiveChat, chats, profile, isDarkMode = false }: MessagesPageProps) {
  const [selectedChat, setSelectedChat] = useState<number>(0);
  const [message, setMessage] = useState<string>('');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [messages, setMessages] = useState<Message[]>([
    { id: 1, sender: 'them', text: 'Hey! How are you doing?', time: '10:30 AM', read: true },
    { id: 2, sender: 'me', text: 'I\'m great! Just working on some designs', time: '10:32 AM', read: true },
    { id: 3, sender: 'them', text: 'Nice! Want to grab coffee later?', time: '10:33 AM', read: true },
    { id: 4, sender: 'me', text: 'Sure! How about 3pm at the usual spot?', time: '10:35 AM', read: true },
    { id: 5, sender: 'them', text: 'That sounds great! See you then 🎉', time: '10:36 AM', read: false }
  ]);
  const [isTyping, setIsTyping] = useState<boolean>(false);
  const [showProfile, setShowProfile] = useState<boolean>(true);
  const [activeTab, setActiveTab] = useState<'media' | 'files' | 'links'>('media');
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const [hoveredConversationId, setHoveredConversationId] = useState<number | null>(null);

  // Dark mode classes
  const bgClass = isDarkMode ? 'bg-gray-900' : 'bg-white';
  const textClass = isDarkMode ? 'text-gray-100' : 'text-gray-900';
  const borderClass = isDarkMode ? 'border-gray-700' : 'border-gray-100';
  const bgHoverClass = isDarkMode ? 'hover:bg-gray-800' : 'hover:bg-gray-50';
  const bgLightClass = isDarkMode ? 'bg-gray-800' : 'bg-gray-50';
  const bgSelectedClass = isDarkMode ? 'bg-gray-700' : 'bg-gray-900';
  const textMutedClass = isDarkMode ? 'text-gray-400' : 'text-gray-500';
  const textLightClass = isDarkMode ? 'text-gray-300' : 'text-gray-600';
  const bgInputClass = isDarkMode ? 'bg-gray-800' : 'bg-gray-50';
  const borderInputClass = isDarkMode ? 'border-gray-700' : 'border-gray-200';
  const placeholderClass = isDarkMode ? 'placeholder-gray-500' : 'placeholder-gray-400';

  const userProfile: UserProfile = {
    id: 1,
    name: 'Sarah Mitchell',
    username: '@sarahdesign',
    avatar: 'SM',
    bio: 'Product Designer | Minimalism enthusiast | Coffee lover ☕️ Building beautiful digital experiences',
    location: 'San Francisco, CA',
    website: 'sarahmitchell.design',
    joinedDate: 'March 2022',
    postsCount: 342,
    followersCount: 12500,
    followingCount: 874,
    isFollowing: true,
    isVerified: true
  };

  const formatCount = (count: number): string => {
    if (count >= 1000000) {
      return (count / 1000000).toFixed(1) + 'M';
    }
    if (count >= 1000) {
      return (count / 1000).toFixed(1) + 'K';
    }
    return count.toString();
  };

  const mediaItems = [
    { id: 1, type: 'image', date: '2 days ago' },
    { id: 2, type: 'image', date: '1 week ago' },
    { id: 3, type: 'video', date: '2 weeks ago' },
    { id: 4, type: 'image', date: '3 weeks ago' },
  ];

  const files = [
    { id: 1, name: 'Design_Presentation.pdf', size: '2.4 MB', date: 'Jan 12, 2024' },
    { id: 2, name: 'Mockups_Final.sketch', size: '18.7 MB', date: 'Jan 10, 2024' },
    { id: 3, name: 'Project_Brief.docx', size: '1.2 MB', date: 'Jan 8, 2024' },
    { id: 4, name: 'Color_Palette.png', size: '850 KB', date: 'Jan 5, 2024' },
  ];

  const links = [
    { id: 1, title: 'Design System Inspiration', url: 'designsystems.com/inspiration', date: 'Yesterday' },
    { id: 2, title: 'Figma Community Plugins', url: 'figma.com/community/plugins', date: '3 days ago' },
    { id: 3, title: 'UX Research Methods', url: 'uxresearchmethods.com/guide', date: '1 week ago' },
  ];

  const conversations: Conversation[] = [
    {
      id: 1,
      name: 'Sarah Mitchell',
      avatar: 'SM',
      lastMessage: 'That sounds great! See you then 🎉',
      time: '2m',
      unread: 2,
      online: true,
      muted: false,
      pinned: true
    },
    {
      id: 2,
      name: 'Design Team',
      avatar: 'DT',
      lastMessage: 'Alex: Updated the mockups',
      time: '15m',
      unread: 0,
      online: false,
      isGroup: true,
      members: 8,
      muted: true,
      pinned: false
    },
    {
      id: 3,
      name: 'Michael Chen',
      avatar: 'MC',
      lastMessage: 'Thanks for the feedback!',
      time: '1h',
      unread: 0,
      online: true,
      muted: false,
      pinned: true
    },
    {
      id: 4,
      name: 'Emma Rodriguez',
      avatar: 'ER',
      lastMessage: 'Let me know when you\'re free',
      time: '3h',
      unread: 0,
      online: false,
      muted: false,
      pinned: false
    },
    {
      id: 5,
      name: 'James Wilson',
      avatar: 'JW',
      lastMessage: 'Perfect, I\'ll send it over',
      time: '5h',
      unread: 0,
      online: false,
      muted: false,
      pinned: false
    }
  ];

  const filteredConversations = conversations.filter(conv =>
    conv.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    conv.lastMessage.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const sendMessage = () => {
    if (message.trim() === '') return;
    
    const newMessage: Message = {
      id: messages.length + 1,
      sender: 'me',
      text: message,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      read: false
    };
    
    setMessages([...messages, newMessage]);
    setMessage('');
    
    // Simulate typing indicator
    setIsTyping(true);
    setTimeout(() => {
      const reply: Message = {
        id: messages.length + 2,
        sender: 'them',
        text: 'Got it! Thanks for the update.',
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        read: false
      };
      setMessages(prev => [...prev, reply]);
      setIsTyping(false);
    }, 1500);
  };

  const handleKeyPress = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const handlePinConversation = (e: MouseEvent, convId: number) => {
    e.stopPropagation();
    console.log('Pin conversation:', convId);
  };

  const handleMoreActions = (e: MouseEvent, convId: number) => {
    e.stopPropagation();
    console.log('More actions for conversation:', convId);
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case 'media':
        return (
          <div className="grid grid-cols-2 gap-2">
            {mediaItems.slice(0, 4).map((item) => (
              <div key={item.id} className={`aspect-square rounded-lg overflow-hidden group cursor-pointer ${isDarkMode ? 'bg-gray-700' : 'bg-gray-100'}`}>
                <div className="relative w-full h-full">
                  <div className={`absolute inset-0 bg-gradient-to-br ${isDarkMode ? 'from-gray-900/40' : 'from-gray-900/20'} to-transparent opacity-0 group-hover:opacity-100 transition-opacity`} />
                  {item.type === 'video' && (
                    <div className="absolute top-1.5 right-1.5 p-1 bg-black/50 rounded-full">
                      <VideoIcon className="w-3 h-3 text-white" />
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        );
      
      case 'files':
        return (
          <div className="space-y-3">
            {files.slice(0, 3).map((file) => (
              <div key={file.id} className={`flex items-center justify-between p-2 rounded-lg ${bgHoverClass} transition-colors cursor-pointer`}>
                <div className="flex items-center gap-2">
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${isDarkMode ? 'bg-blue-900/30' : 'bg-blue-50'}`}>
                    <FileText className={`w-4 h-4 ${isDarkMode ? 'text-blue-400' : 'text-blue-500'}`} />
                  </div>
                  <div className="min-w-0">
                    <p className={`text-sm font-medium ${textClass} truncate`}>{file.name}</p>
                    <p className={`text-xs ${textMutedClass}`}>{file.size} • {file.date}</p>
                  </div>
                </div>
                <button className={`p-1 ${isDarkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-100'} rounded`}>
                  <Download className={`w-4 h-4 ${textMutedClass}`} />
                </button>
              </div>
            ))}
          </div>
        );
      
      case 'links':
        return (
          <div className="space-y-3">
            {links.slice(0, 2).map((link) => (
              <div key={link.id} className={`p-2 rounded-lg border ${borderClass} hover:${isDarkMode ? 'border-gray-600' : 'border-gray-200'} transition-colors cursor-pointer`}>
                <div className="flex items-start gap-2">
                  <LinkIcon className="w-4 h-4 text-gray-400 mt-0.5 flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className={`text-sm font-medium ${textClass} truncate`}>{link.title}</p>
                    <p className={`text-xs ${textMutedClass} truncate`}>{link.url}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        );
    }
  };

  return (
    <div className={`flex h-[calc(100vh-4rem)] ${bgClass} ${textClass}`}>
      {/* Left Sidebar - Conversations */}
      <div className={`w-80 border-r ${borderClass} flex flex-col`}>
        {/* Header */}
        <div className={`p-4 border-b ${borderClass}`}>
          <div className="flex items-center justify-between mb-4">
            <h1 className={`text-xl font-bold ${textClass}`}>Messages</h1>
            <div className="flex items-center gap-1">
              <button className={`p-1.5 rounded-lg transition-all duration-200 hover:scale-105 active:scale-95 ${isDarkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-50'}`}>
                <UserPlus className={`w-4 h-4 ${textLightClass}`} />
              </button>
              <button className={`p-1.5 rounded-lg transition-all duration-200 hover:scale-105 active:scale-95 ${isDarkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-50'}`}>
                <MoreVertical className={`w-4 h-4 ${textLightClass}`} />
              </button>
            </div>
          </div>
          
          {/* Search */}
          <div className="relative group">
            <Search className={`absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 ${textMutedClass} transition-colors group-focus-within:${textClass}`} />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search messages"
              className={`w-full pl-10 pr-3 py-2.5 ${bgInputClass} border-none rounded-lg text-sm focus:outline-none focus:ring-2 ${isDarkMode ? 'focus:ring-gray-600' : 'focus:ring-gray-900'} focus:${bgClass} transition-all duration-200 ${placeholderClass}`}
            />
          </div>
        </div>

        {/* Pinned Conversations */}
        <div className="px-4 py-3">
          <h2 className={`text-xs font-semibold ${textMutedClass} uppercase tracking-wider mb-2`}>Pinned</h2>
          <div className="space-y-1">
            {filteredConversations.filter(c => c.pinned).map((conv) => (
              <ConversationItem
                key={conv.id}
                conv={conv}
                selectedChat={selectedChat}
                setSelectedChat={setSelectedChat}
                hoveredConversationId={hoveredConversationId}
                setHoveredConversationId={setHoveredConversationId}
                onPin={handlePinConversation}
                onMoreActions={handleMoreActions}
                isDarkMode={isDarkMode}
              />
            ))}
          </div>
        </div>

        {/* All Conversations */}
        <div className="flex-1 overflow-y-auto px-4">
          <h2 className={`text-xs font-semibold ${textMutedClass} uppercase tracking-wider mb-2`}>All Messages</h2>
          <div className="space-y-1">
            {filteredConversations.filter(c => !c.pinned).map((conv, index) => (
              <ConversationItem
                key={conv.id}
                conv={conv}
                selectedChat={index + filteredConversations.filter(c => c.pinned).length}
                setSelectedChat={setSelectedChat}
                hoveredConversationId={hoveredConversationId}
                setHoveredConversationId={setHoveredConversationId}
                onPin={handlePinConversation}
                onMoreActions={handleMoreActions}
                isDarkMode={isDarkMode}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Middle Column - Chat Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Chat Header */}
        <div className={`h-16 border-b ${borderClass} flex items-center justify-between px-4`}>
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="w-9 h-9 rounded-full bg-gradient-to-br from-gray-900 to-gray-700 flex items-center justify-center text-white font-medium text-sm shadow-sm">
                {conversations[selectedChat]?.avatar || '?'}
              </div>
              {conversations[selectedChat]?.online && (
                <div className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 border-2 border-white rounded-full animate-pulse" />
              )}
            </div>
            <div className="min-w-0">
              <h2 className={`font-semibold ${textClass} text-sm truncate`}>
                {conversations[selectedChat]?.name || 'Select a conversation'}
              </h2>
              <p className={`text-xs ${textMutedClass} truncate`}>
                {conversations[selectedChat]?.online ? 'Active now' : 'Last seen 2 hours ago'}
              </p>
            </div>
          </div>
          
          <div className="flex items-center gap-1">
            <button 
              onClick={() => setShowProfile(!showProfile)}
              className={`p-2 rounded-lg transition-all duration-200 hover:scale-105 active:scale-95 ${
                showProfile ? (isDarkMode ? 'bg-gray-700' : 'bg-gray-100') : (isDarkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-50')
              }`}
              title={showProfile ? 'Hide profile' : 'Show profile'}
            >
              <Users className={`w-4 h-4 ${textLightClass}`} />
            </button>
            <button className={`p-2 ${isDarkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-50'} rounded-lg transition-all duration-200 hover:scale-105 active:scale-95`}>
              <Phone className={`w-4 h-4 ${textLightClass}`} />
            </button>
            <button className={`p-2 ${isDarkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-50'} rounded-lg transition-all duration-200 hover:scale-105 active:scale-95`}>
              <Video className={`w-4 h-4 ${textLightClass}`} />
            </button>
          </div>
        </div>

        {/* Messages Container */}
        <div className={`flex-1 overflow-y-auto p-4 space-y-3 ${isDarkMode ? 'bg-gradient-to-b from-gray-900 to-gray-800/50' : 'bg-gradient-to-b from-white to-gray-50/50'}`}>
          {/* Date Divider */}
          <div className="flex items-center justify-center my-4">
            <span className={`px-3 py-1 ${isDarkMode ? 'bg-gray-800' : 'bg-gray-100'} text-xs font-medium ${textMutedClass} rounded-full`}>
              Today
            </span>
          </div>

          {/* Messages */}
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex ${msg.sender === 'me' ? 'justify-end' : 'justify-start'}`}
            >
              <div className="max-w-md">
                <div
                  className={`px-3 py-2 rounded-xl shadow-sm transform transition-all duration-200 hover:scale-[1.02] ${
                    msg.sender === 'me'
                      ? `${isDarkMode ? 'bg-blue-600 text-white rounded-br-md' : 'bg-gray-900 text-white rounded-br-md'}`
                      : `${isDarkMode ? 'bg-gray-800 text-gray-100 border border-gray-700 rounded-bl-md' : 'bg-white text-gray-900 border border-gray-100 rounded-bl-md'}`
                  }`}
                >
                  <p className="text-sm leading-relaxed">{msg.text}</p>
                  <div className="flex items-center justify-end gap-2 mt-1">
                    <span className={`text-xs ${msg.sender === 'me' ? (isDarkMode ? 'text-gray-300' : 'text-gray-300') : textMutedClass}`}>
                      {msg.time}
                    </span>
                    {msg.sender === 'me' && (
                      msg.read ? (
                        <CheckCheck className={`w-3 h-3 ${isDarkMode ? 'text-blue-300' : 'text-blue-400'}`} />
                      ) : (
                        <Check className={`w-3 h-3 ${isDarkMode ? 'text-gray-500' : 'text-gray-400'}`} />
                      )
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}

          {/* Typing Indicator */}
          {isTyping && (
            <div className="flex justify-start">
              <div className={`px-3 py-2 rounded-xl ${isDarkMode ? 'bg-gray-800 border border-gray-700' : 'bg-white border border-gray-100'} shadow-sm`}>
                <div className="flex gap-1">
                  <div className={`w-1.5 h-1.5 ${isDarkMode ? 'bg-gray-400' : 'bg-gray-400'} rounded-full animate-bounce`} style={{ animationDelay: '0ms' }} />
                  <div className={`w-1.5 h-1.5 ${isDarkMode ? 'bg-gray-400' : 'bg-gray-400'} rounded-full animate-bounce`} style={{ animationDelay: '150ms' }} />
                  <div className={`w-1.5 h-1.5 ${isDarkMode ? 'bg-gray-400' : 'bg-gray-400'} rounded-full animate-bounce`} style={{ animationDelay: '300ms' }} />
                </div>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Message Input */}
        <div className={`border-t ${borderClass} p-3 ${bgClass}`}>
          <div className="flex items-end gap-2">
            <button className={`p-2 ${isDarkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-50'} rounded-lg transition-all duration-200 hover:scale-105 active:scale-95`}>
              <Paperclip className={`w-4 h-4 ${textLightClass}`} />
            </button>
            <button className={`p-2 ${isDarkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-50'} rounded-lg transition-all duration-200 hover:scale-105 active:scale-95`}>
              <Image className={`w-4 h-4 ${textLightClass}`} />
            </button>
            <div className="flex-1 relative">
              <input
                type="text"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Message..."
                className={`w-full pl-4 pr-10 py-2.5 ${bgInputClass} border-none rounded-lg text-sm focus:outline-none focus:ring-2 ${isDarkMode ? 'focus:ring-gray-600' : 'focus:ring-gray-900'} focus:${bgClass} transition-all duration-200 ${placeholderClass}`}
              />
              <button className={`absolute right-2 top-1/2 transform -translate-y-1/2 p-1 ${isDarkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-200'} rounded transition-colors`}>
                <Smile className={`w-4 h-4 ${textLightClass}`} />
              </button>
            </div>
            <button
              onClick={sendMessage}
              disabled={!message.trim()}
              className={`p-2 rounded-lg transition-all duration-200 hover:scale-105 active:scale-95 ${
                message.trim()
                  ? `${isDarkMode ? 'bg-blue-600 hover:bg-blue-700' : 'bg-gray-900 hover:bg-gray-800'}`
                  : `${isDarkMode ? 'bg-gray-700 cursor-not-allowed' : 'bg-gray-200 cursor-not-allowed'}`
              }`}
            >
              <Send className={`w-4 h-4 ${message.trim() ? 'text-white' : textMutedClass}`} />
            </button>
          </div>
        </div>
      </div>

      {/* Right Column - Profile Sidebar (Narrower) */}
      {showProfile && (
        <div className={`w-80 border-l ${borderClass} flex flex-col ${isDarkMode ? 'bg-gray-900' : 'bg-white'} shadow-lg`}>
          {/* Profile Header */}
          <div className={`p-4 border-b ${borderClass}`}>
            <div className="flex items-center justify-between mb-4">
              <h2 className={`text-lg font-bold ${textClass}`}>Profile</h2>
              <button 
                onClick={() => setShowProfile(false)}
                className={`p-1.5 ${isDarkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-50'} rounded-lg transition-all duration-200`}
                title="Close profile"
              >
                <MoreVertical className={`w-4 h-4 ${textLightClass}`} />
              </button>
            </div>
            
            {/* Profile Info */}
            <div className="flex flex-col items-center text-center">
              <div className="relative mb-3">
                <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-gray-900 to-gray-700 flex items-center justify-center text-white font-bold text-xl shadow-md">
                  {userProfile.avatar}
                </div>
                <button className={`absolute bottom-0 right-0 p-1.5 ${isDarkMode ? 'bg-gray-800 border border-gray-700' : 'bg-white border border-gray-200'} rounded-lg shadow-sm ${isDarkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-50'} transition-colors`}>
                  <Camera className={`w-3.5 h-3.5 ${textLightClass}`} />
                </button>
              </div>
              
              <div className="mb-3">
                <div className="flex items-center justify-center gap-1.5 mb-1">
                  <h3 className={`text-base font-bold ${textClass} truncate max-w-[180px]`}>{userProfile.name}</h3>
                  {userProfile.isVerified && (
                    <div className="w-4 h-4 rounded-full bg-blue-500 flex items-center justify-center flex-shrink-0">
                      <Check className="w-2.5 h-2.5 text-white" />
                    </div>
                  )}
                </div>
                <p className={`text-xs ${textMutedClass} mb-2 truncate max-w-[200px]`}>{userProfile.username}</p>
                <p className={`text-xs ${textLightClass} line-clamp-2`}>{userProfile.bio}</p>
              </div>
              
              {/* Stats */}
              <div className="flex items-center justify-around w-full mb-4">
                <div className="text-center">
                  <div className={`text-base font-bold ${textClass}`}>{userProfile.postsCount}</div>
                  <div className={`text-xs ${textMutedClass}`}>Posts</div>
                </div>
                <div className="text-center">
                  <div className={`text-base font-bold ${textClass}`}>{formatCount(userProfile.followersCount)}</div>
                  <div className={`text-xs ${textMutedClass}`}>Followers</div>
                </div>
                <div className="text-center">
                  <div className={`text-base font-bold ${textClass}`}>{userProfile.followingCount}</div>
                  <div className={`text-xs ${textMutedClass}`}>Following</div>
                </div>
              </div>
              
              {/* Action Buttons */}
              <div className="flex items-center gap-2 mb-4 w-full">
                <button className={`flex-1 px-3 py-2 ${isDarkMode ? 'bg-blue-600 hover:bg-blue-700' : 'bg-gray-900 hover:bg-gray-800'} text-white text-xs font-medium rounded-lg transition-colors`}>
                  Message
                </button>
                <button className={`flex-1 px-3 py-2 text-xs font-medium rounded-lg transition-colors ${
                  userProfile.isFollowing 
                    ? `${isDarkMode ? 'bg-gray-800 text-gray-300 hover:bg-gray-700' : 'bg-gray-100 text-gray-900 hover:bg-gray-200'}` 
                    : `${isDarkMode ? 'bg-blue-600 hover:bg-blue-700 text-white' : 'bg-gray-900 hover:bg-gray-800 text-white'}`
                }`}>
                  {userProfile.isFollowing ? 'Following' : 'Follow'}
                </button>
              </div>
              
              {/* Meta Info */}
              <div className="space-y-1.5 w-full text-left">
                {userProfile.location && (
                  <div className="flex items-center gap-1.5 text-xs text-gray-400">
                    <MapPin className="w-3.5 h-3.5 text-gray-400 flex-shrink-0" />
                    <span className="truncate">{userProfile.location}</span>
                  </div>
                )}
                {userProfile.website && (
                  <div className="flex items-center gap-1.5 text-xs text-gray-400">
                    <LinkIcon className="w-3.5 h-3.5 text-gray-400 flex-shrink-0" />
                    <span className={`truncate ${isDarkMode ? 'hover:text-gray-300' : 'hover:text-gray-900'} cursor-pointer`}>{userProfile.website}</span>
                  </div>
                )}
                <div className="flex items-center gap-1.5 text-xs text-gray-400">
                  <Calendar className="w-3.5 h-3.5 text-gray-400 flex-shrink-0" />
                  <span>Joined {userProfile.joinedDate}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Media & Files Tabs */}
          <div className="flex-1 overflow-y-auto p-4">
            <div className="mb-4">
              <h3 className={`text-sm font-semibold ${textClass} mb-3`}>Shared Content</h3>
              
              {/* Tabs */}
              <div className={`flex border-b ${borderClass} mb-3`}>
                <button
                  onClick={() => setActiveTab('media')}
                  className={`flex-1 py-1.5 text-xs font-medium transition-colors ${
                    activeTab === 'media'
                      ? `${textClass} border-b-2 ${isDarkMode ? 'border-gray-300' : 'border-gray-900'}`
                      : `${textMutedClass} ${isDarkMode ? 'hover:text-gray-300' : 'hover:text-gray-700'}`
                  }`}
                >
                  Media
                </button>
                <button
                  onClick={() => setActiveTab('files')}
                  className={`flex-1 py-1.5 text-xs font-medium transition-colors ${
                    activeTab === 'files'
                      ? `${textClass} border-b-2 ${isDarkMode ? 'border-gray-300' : 'border-gray-900'}`
                      : `${textMutedClass} ${isDarkMode ? 'hover:text-gray-300' : 'hover:text-gray-700'}`
                  }`}
                >
                  Files
                </button>
                <button
                  onClick={() => setActiveTab('links')}
                  className={`flex-1 py-1.5 text-xs font-medium transition-colors ${
                    activeTab === 'links'
                      ? `${textClass} border-b-2 ${isDarkMode ? 'border-gray-300' : 'border-gray-900'}`
                      : `${textMutedClass} ${isDarkMode ? 'hover:text-gray-300' : 'hover:text-gray-700'}`
                  }`}
                >
                  Links
                </button>
              </div>
              
              {/* Tab Content */}
              <div className="min-h-[120px]">
                {renderTabContent()}
              </div>
            </div>
            
            {/* Common Groups */}
            <div className="mb-4">
              <h3 className={`text-sm font-semibold ${textClass} mb-3`}>Common Groups</h3>
              <div className="space-y-2">
                <div className={`flex items-center gap-2 p-2 rounded-lg ${bgHoverClass} transition-colors cursor-pointer`}>
                  <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center text-white text-xs font-medium">
                    DT
                  </div>
                  <div className="min-w-0">
                    <p className={`text-xs font-medium ${textClass} truncate`}>Design Team</p>
                    <p className={`text-xs ${textMutedClass}`}>8 members</p>
                  </div>
                </div>
                <div className={`flex items-center gap-2 p-2 rounded-lg ${bgHoverClass} transition-colors cursor-pointer`}>
                  <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-500 to-purple-600 flex items-center justify-center text-white text-xs font-medium">
                    CP
                  </div>
                  <div className="min-w-0">
                    <p className={`text-xs font-medium ${textClass} truncate`}>Creative Projects</p>
                    <p className={`text-xs ${textMutedClass}`}>12 members</p>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Shared Interests */}
            <div>
              <h3 className={`text-sm font-semibold ${textClass} mb-3`}>Shared Interests</h3>
              <div className="flex flex-wrap gap-1.5">
                {['Design', 'Minimalism', 'Photography', 'Coffee', 'Travel'].map((interest) => (
                  <span
                    key={interest}
                    className={`px-2.5 py-1 ${isDarkMode ? 'bg-gray-800 text-gray-300 hover:bg-gray-700' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'} text-xs font-medium rounded-full transition-colors cursor-pointer`}
                  >
                    {interest}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// Conversation Item Component
interface ConversationItemProps {
  conv: Conversation;
  selectedChat: number;
  setSelectedChat: (index: number) => void;
  hoveredConversationId: number | null;
  setHoveredConversationId: (id: number | null) => void;
  onPin: (e: MouseEvent, convId: number) => void;
  onMoreActions: (e: MouseEvent, convId: number) => void;
  isDarkMode: boolean;
}

function ConversationItem({ 
  conv, 
  selectedChat, 
  setSelectedChat, 
  hoveredConversationId,
  setHoveredConversationId,
  onPin,
  onMoreActions,
  isDarkMode
}: ConversationItemProps) {
  const isHovered = hoveredConversationId === conv.id;
  const isSelected = selectedChat === conv.id - 1;

  // Dark mode classes for conversation item
  const selectedBgClass = isSelected 
    ? (isDarkMode ? 'bg-gray-700 text-white' : 'bg-gray-900 text-white') 
    : '';
  const hoverBgClass = !isSelected 
    ? (isDarkMode ? 'hover:bg-gray-800' : 'hover:bg-gray-50') 
    : '';
  const textClass = isSelected 
    ? 'text-white' 
    : (isDarkMode ? 'text-gray-100' : 'text-gray-900');
  const textMutedClass = isSelected 
    ? (isDarkMode ? 'text-gray-300' : 'text-gray-300') 
    : (isDarkMode ? 'text-gray-400' : 'text-gray-500');
  const textLightClass = isSelected 
    ? (isDarkMode ? 'text-gray-300' : 'text-gray-300') 
    : (isDarkMode ? 'text-gray-400' : 'text-gray-600');

  return (
    <div
      onClick={() => setSelectedChat(conv.id - 1)}
      onMouseEnter={() => setHoveredConversationId(conv.id)}
      onMouseLeave={() => setHoveredConversationId(null)}
      className={`w-full p-2.5 flex items-center gap-2.5 rounded-lg transition-all duration-200 cursor-pointer select-none ${selectedBgClass} ${hoverBgClass}`}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          setSelectedChat(conv.id - 1);
        }
      }}
    >
      {/* Avatar */}
      <div className="relative flex-shrink-0">
        <div className={`w-10 h-10 rounded-lg flex items-center justify-center font-medium text-sm shadow-sm transition-all duration-200 ${
          isSelected
            ? (isDarkMode ? 'bg-gray-600 text-gray-100' : 'bg-white text-gray-900')
            : 'bg-gradient-to-br from-gray-900 to-gray-700 text-white'
        }`}>
          {conv.avatar}
          {conv.muted && (
            <div className={`absolute -top-1 -right-1 w-4 h-4 rounded-full flex items-center justify-center ${
              isSelected 
                ? (isDarkMode ? 'bg-gray-500' : 'bg-gray-200') 
                : (isDarkMode ? 'bg-gray-700' : 'bg-gray-100')
            }`}>
              <svg className={`w-2.5 h-2.5 ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`} fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M9.383 3.076A1 1 0 0110 4v12a1 1 0 01-1.707.707L4.586 13H2a1 1 0 01-1-1V8a1 1 0 011-1h2.586l3.707-3.707a1 1 0 011.09-.217zM14.657 2.929a1 1 0 011.414 0A9.972 9.972 0 0119 10a9.972 9.972 0 01-2.929 7.071 1 1 0 01-1.414-1.414A7.971 7.971 0 0017 10c0-2.21-.894-4.208-2.343-5.657a1 1 0 010-1.414zm-2.829 2.828a1 1 0 011.415 0A5.983 5.983 0 0115 10a5.984 5.984 0 01-1.757 4.243 1 1 0 01-1.415-1.415A3.984 3.984 0 0013 10a3.983 3.983 0 00-1.172-2.828a1 1 0 010-1.415z" clipRule="evenodd" />
              </svg>
            </div>
          )}
        </div>
        {conv.online && !conv.muted && (
          <div className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 border-2 border-white rounded-full animate-pulse" />
        )}
      </div>

      {/* Content */}
      <div className="flex-1 text-left min-w-0">
        <div className="flex items-center justify-between mb-0.5">
          <h3 className={`font-medium text-sm truncate ${textClass}`}>
            {conv.name}
          </h3>
          <span className={`text-xs ${textMutedClass}`}>
            {conv.time}
          </span>
        </div>
        <div className="flex items-center gap-1.5">
          <p className={`text-xs truncate ${textLightClass}`}>
            {conv.lastMessage}
          </p>
          {conv.isGroup && (
            <span className={`text-xs px-1 py-0.5 rounded ${
              isSelected 
                ? (isDarkMode ? 'bg-gray-600 text-gray-300' : 'bg-gray-800 text-gray-300')
                : (isDarkMode ? 'bg-gray-700 text-gray-400' : 'bg-gray-100 text-gray-600')
            }`}>
              {conv.members}
            </span>
          )}
        </div>
      </div>

      {/* Unread badge & Actions */}
      <div className="flex items-center gap-1.5">
        {conv.unread > 0 && (
          <div className={`w-5 h-5 rounded-full flex items-center justify-center ${
            isSelected
              ? (isDarkMode ? 'bg-gray-600 text-gray-100' : 'bg-white text-gray-900')
              : (isDarkMode ? 'bg-blue-600 text-white' : 'bg-gray-900 text-white')
          }`}>
            <span className="text-xs font-semibold">{conv.unread}</span>
          </div>
        )}
        {isHovered && (
          <div className="flex items-center gap-0.5">
            <button 
              className={`p-0.5 ${isDarkMode ? 'hover:bg-gray-700' : 'hover:bg-black/10'} rounded transition-colors`}
              onClick={(e) => onPin(e, conv.id)}
            >
              <Pin className={`w-3.5 h-3.5 ${isSelected ? 'text-white' : (isDarkMode ? 'text-gray-400' : 'text-gray-600')}`} />
            </button>
            <button 
              className={`p-0.5 ${isDarkMode ? 'hover:bg-gray-700' : 'hover:bg-black/10'} rounded transition-colors`}
              onClick={(e) => onMoreActions(e, conv.id)}
            >
              <MoreVertical className={`w-3.5 h-3.5 ${isSelected ? 'text-white' : (isDarkMode ? 'text-gray-400' : 'text-gray-600')}`} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}