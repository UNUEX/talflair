// src/app/store/community/[slug]/page.tsx
"use client";
import React, { useState, useRef, useEffect } from 'react';
import { 
  ArrowLeft, Users, MapPin, Target, MessageSquare,
  Heart, Send, Paperclip, Smile, Calendar,
  Clock, ThumbsUp, MoreVertical, Search,
  Bell, Pin, Hash, Zap, TrendingUp,
  Video, Mic, Image as ImageIcon, FileText,
  Shield, Crown, Circle, Globe, Lock, Users as UsersIcon,
  Loader2, AlertCircle
} from 'lucide-react';
import { useRouter, useParams } from 'next/navigation';
import Sidebar from "@/components/sidebar";

// Типы для TypeScript
type ReactionType = {
  [key: string]: number;
};

type PostType = {
  id: number;
  author: string;
  role: string;
  roleColor: string;
  time: string;
  content: string;
  likes: number;
  comments: number;
  isLiked: boolean;
  isPinned?: boolean;
  attachments?: string[];
  reactions?: ReactionType;
};

type OnlineMemberType = {
  id: number;
  name: string;
  role: string;
  status: 'online' | 'idle' | 'dnd';
};

// Тип сообщества
type CommunityType = {
  _id: string;
  slug: string;
  name: string;
  description: string;
  shortDescription?: string;
  membersCount: number;
  onlineCount?: number;
  postsCount?: number;
  type: 'public' | 'private' | 'closed';
  category?: string;
  tags: string[];
  location?: {
    city?: string;
    country?: string;
    format?: string;
  };
  ownerId: string;
  ownerType: string;
  rules?: string;
  contactEmail?: string;
  externalLinks?: {
    website?: string;
    telegram?: string;
    discord?: string;
  };
  createdAt: string;
  isActive: boolean;
  owner?: {
    name: string;
    avatar?: string;
    position?: string;
  };
};

const CommunityPage = () => {
  const router = useRouter();
  const params = useParams();
  const slug = params.slug as string;
  
  const [message, setMessage] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const messagesContainerRef = useRef<HTMLDivElement>(null);
  const [isAtBottom, setIsAtBottom] = useState(true);
  const [showScrollButton, setShowScrollButton] = useState(false);
  
  const [community, setCommunity] = useState<CommunityType | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Моковые посты (как были)
  const [posts, setPosts] = useState<PostType[]>([
    {
      id: 1,
      author: 'Айдар Нургалиев',
      role: 'Основатель',
      roleColor: 'from-purple-500 to-pink-500',
      time: '2 часа назад',
      content: 'Привет всем! Напоминаю, что в эту субботу у нас хакатон по Web3 технологиям. Регистрация ещё открыта - успевайте подать заявку! 🚀\n\nТематика: DeFi, NFT, DAO\nПризы: $5000 + менторство от лидеров индустрии\nМесто: Almaty Tech Hub',
      likes: 45,
      comments: 12,
      isLiked: false,
      isPinned: true,
      attachments: ['web3-hackathon.pdf'],
      reactions: { '🚀': 12, '👍': 23, '💡': 10 }
    },
    // ... остальные посты
  ]);

  const onlineMembers: OnlineMemberType[] = [
    { id: 1, name: 'Аслан Беков', role: 'Frontend', status: 'online' },
    { id: 2, name: 'Елена Петрова', role: 'Дизайн', status: 'online' },
    { id: 3, name: 'Дамир Куанышев', role: 'Backend', status: 'online' },
    { id: 4, name: 'Айжан Садыкова', role: 'PM', status: 'idle' },
    { id: 5, name: 'Руслан Ибраев', role: 'DevOps', status: 'dnd' }
  ];

  const quickReactions = ['👍', '❤️', '🔥', '🚀', '🎯', '💡'];

  // Загружаем данные сообщества при загрузке страницы
  useEffect(() => {
    fetchCommunity();
  }, [slug]);

  const fetchCommunity = async () => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await fetch(`http://localhost:5000/api/communities/${slug}`, {
        credentials: 'include'
      });
      
      if (response.ok) {
        const data = await response.json();
        setCommunity(data);
      } else if (response.status === 404) {
        // Если сообщество не найдено в БД, проверяем моковые данные
        const mockSlugs = [
          'tech-hub-almaty',
          'remote-workers-kazakhstan', 
          'ai-research-collective',
          'startup-founders-club',
          'creative-collective',
          'greentech-alliance'
        ];
        
        if (mockSlugs.includes(slug)) {
          // Это моковое сообщество
          const mockData = getMockCommunity(slug);
          setCommunity(mockData);
        } else {
          setError('Сообщество не найдено');
        }
      } else {
        setError('Ошибка загрузки сообщества');
      }
    } catch (err) {
      console.error('Ошибка загрузки сообщества:', err);
      // Если сервер недоступен, показываем моковые данные
      const mockData = getMockCommunity(slug);
      if (mockData) {
        setCommunity(mockData);
      } else {
        setError('Сервер недоступен. Попробуйте позже.');
      }
    } finally {
      setLoading(false);
    }
  };

  // Функция для получения моковых данных сообщества
  const getMockCommunity = (slug: string): CommunityType | null => {
    const mockData: Record<string, CommunityType> = {
      'tech-hub-almaty': {
        _id: '1',
        slug: 'tech-hub-almaty',
        name: 'Tech Hub Almaty',
        description: 'Крупнейшее сообщество IT-специалистов в Алматы. Регулярные митапы, хакатоны и нетворкинг сессии.',
        membersCount: 1250,
        onlineCount: 89,
        postsCount: 340,
        type: 'public',
        category: 'it',
        tags: ['IT', 'Разработка', 'Нетворкинг', 'Митапы'],
        location: {
          city: 'Алматы',
          country: 'Казахстан',
          format: 'hybrid'
        },
        ownerId: '1',
        ownerType: 'User',
        rules: 'Будьте уважительны к другим участникам. Спам запрещен.',
        contactEmail: 'contact@techhub-almaty.kz',
        externalLinks: {
          website: 'https://techhub-almaty.kz',
          telegram: 'https://t.me/techhub_almaty'
        },
        createdAt: new Date('2020-01-15').toISOString(),
        isActive: true,
        owner: {
          name: 'Айдар Нургалиев',
          position: 'Основатель'
        }
      },
      'remote-workers-kazakhstan': {
        _id: '2',
        slug: 'remote-workers-kazakhstan',
        name: 'Remote Workers Kazakhstan',
        description: 'Сообщество удалённых работников Казахстана. Обмен опытом, совместные проекты и поддержка.',
        membersCount: 890,
        onlineCount: 45,
        postsCount: 210,
        type: 'public',
        category: 'other',
        tags: ['Удалёнка', 'Фриланс', 'Digital Nomad'],
        location: {
          country: 'Казахстан',
          format: 'online'
        },
        ownerId: '2',
        ownerType: 'User',
        createdAt: new Date('2021-03-20').toISOString(),
        isActive: true
      },
      // ... другие моковые сообщества
    };
    
    return mockData[slug] || null;
  };

  // Проверка позиции скролла
  const handleScroll = () => {
    if (messagesContainerRef.current) {
      const { scrollTop, scrollHeight, clientHeight } = messagesContainerRef.current;
      const atBottom = scrollHeight - scrollTop - clientHeight < 100;
      setIsAtBottom(atBottom);
      setShowScrollButton(!atBottom && scrollHeight > clientHeight * 1.5);
    }
  };

  // Прокрутка вниз
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSendMessage = () => {
    if (!message.trim()) return;
    
    const newPost: PostType = {
      id: posts.length + 1,
      author: 'Вы',
      role: 'Участник',
      roleColor: 'from-yellow-500 to-orange-500',
      time: 'Только что',
      content: message,
      likes: 0,
      comments: 0,
      isLiked: false,
      reactions: {}
    };
    
    setPosts(prev => [...prev, newPost]);
    setMessage('');
  };

  const handleReaction = (postId: number, reaction: string) => {
    setPosts(prev => prev.map(post => {
      if (post.id === postId) {
        const currentReactions = post.reactions || {};
        const updatedReactions = {
          ...currentReactions,
          [reaction]: (currentReactions[reaction] || 0) + 1
        };
        return { ...post, reactions: updatedReactions };
      }
      return post;
    }));
  };

  const handleLike = (postId: number) => {
    setPosts(prev => prev.map(post => {
      if (post.id === postId) {
        return {
          ...post,
          likes: post.isLiked ? post.likes - 1 : post.likes + 1,
          isLiked: !post.isLiked
        };
      }
      return post;
    }));
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  // Функция для получения иконки типа сообщества
  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'public':
        return <Globe size={16} className="text-green-400" />;
      case 'private':
        return <Lock size={16} className="text-yellow-400" />;
      case 'closed':
        return <UsersIcon size={16} className="text-blue-400" />;
      default:
        return <Globe size={16} className="text-gray-400" />;
    }
  };

  // Функция для получения текста типа сообщества
  const getTypeText = (type: string) => {
    switch (type) {
      case 'public':
        return 'Публичное';
      case 'private':
        return 'Частное';
      case 'closed':
        return 'Закрытое';
      default:
        return 'Неизвестно';
    }
  };

  // Показываем загрузку
  if (loading) {
    return (
      <div className="min-h-screen bg-black text-white">
        <Sidebar />
        <div className="flex items-center justify-center h-screen">
          <div className="text-center">
            <Loader2 size={48} className="animate-spin text-yellow-400 mx-auto mb-4" />
            <p className="text-gray-400">Загрузка сообщества...</p>
          </div>
        </div>
      </div>
    );
  }

  // Показываем ошибку
  if (error || !community) {
    return (
      <div className="min-h-screen bg-black text-white">
        <Sidebar />
        <div className="flex items-center justify-center h-screen">
          <div className="text-center max-w-md">
            <AlertCircle size={64} className="text-red-400 mx-auto mb-4" />
            <h2 className="text-2xl font-bold mb-2">Сообщество не найдено</h2>
            <p className="text-gray-400 mb-6">{error || 'Запрошенное сообщество не существует.'}</p>
            <button
              onClick={() => router.push('/store/community')}
              className="px-6 py-3 bg-gradient-to-r from-yellow-600 to-yellow-500 hover:from-yellow-500 hover:to-yellow-400 text-black rounded-lg font-bold transition"
            >
              Вернуться к сообществам
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white">
      <Sidebar />
      
      {/* Header */}
      <header className="bg-zinc-950/95 backdrop-blur-sm border-b border-yellow-600/20 sticky top-0 z-50">
        <div className="container mx-auto px-6 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <button 
                onClick={() => router.push('/store/community')}
                className="p-2 hover:bg-zinc-900 rounded-lg transition-all hover:scale-105"
              >
                <ArrowLeft size={20} />
              </button>
              <div>
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-gradient-to-r from-yellow-600 to-yellow-500 rounded-xl flex items-center justify-center">
                    <span className="font-bold">
                      {community.name.split(' ').map(n => n[0]).join('').substring(0, 2)}
                    </span>
                  </div>
                  <div>
                    <h1 className="text-xl font-bold bg-gradient-to-r from-yellow-400 via-yellow-500 to-yellow-600 bg-clip-text text-transparent">
                      {community.name}
                    </h1>
                    <div className="flex items-center space-x-3 text-xs text-gray-400">
                      <div className="flex items-center space-x-1">
                        <Users size={12} />
                        <span>{community.membersCount.toLocaleString()}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <div className="w-1.5 h-1.5 bg-green-500 rounded-full"></div>
                        <span>{community.onlineCount || 0} онлайн</span>
                      </div>
                      {community.location?.city && (
                        <div className="flex items-center space-x-1">
                          <MapPin size={12} />
                          <span>{community.location.city}</span>
                        </div>
                      )}
                      <div className="flex items-center space-x-1">
                        {getTypeIcon(community.type)}
                        <span>{getTypeText(community.type)}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex items-center space-x-3">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-yellow-600" size={18} />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Поиск в чате..."
                  className="w-56 bg-zinc-900 border border-yellow-600/30 rounded-lg py-2 pl-10 pr-4 focus:outline-none focus:ring-2 focus:ring-yellow-500/50 text-sm"
                />
              </div>
              
              <button className="p-2 hover:bg-zinc-900 rounded-lg transition-all hover:scale-105 relative">
                <Bell size={20} />
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-xs rounded-full flex items-center justify-center">
                  3
                </span>
              </button>
              
              <button className="px-4 py-2 bg-gradient-to-r from-yellow-600 to-yellow-500 hover:from-yellow-500 hover:to-yellow-400 text-black rounded-lg font-bold transition-all hover:scale-105 flex items-center space-x-2 text-sm">
                <Crown size={16} />
                <span>
                  {community.type === 'public' 
                    ? 'Присоединиться' 
                    : community.type === 'closed'
                    ? 'Подать заявку'
                    : 'Вы участник'}
                </span>
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-6 py-4">
        <div className="flex gap-6 h-[calc(100vh-140px)]">
          {/* Left Sidebar - Fixed */}
          <div className="w-80 flex-shrink-0 sticky top-16 h-[calc(100vh-160px)]">
            <div className="bg-zinc-950/95 backdrop-blur-sm border border-yellow-600/20 rounded-xl p-5 h-full overflow-y-auto">
              {/* Quick Stats */}
              <div className="grid grid-cols-2 gap-3 mb-6">
                <div className="bg-zinc-900/50 rounded-lg p-3">
                  <div className="flex items-center justify-between mb-1">
                    <Target size={14} className="text-yellow-400" />
                    <TrendingUp size={14} className="text-green-400" />
                  </div>
                  <div className="text-2xl font-bold">{community.postsCount || 0}</div>
                  <div className="text-xs text-gray-400">Постов</div>
                </div>
                
                <div className="bg-zinc-900/50 rounded-lg p-3">
                  <div className="flex items-center justify-between mb-1">
                    <Zap size={14} className="text-yellow-400" />
                    <TrendingUp size={14} className="text-green-400" />
                  </div>
                  <div className="text-2xl font-bold text-green-400">
                    +{Math.floor((community.onlineCount || 0) / community.membersCount * 100)}%
                  </div>
                  <div className="text-xs text-gray-400">Активность</div>
                </div>
              </div>

              {/* Community Info */}
              <div className="mb-6">
                <h3 className="font-bold text-yellow-400 mb-3 flex items-center">
                  <Hash size={16} className="mr-2" />
                  О сообществе
                </h3>
                <p className="text-sm text-gray-300 mb-4">
                  {community.description}
                </p>
                
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-400">Создано</span>
                    <span className="font-medium">
                      {new Date(community.createdAt).toLocaleDateString('ru-RU')}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-400">Тип</span>
                    <span className="font-medium">{getTypeText(community.type)}</span>
                  </div>
                  {community.category && (
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-400">Категория</span>
                      <span className="font-medium">{community.category}</span>
                    </div>
                  )}
                  {community.contactEmail && (
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-400">Email</span>
                      <span className="font-medium">{community.contactEmail}</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Tags */}
              {community.tags && community.tags.length > 0 && (
                <div className="mb-6">
                  <h4 className="font-bold text-yellow-400 mb-3 flex items-center">
                    <Hash size={16} className="mr-2" />
                    Популярные темы
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {community.tags.map((tag, idx) => (
                      <button
                        key={idx}
                        className="px-3 py-1.5 bg-zinc-900 hover:bg-zinc-800 border border-yellow-600/20 rounded-lg text-sm transition-all hover:scale-105"
                      >
                        #{tag}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Owner Info */}
              {community.owner && (
                <div>
                  <h4 className="font-bold text-yellow-400 mb-3 flex items-center">
                    <Shield size={16} className="mr-2" />
                    Создатель
                  </h4>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between p-2 hover:bg-zinc-900 rounded-lg transition">
                      <div className="flex items-center space-x-3">
                        <div className="relative">
                          <div className="w-8 h-8 bg-gradient-to-r from-yellow-600 to-yellow-500 rounded-full flex items-center justify-center">
                            <span className="text-xs font-bold">
                              {community.owner.name.split(' ').map(n => n[0]).join('')}
                            </span>
                          </div>
                          <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-yellow-500 rounded-full border-2 border-zinc-950"></div>
                        </div>
                        <div>
                          <div className="font-medium text-sm">{community.owner.name}</div>
                          <div className="text-xs text-gray-400">{community.owner.position || 'Создатель'}</div>
                        </div>
                      </div>
                      <button className="text-xs px-2 py-1 bg-zinc-800 hover:bg-zinc-700 rounded transition">
                        Написать
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Center - Messages */}
          <div className="flex-1 flex flex-col">
            {/* Message Controls */}
            <div className="flex items-center justify-between mb-4 px-1">
              <div className="flex items-center space-x-2">
                <button className="px-3 py-1.5 bg-zinc-900 hover:bg-zinc-800 border border-yellow-600/20 rounded-lg text-sm transition flex items-center space-x-2">
                  <Pin size={14} />
                  <span>Закреплённые</span>
                </button>
                <button className="px-3 py-1.5 bg-zinc-900 hover:bg-zinc-800 border border-yellow-600/20 rounded-lg text-sm transition flex items-center space-x-2">
                  <FileText size={14} />
                  <span>Файлы</span>
                </button>
                <button className="px-3 py-1.5 bg-zinc-900 hover:bg-zinc-800 border border-yellow-600/20 rounded-lg text-sm transition flex items-center space-x-2">
                  <Calendar size={14} />
                  <span>События</span>
                </button>
              </div>
              
              <div className="text-sm text-gray-400">
                Сортировка: <span className="text-yellow-400">Последние</span>
              </div>
            </div>

            {/* Messages Container */}
            <div 
              ref={messagesContainerRef}
              onScroll={handleScroll}
              className="flex-1 bg-zinc-950/95 backdrop-blur-sm border border-yellow-600/20 rounded-xl p-4 overflow-y-auto"
            >
              <div className="space-y-4">
                {posts.map((post) => (
                  <div key={post.id} className="group hover:bg-zinc-900/50 rounded-xl p-4 transition-all">
                    {/* Пост (оставляем как было) */}
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-start space-x-3">
                        <div className="relative">
                          <div className={`w-10 h-10 bg-gradient-to-r ${post.roleColor} rounded-full flex items-center justify-center`}>
                            <span className="font-bold text-sm">
                              {post.author.split(' ').map(n => n[0]).join('')}
                            </span>
                          </div>
                          {post.isPinned && (
                            <Pin className="absolute -top-1 -right-1 text-yellow-400" size={12} />
                          )}
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center space-x-2 mb-1">
                            <h4 className="font-bold">{post.author}</h4>
                            <span className={`px-2 py-0.5 bg-gradient-to-r ${post.roleColor} text-white rounded text-xs font-bold`}>
                              {post.role}
                            </span>
                            <span className="text-xs text-gray-400">{post.time}</span>
                          </div>
                          <div className="text-gray-300 whitespace-pre-line text-sm leading-relaxed">
                            {post.content}
                          </div>
                          
                          {/* Attachments */}
                          {post.attachments && (
                            <div className="mt-3 flex flex-wrap gap-2">
                              {post.attachments.map((file, idx) => (
                                <div key={idx} className="px-3 py-2 bg-zinc-900 border border-yellow-600/20 rounded-lg text-sm">
                                  📎 {file}
                                </div>
                              ))}
                            </div>
                          )}
                          
                          {/* Reactions */}
                          {post.reactions && Object.keys(post.reactions).length > 0 && (
                            <div className="mt-3 flex flex-wrap gap-2">
                              {Object.entries(post.reactions).map(([emoji, count]) => (
                                <button
                                  key={emoji}
                                  onClick={() => handleReaction(post.id, emoji)}
                                  className="px-2 py-1 bg-zinc-900 hover:bg-zinc-800 border border-yellow-600/20 rounded-lg text-sm transition"
                                >
                                  {emoji} {count}
                                </button>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>
                      
                      <div className="opacity-0 group-hover:opacity-100 transition-opacity">
                        <button className="p-1.5 hover:bg-zinc-800 rounded">
                          <MoreVertical size={16} className="text-gray-400" />
                        </button>
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex items-center justify-between mt-3 pt-3 border-t border-yellow-600/10">
                      <div className="flex items-center space-x-4">
                        <button 
                          onClick={() => handleLike(post.id)}
                          className={`flex items-center space-x-2 px-3 py-1.5 rounded-lg transition ${
                            post.isLiked 
                              ? 'bg-yellow-600/20 text-yellow-400' 
                              : 'hover:bg-zinc-900 text-gray-400'
                          }`}
                        >
                          <ThumbsUp size={14} className={post.isLiked ? 'fill-yellow-400' : ''} />
                          <span className="text-sm">{post.likes}</span>
                        </button>
                        
                        <button className="flex items-center space-x-2 px-3 py-1.5 hover:bg-zinc-900 text-gray-400 rounded-lg transition">
                          <MessageSquare size={14} />
                          <span className="text-sm">{post.comments}</span>
                        </button>
                        
                        <div className="flex items-center space-x-1">
                          {quickReactions.map((reaction) => (
                            <button
                              key={reaction}
                              onClick={() => handleReaction(post.id, reaction)}
                              className="p-1 hover:scale-125 transition-transform"
                            >
                              {reaction}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
                <div ref={messagesEndRef} />
              </div>
            </div>

            {/* Input - Enhanced */}
            <div className="mt-4 bg-zinc-950/95 backdrop-blur-sm border border-yellow-600/20 rounded-xl p-4">
              <div className="flex items-end space-x-3">
                <div className="flex-1">
                  {/* Quick Actions */}
                  <div className="flex items-center space-x-2 mb-2">
                    <button className="p-1.5 hover:bg-zinc-800 rounded-lg transition">
                      <ImageIcon size={18} className="text-yellow-400" />
                    </button>
                    <button className="p-1.5 hover:bg-zinc-800 rounded-lg transition">
                      <Paperclip size={18} className="text-yellow-400" />
                    </button>
                    <button className="p-1.5 hover:bg-zinc-800 rounded-lg transition">
                      <Video size={18} className="text-yellow-400" />
                    </button>
                    <button className="p-1.5 hover:bg-zinc-800 rounded-lg transition">
                      <Mic size={18} className="text-yellow-400" />
                    </button>
                    <button className="p-1.5 hover:bg-zinc-800 rounded-lg transition">
                      <Smile size={18} className="text-yellow-400" />
                    </button>
                  </div>
                  
                  {/* Text Input */}
                  <div className="relative">
                    <textarea
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      onKeyPress={handleKeyPress}
                      placeholder="Напишите сообщение... (Shift+Enter для новой строки)"
                      className="w-full bg-zinc-900 border border-yellow-600/20 rounded-xl p-4 pr-24 focus:outline-none focus:ring-2 focus:ring-yellow-500/50 min-h-[80px] max-h-[200px] resize-none text-sm"
                      rows={2}
                    />
                    <div className="absolute right-4 bottom-4 flex items-center space-x-2">
                      <span className="text-xs text-gray-500">
                        {message.length}/1000
                      </span>
                      <button
                        onClick={handleSendMessage}
                        disabled={!message.trim()}
                        className={`p-2.5 rounded-xl transition-all ${
                          message.trim()
                            ? 'bg-gradient-to-r from-yellow-600 to-yellow-500 hover:from-yellow-500 hover:to-yellow-400 text-black hover:scale-105'
                            : 'bg-zinc-900 text-gray-500 cursor-not-allowed'
                        }`}
                      >
                        <Send size={18} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Sidebar - Enhanced */}
          <div className="w-72 flex-shrink-0 sticky top-16 h-[calc(100vh-160px)]">
            <div className="bg-zinc-950/95 backdrop-blur-sm border border-yellow-600/20 rounded-xl p-5 h-full overflow-y-auto">
              {/* Online Members */}
              <div className="mb-6">
                <h3 className="font-bold text-yellow-400 mb-3 flex items-center">
                  <Circle size={16} className="mr-2 text-green-400" />
                  Онлайн сейчас
                </h3>
                <div className="space-y-2">
                  {onlineMembers.map((member) => (
                    <div key={member.id} className="flex items-center justify-between p-2 hover:bg-zinc-900 rounded-lg transition">
                      <div className="flex items-center space-x-3">
                        <div className="relative">
                          <div className="w-8 h-8 bg-zinc-800 rounded-full flex items-center justify-center">
                            <span className="text-xs font-bold">
                              {member.name.split(' ').map(n => n[0]).join('')}
                            </span>
                          </div>
                          <div className={`absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full border-2 border-zinc-950 ${
                            member.status === 'online' ? 'bg-green-500' :
                            member.status === 'idle' ? 'bg-yellow-500' :
                            'bg-red-500'
                          }`}></div>
                        </div>
                        <div>
                          <div className="font-medium text-sm">{member.name}</div>
                          <div className="text-xs text-gray-400">{member.role}</div>
                        </div>
                      </div>
                      <button className="text-xs px-2 py-1 bg-zinc-800 hover:bg-zinc-700 rounded transition">
                        Написать
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Upcoming Events */}
              <div className="mb-6">
                <h4 className="font-bold text-yellow-400 mb-3 flex items-center">
                  <Calendar size={16} className="mr-2" />
                  Ближайшие события
                </h4>
                <div className="space-y-2">
                  {[
                    { title: 'Хакатон Web3', date: '15-16 дек', type: 'online' },
                    { title: 'Митап React', date: '20 дек', type: 'offline' },
                    { title: 'Нетворкинг', date: '22 дек', type: 'online' }
                  ].map((event, idx) => (
                    <div key={idx} className="p-3 bg-zinc-900/50 rounded-lg hover:bg-zinc-900 transition cursor-pointer group">
                      <div className="flex items-center justify-between mb-1">
                        <div className="font-medium text-sm group-hover:text-yellow-400 transition">
                          {event.title}
                        </div>
                        <span className="text-xs px-2 py-0.5 bg-zinc-800 rounded">
                          {event.type === 'online' ? '🌐' : '🏢'}
                        </span>
                      </div>
                      <div className="text-xs text-gray-400">{event.date}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Community Stats */}
              <div>
                <h4 className="font-bold text-yellow-400 mb-3">Статистика чата</h4>
                <div className="space-y-3">
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-gray-400">Сообщений сегодня</span>
                      <span className="font-medium">127</span>
                    </div>
                    <div className="w-full bg-zinc-900 rounded-full h-1.5">
                      <div className="bg-yellow-500 h-1.5 rounded-full" style={{ width: '75%' }}></div>
                    </div>
                  </div>
                  
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-gray-400">Активных участников</span>
                      <span className="font-medium text-green-400">{community.onlineCount || 0}</span>
                    </div>
                    <div className="w-full bg-zinc-900 rounded-full h-1.5">
                      <div className="bg-green-500 h-1.5 rounded-full" style={{ 
                        width: `${Math.min(100, (community.onlineCount || 0) / community.membersCount * 100)}%` 
                      }}></div>
                    </div>
                  </div>
                  
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-gray-400">Новых за неделю</span>
                      <span className="font-medium">47</span>
                    </div>
                    <div className="w-full bg-zinc-900 rounded-full h-1.5">
                      <div className="bg-blue-500 h-1.5 rounded-full" style={{ width: '40%' }}></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CommunityPage;