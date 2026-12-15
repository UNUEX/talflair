import React, { useState, useEffect } from 'react';
import { Search, Bell, BellOff, Users, Plus, TrendingUp, Filter, Grid, List, X, Check, MoreVertical, Sparkles, Hash, Clock, UserPlus } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface Group {
  id: number;
  name: string;
  avatar: string;
  members: string;
  description?: string;
  notifications: boolean;
  new?: number;
  tags?: string[];
  activity?: string;
  trending?: boolean;
  isNew?: boolean;
  color?: string;
}

interface CommunityPageProps {
  isDarkMode?: boolean;
}

const CommunityPage: React.FC<CommunityPageProps> = ({ isDarkMode = false }) => {
  const [activeTab, setActiveTab] = useState('following');
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState<'list' | 'grid'>('list');
  const [selectedFilters, setSelectedFilters] = useState<string[]>([]);
  const [notificationsEnabled, setNotificationsEnabled] = useState<number[]>([1, 2, 4]);
  const [joinedGroups, setJoinedGroups] = useState<number[]>([1, 2, 3, 4, 5]);
  const [isSearchFocused, setIsSearchFocused] = useState(false);

  const followingGroups: Group[] = [
    {
      id: 1,
      name: 'Web Development',
      avatar: '💻',
      members: '45.2K',
      description: 'Modern web technologies and best practices',
      notifications: true,
      new: 3,
      tags: ['React', 'NextJS', 'TypeScript'],
      activity: 'Active now',
      trending: true,
      color: '#3B82F6'
    },
    {
      id: 2,
      name: 'UI/UX Design',
      avatar: '🎨',
      members: '32.8K',
      description: 'Design principles, tools, and inspiration',
      notifications: true,
      new: 0,
      tags: ['Figma', 'Prototyping', 'Design Systems'],
      activity: '5 min ago',
      color: '#8B5CF6'
    },
    {
      id: 3,
      name: 'Travel Asia',
      avatar: '✈️',
      members: '128K',
      description: 'Travel tips and cultural experiences',
      notifications: false,
      new: 0,
      tags: ['Backpacking', 'Culture', 'Food'],
      activity: '1 hour ago',
      trending: true,
      isNew: true,
      color: '#10B981'
    },
    {
      id: 4,
      name: 'Startups',
      avatar: '🚀',
      members: '89.5K',
      description: 'Entrepreneurship and growth strategies',
      notifications: true,
      new: 5,
      tags: ['VC', 'Product', 'Marketing'],
      activity: 'Active now',
      color: '#F59E0B'
    },
    {
      id: 5,
      name: 'Photography',
      avatar: '📸',
      members: '67.2K',
      description: 'Techniques, gear, and photo sharing',
      notifications: false,
      new: 0,
      tags: ['Landscape', 'Editing', 'Portrait'],
      activity: '2 hours ago',
      color: '#EF4444'
    }
  ];

  const suggestedGroups: Group[] = [
    {
      id: 6,
      name: 'React Developers',
      avatar: '⚛️',
      members: '56.3K',
      description: 'Advanced React patterns and optimization',
      tags: ['Hooks', 'Performance', 'Suspense'],
      trending: true,
      color: '#0EA5E9',
      notifications: false
    },
    {
      id: 7,
      name: 'Digital Marketing',
      avatar: '📱',
      members: '92.1K',
      description: 'SEO, social media, and growth marketing',
      tags: ['SEO', 'Content', 'Analytics'],
      color: '#8B5CF6',
      notifications: false
    },
    {
      id: 8,
      name: 'Coffee Lovers',
      avatar: '☕',
      members: '43.8K',
      description: 'Brewing techniques and bean discussions',
      tags: ['Brewing', 'Roasting', 'Equipment'],
      isNew: true,
      color: '#92400E',
      notifications: false
    },
    {
      id: 9,
      name: 'Fitness & Health',
      avatar: '💪',
      members: '78.9K',
      description: 'Workout routines and wellness tips',
      tags: ['Training', 'Nutrition', 'Wellness'],
      trending: true,
      color: '#059669',
      notifications: false
    }
  ];

  const filterTags = ['Trending', 'New', 'Tech', 'Creative', 'Lifestyle', 'Business'];

  const toggleNotifications = (groupId: number) => {
    if (notificationsEnabled.includes(groupId)) {
      setNotificationsEnabled(prev => prev.filter(id => id !== groupId));
    } else {
      setNotificationsEnabled(prev => [...prev, groupId]);
    }
  };

  const joinGroup = (groupId: number) => {
    if (joinedGroups.includes(groupId)) {
      setJoinedGroups(prev => prev.filter(id => id !== groupId));
    } else {
      setJoinedGroups(prev => [...prev, groupId]);
    }
  };

  const toggleFilter = (filter: string) => {
    if (selectedFilters.includes(filter)) {
      setSelectedFilters(prev => prev.filter(f => f !== filter));
    } else {
      setSelectedFilters(prev => [...prev, filter]);
    }
  };

  const filteredGroups = followingGroups.filter(group => {
    const matchesSearch = group.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         group.description?.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         group.tags?.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    
    const matchesFilters = selectedFilters.length === 0 || 
      selectedFilters.some(filter => 
        filter === 'Trending' ? group.trending :
        filter === 'New' ? group.isNew :
        group.tags?.includes(filter)
      );
    
    return matchesSearch && matchesFilters;
  });

  const GroupCard = ({ group, isFollowing = false }: { group: Group; isFollowing?: boolean }) => (
    <motion.div
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      whileHover={{ 
        y: -2,
        transition: { duration: 0.2 }
      }}
      className={`
        ${isDarkMode 
          ? 'bg-gray-800 border-gray-700 hover:shadow-gray-900/50' 
          : 'bg-white border-gray-100 hover:shadow-lg'
        } 
        rounded-2xl border overflow-hidden transition-all duration-300 cursor-pointer group
      `}
      style={{ 
        borderLeft: `4px solid ${group.color || (isDarkMode ? '#374151' : '#E5E7EB')}`,
        boxShadow: isDarkMode ? '0 1px 3px rgba(0,0,0,0.3)' : '0 1px 3px rgba(0,0,0,0.02)'
      }}
    >
      <div className="p-6">
        <div className="flex items-start justify-between mb-5">
          <div className="flex items-center gap-4">
            <div 
              className="w-12 h-12 flex items-center justify-center rounded-xl text-2xl transition-transform duration-300 group-hover:scale-110"
              style={{ 
                backgroundColor: `${group.color}${isDarkMode ? '20' : '10'}`,
                color: group.color
              }}
            >
              {group.avatar}
            </div>
            <div>
              <div className="flex items-center gap-2 mb-1">
                <h3 className={`font-semibold text-lg ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                  {group.name}
                </h3>
                <div className="flex gap-1">
                  {group.trending && (
                    <span className={`
                      inline-flex items-center gap-1 px-2 py-0.5 text-xs rounded-full border
                      ${isDarkMode 
                        ? 'bg-amber-900/30 text-amber-300 border-amber-800' 
                        : 'bg-gradient-to-r from-amber-50 to-orange-50 text-amber-700 border-amber-200'
                      }
                    `}>
                      <TrendingUp className="w-3 h-3" />
                      Trending
                    </span>
                  )}
                  {group.isNew && (
                    <span className={`
                      px-2 py-0.5 text-xs rounded-full border
                      ${isDarkMode 
                        ? 'bg-emerald-900/30 text-emerald-300 border-emerald-800' 
                        : 'bg-emerald-50 text-emerald-700 border-emerald-200'
                      }
                    `}>
                      New
                    </span>
                  )}
                </div>
              </div>
              <p className={`text-sm flex items-center gap-1 ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                <Users className="w-4 h-4" />
                {group.members} members
              </p>
            </div>
          </div>
          
          {isFollowing ? (
            <button
              onClick={(e) => {
                e.stopPropagation();
                toggleNotifications(group.id);
              }}
              className={`
                p-2 rounded-xl transition-all duration-300
                ${notificationsEnabled.includes(group.id)
                  ? isDarkMode 
                    ? 'bg-blue-900/30 text-blue-400 hover:bg-blue-900/50' 
                    : 'bg-blue-50 text-blue-600 hover:bg-blue-100'
                  : isDarkMode 
                    ? 'bg-gray-700 text-gray-400 hover:bg-gray-600 hover:text-gray-300' 
                    : 'bg-gray-50 text-gray-400 hover:bg-gray-100 hover:text-gray-600'
                }
              `}
            >
              {notificationsEnabled.includes(group.id) ? (
                <Bell className="w-5 h-5" />
              ) : (
                <BellOff className="w-5 h-5" />
              )}
            </button>
          ) : (
            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={(e) => {
                e.stopPropagation();
                joinGroup(group.id);
              }}
              className={`
                px-4 py-2 rounded-xl font-medium transition-all duration-300 flex items-center gap-2
                ${joinedGroups.includes(group.id)
                  ? isDarkMode 
                    ? 'bg-gray-700 text-gray-300 hover:bg-gray-600' 
                    : 'bg-gray-50 text-gray-700 hover:bg-gray-100'
                  : isDarkMode 
                    ? 'bg-gray-900 text-white hover:bg-gray-800' 
                    : 'bg-gray-900 text-white hover:bg-gray-800'
                }
              `}
            >
              {joinedGroups.includes(group.id) ? (
                <>
                  <Check className="w-4 h-4" />
                  Joined
                </>
              ) : (
                <>
                  <UserPlus className="w-4 h-4" />
                  Join
                </>
              )}
            </motion.button>
          )}
        </div>

        <p className={`text-sm mb-5 line-clamp-2 font-light ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>
          {group.description}
        </p>

        <div className="flex flex-wrap gap-2 mb-5">
          {group.tags?.map((tag, index) => (
            <span
              key={index}
              className={`
                px-3 py-1.5 text-xs rounded-lg border transition-colors
                ${isDarkMode 
                  ? 'bg-gray-700/50 text-gray-300 border-gray-600 hover:border-gray-500' 
                  : 'bg-gray-50 text-gray-700 border-gray-200 hover:border-gray-300'
                }
              `}
            >
              <Hash className="w-3 h-3 inline mr-1 opacity-60" />
              {tag}
            </span>
          ))}
        </div>

        <div className={`flex items-center justify-between pt-5 border-t ${isDarkMode ? 'border-gray-700' : 'border-gray-100'}`}>
          <div className={`flex items-center gap-2 text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
            <Clock className="w-4 h-4" />
            {group.activity || 'Recent activity'}
          </div>
          {group.new && group.new > 0 && (
            <motion.span
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="inline-flex items-center justify-center w-6 h-6 bg-blue-500 text-white text-xs font-medium rounded-full"
            >
              {group.new}
            </motion.span>
          )}
        </div>
      </div>
    </motion.div>
  );

  const GroupGrid = ({ groups, isFollowing = false }: { groups: Group[]; isFollowing?: boolean }) => (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <AnimatePresence>
        {groups.map((group) => (
          <GroupCard key={group.id} group={group} isFollowing={isFollowing} />
        ))}
      </AnimatePresence>
    </div>
  );

  const GroupList = ({ groups, isFollowing = false }: { groups: Group[]; isFollowing?: boolean }) => (
    <div className="space-y-3">
      <AnimatePresence>
        {groups.map((group) => (
          <motion.div
            key={group.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            whileHover={{ x: 4 }}
            className={`
              rounded-xl border p-5 hover:shadow-md transition-all duration-300 group
              ${isDarkMode 
                ? 'bg-gray-800 border-gray-700 hover:shadow-gray-900/30' 
                : 'bg-white border-gray-100 hover:shadow-md'
              }
            `}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div 
                  className="w-10 h-10 flex items-center justify-center rounded-lg text-xl"
                  style={{ 
                    backgroundColor: `${group.color}${isDarkMode ? '20' : '10'}`,
                    color: group.color
                  }}
                >
                  {group.avatar}
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className={`font-semibold text-sm ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                      {group.name}
                    </h3>
                    {group.trending && (
                      <TrendingUp className={`w-3 h-3 ${isDarkMode ? 'text-amber-400' : 'text-amber-500'}`} />
                    )}
                  </div>
                  <p className={`text-xs flex items-center gap-1 ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                    <Users className="w-3 h-3" />
                    {group.members} members
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                {isFollowing ? (
                  <button
                    onClick={() => toggleNotifications(group.id)}
                    className={`
                      p-2 rounded-lg transition-colors
                      ${notificationsEnabled.includes(group.id)
                        ? isDarkMode 
                          ? 'bg-blue-900/30 text-blue-400' 
                          : 'bg-blue-50 text-blue-600'
                        : isDarkMode 
                          ? 'bg-gray-700 text-gray-400' 
                          : 'bg-gray-50 text-gray-400'
                      }
                    `}
                  >
                    {notificationsEnabled.includes(group.id) ? (
                      <Bell className="w-4 h-4" />
                    ) : (
                      <BellOff className="w-4 h-4" />
                    )}
                  </button>
                ) : (
                  <button
                    onClick={() => joinGroup(group.id)}
                    className={`
                      px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300
                      ${joinedGroups.includes(group.id)
                        ? isDarkMode 
                          ? 'bg-gray-700 text-gray-300 hover:bg-gray-600' 
                          : 'bg-gray-50 text-gray-700 hover:bg-gray-100'
                        : isDarkMode 
                          ? 'bg-gray-900 text-white hover:bg-gray-800' 
                          : 'bg-gray-900 text-white hover:bg-gray-800'
                      }
                    `}
                  >
                    {joinedGroups.includes(group.id) ? 'Joined' : 'Join'}
                  </button>
                )}
              </div>
            </div>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );

  return (
    <div className={`
      min-h-screen transition-colors duration-300
      ${isDarkMode 
        ? 'bg-gradient-to-b from-gray-900/50 to-gray-900' 
        : 'bg-gradient-to-b from-gray-50/50 to-white'
      }
    `}>
      {/* Header */}
      <div className={`
        sticky top-0 z-40 backdrop-blur-xl border-b transition-colors duration-300
        ${isDarkMode 
          ? 'bg-gray-900/90 border-gray-800' 
          : 'bg-white/90 border-gray-100/50'
        }
      `}>
        <div className="max-w-7xl mx-auto px-6 py-6">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-8">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-3">
                <div className={`
                  w-10 h-10 rounded-xl flex items-center justify-center
                  ${isDarkMode 
                    ? 'bg-gradient-to-br from-gray-800 to-gray-900' 
                    : 'bg-gradient-to-br from-gray-900 to-gray-800'
                  }
                `}>
                  <Users className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h1 className={`text-3xl font-light tracking-tight ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                    Groups
                  </h1>
                  <p className={`text-sm mt-1 font-light ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                    Communities around shared interests
                  </p>
                </div>
              </div>

              {/* Search */}
              <div className="relative max-w-xl">
                <motion.div
                  animate={{
                    boxShadow: isSearchFocused 
                      ? isDarkMode 
                        ? '0 10px 40px rgba(0,0,0,0.3)'
                        : '0 10px 40px rgba(0,0,0,0.05)'
                      : '0 1px 3px rgba(0,0,0,0.02)'
                  }}
                  className="relative"
                >
                  <Search className={`absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 ${isDarkMode ? 'text-gray-500' : 'text-gray-400'}`} />
                  <input
                    type="text"
                    placeholder="Search groups, topics, or interests..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    onFocus={() => setIsSearchFocused(true)}
                    onBlur={() => setIsSearchFocused(false)}
                    className={`
                      w-full pl-14 pr-12 py-4 rounded-2xl border focus:outline-none text-sm font-light 
                      placeholder-gray-400 transition-all duration-300
                      ${isDarkMode 
                        ? 'bg-gray-800 border-gray-700 focus:border-gray-600 placeholder-gray-500 text-white' 
                        : 'bg-white border-gray-200 focus:border-gray-300 placeholder-gray-400 text-gray-900'
                      }
                    `}
                  />
                  {searchQuery && (
                    <button
                      onClick={() => setSearchQuery('')}
                      className={`absolute right-5 top-1/2 -translate-y-1/2 transition-colors ${isDarkMode ? 'text-gray-500 hover:text-gray-400' : 'text-gray-300 hover:text-gray-400'}`}
                    >
                      <X className="w-5 h-5" />
                    </button>
                  )}
                </motion.div>
                
                {/* Search Suggestions */}
                <AnimatePresence>
                  {isSearchFocused && searchQuery && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className={`
                        absolute top-full mt-2 w-full rounded-2xl border shadow-lg py-3
                        ${isDarkMode 
                          ? 'bg-gray-800 border-gray-700 shadow-gray-900/50' 
                          : 'bg-white border-gray-200 shadow-lg'
                        }
                      `}
                    >
                      <div className={`px-4 py-2 text-xs font-medium ${isDarkMode ? 'text-gray-500' : 'text-gray-400'}`}>
                        SUGGESTIONS
                      </div>
                      {[...followingGroups, ...suggestedGroups]
                        .filter(g => g.name.toLowerCase().includes(searchQuery.toLowerCase()))
                        .slice(0, 3)
                        .map(group => (
                          <button
                            key={group.id}
                            onClick={() => setSearchQuery(group.name)}
                            className={`
                              w-full px-4 py-3 text-left flex items-center gap-3 transition-colors
                              ${isDarkMode 
                                ? 'hover:bg-gray-700/50' 
                                : 'hover:bg-gray-50'
                              }
                            `}
                          >
                            <div 
                              className="w-8 h-8 rounded-lg flex items-center justify-center"
                              style={{ backgroundColor: `${group.color}${isDarkMode ? '20' : '10'}`, color: group.color }}
                            >
                              {group.avatar}
                            </div>
                            <div>
                              <div className={`font-medium text-sm ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                                {group.name}
                              </div>
                              <div className={`text-xs ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                                {group.members} members
                              </div>
                            </div>
                          </button>
                        ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className={`
                text-white px-6 py-3.5 rounded-xl font-medium transition-all duration-300 
                flex items-center gap-2.5 shadow-sm hover:shadow
                ${isDarkMode 
                  ? 'bg-gradient-to-r from-gray-800 to-gray-900 hover:from-gray-700 hover:to-gray-800 shadow-gray-900/50' 
                  : 'bg-gradient-to-r from-gray-900 to-gray-800 hover:from-gray-800 hover:to-gray-700'
                }
              `}
            >
              <Plus className="w-5 h-5" />
              Create Group
            </motion.button>
          </div>

          {/* Tabs & Controls */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div className={`flex gap-2 border-b ${isDarkMode ? 'border-gray-800' : 'border-gray-100'}`}>
              {['following', 'discover'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`relative px-1 pb-4 font-medium text-sm transition-colors capitalize ${
                    activeTab === tab
                      ? isDarkMode ? 'text-white' : 'text-gray-900'
                      : isDarkMode ? 'text-gray-400 hover:text-gray-300' : 'text-gray-400 hover:text-gray-600'
                  }`}
                >
                  {tab}
                  {activeTab === tab && (
                    <motion.div
                      layoutId="activeTab"
                      className={`absolute bottom-0 left-0 right-0 h-0.5 rounded-full ${
                        isDarkMode ? 'bg-blue-500' : 'bg-gray-900'
                      }`}
                    />
                  )}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-3">
              {/* View Mode Toggle */}
              <div className={`flex p-1 rounded-xl ${isDarkMode ? 'bg-gray-800' : 'bg-gray-100'}`}>
                <button
                  onClick={() => setViewMode('list')}
                  className={`
                    p-2 rounded-lg transition-all duration-300
                    ${viewMode === 'list' 
                      ? isDarkMode ? 'bg-gray-700 shadow-sm' : 'bg-white shadow-sm'
                      : isDarkMode ? 'hover:bg-gray-700/50' : 'hover:bg-gray-200/50'
                    }
                  `}
                >
                  <List className={`w-4 h-4 ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`} />
                </button>
                <button
                  onClick={() => setViewMode('grid')}
                  className={`
                    p-2 rounded-lg transition-all duration-300
                    ${viewMode === 'grid' 
                      ? isDarkMode ? 'bg-gray-700 shadow-sm' : 'bg-white shadow-sm'
                      : isDarkMode ? 'hover:bg-gray-700/50' : 'hover:bg-gray-200/50'
                    }
                  `}
                >
                  <Grid className={`w-4 h-4 ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`} />
                </button>
              </div>

              {/* Filter Button */}
              <div className="relative">
                <button
                  onClick={() => setSelectedFilters([])}
                  className={`
                    flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium 
                    transition-colors border
                    ${isDarkMode 
                      ? 'bg-gray-800 border-gray-700 text-gray-300 hover:bg-gray-700' 
                      : 'bg-gray-50 border-gray-200 text-gray-700 hover:bg-gray-100'
                    }
                  `}
                >
                  <Filter className="w-4 h-4" />
                  Filters
                  {selectedFilters.length > 0 && (
                    <span className={`
                      text-xs px-1.5 py-0.5 rounded-full min-w-[20px]
                      ${isDarkMode 
                        ? 'bg-blue-500 text-white' 
                        : 'bg-gray-900 text-white'
                      }
                    `}>
                      {selectedFilters.length}
                    </span>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Stats Bar */}
        <div className={`flex items-center gap-8 mb-10 pb-6 border-b ${isDarkMode ? 'border-gray-800' : 'border-gray-100'}`}>
          <div className="flex items-center gap-3">
            <div className={`text-2xl font-light ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
              {followingGroups.length + joinedGroups.length}
            </div>
            <div className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
              Groups joined
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className={`text-2xl font-light ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
              {notificationsEnabled.length}
            </div>
            <div className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
              Active notifications
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Sparkles className={`w-5 h-5 ${isDarkMode ? 'text-gray-500' : 'text-gray-400'}`} />
            <div className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
              {suggestedGroups.filter(g => g.trending).length} trending
            </div>
          </div>
        </div>

        {/* Quick Filters */}
        <AnimatePresence>
          <div className="flex flex-wrap gap-2 mb-10">
            {filterTags.map((filter) => (
              <motion.button
                key={filter}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => toggleFilter(filter)}
                className={`
                  px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-300 border
                  ${selectedFilters.includes(filter)
                    ? isDarkMode 
                      ? 'bg-gray-800 text-white border-gray-700' 
                      : 'bg-gray-900 text-white border-gray-900'
                    : isDarkMode 
                      ? 'bg-gray-800 text-gray-300 border-gray-700 hover:border-gray-600 hover:bg-gray-700' 
                      : 'bg-white text-gray-700 border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                  }
                `}
              >
                {filter}
              </motion.button>
            ))}
          </div>
        </AnimatePresence>

        {/* Active Filters */}
        <AnimatePresence>
          {selectedFilters.length > 0 && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="mb-8 overflow-hidden"
            >
              <div className="flex items-center gap-3">
                <span className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                  Active filters:
                </span>
                <div className="flex flex-wrap gap-2">
                  {selectedFilters.map((filter) => (
                    <motion.span
                      key={filter}
                      initial={{ scale: 0.8, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ scale: 0.8, opacity: 0 }}
                      className={`
                        inline-flex items-center gap-2 px-3 py-1.5 text-sm rounded-lg
                        ${isDarkMode 
                          ? 'bg-gray-700 text-gray-300' 
                          : 'bg-gray-900 text-white'
                        }
                      `}
                    >
                      {filter}
                      <button
                        onClick={() => toggleFilter(filter)}
                        className={`
                          hover:opacity-70 transition-opacity
                          ${isDarkMode ? 'text-gray-300' : 'text-white'}
                        `}
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </motion.span>
                  ))}
                  <button
                    onClick={() => setSelectedFilters([])}
                    className={`
                      text-sm px-3 py-1.5 rounded-lg transition-colors
                      ${isDarkMode 
                        ? 'text-gray-400 hover:text-gray-300 hover:bg-gray-800' 
                        : 'text-gray-500 hover:text-gray-700 hover:bg-gray-100'
                      }
                    `}
                  >
                    Clear all
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Groups Content */}
        <motion.div
          key={`${activeTab}-${viewMode}-${selectedFilters.length}`}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          {activeTab === 'following' ? (
            filteredGroups.length > 0 ? (
              viewMode === 'grid' ? (
                <GroupGrid groups={filteredGroups} isFollowing={true} />
              ) : (
                <GroupList groups={filteredGroups} isFollowing={true} />
              )
            ) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center py-20"
              >
                <div className={`
                  w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-6
                  ${isDarkMode 
                    ? 'bg-gradient-to-br from-gray-800 to-gray-900' 
                    : 'bg-gradient-to-br from-gray-50 to-gray-100'
                  }
                `}>
                  <Users className={`w-8 h-8 ${isDarkMode ? 'text-gray-500' : 'text-gray-400'}`} />
                </div>
                <h3 className={`text-xl font-light mb-3 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                  No groups found
                </h3>
                <p className={`mb-8 max-w-md mx-auto font-light ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                  {searchQuery 
                    ? `No groups match "${searchQuery}"`
                    : selectedFilters.length > 0
                    ? 'No groups match your current filters'
                    : 'You haven\'t joined any groups yet'}
                </p>
                <div className="flex gap-3 justify-center">
                  {(searchQuery || selectedFilters.length > 0) && (
                    <button
                      onClick={() => {
                        setSearchQuery('');
                        setSelectedFilters([]);
                      }}
                      className={`
                        px-6 py-3 rounded-xl font-medium transition-colors
                        ${isDarkMode 
                          ? 'bg-gray-800 text-white hover:bg-gray-700' 
                          : 'bg-gray-900 text-white hover:bg-gray-800'
                        }
                      `}
                    >
                      Clear filters
                    </button>
                  )}
                  <button
                    onClick={() => setActiveTab('discover')}
                    className={`
                      px-6 py-3 border rounded-xl font-medium transition-colors
                      ${isDarkMode 
                        ? 'border-gray-700 text-gray-300 hover:bg-gray-800' 
                        : 'border-gray-200 text-gray-700 hover:bg-gray-50'
                      }
                    `}
                  >
                    Discover groups
                  </button>
                </div>
              </motion.div>
            )
          ) : (
            <>
              <div className="mb-8">
                <h2 className={`text-2xl font-light mb-2 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                  Suggested for you
                </h2>
                <p className={`font-light ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                  Based on your interests and activity
                </p>
              </div>
              {viewMode === 'grid' ? (
                <GroupGrid groups={suggestedGroups} />
              ) : (
                <GroupList groups={suggestedGroups} />
              )}
            </>
          )}
        </motion.div>
      </div>
    </div>
  );
};

export default CommunityPage;