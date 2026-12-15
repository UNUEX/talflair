import React, { useState, useEffect } from 'react';
import { 
  Users, UserPlus, Search, MoreVertical, MessageCircle, 
  UserMinus, Check, X, Filter, UserCheck, UserX, Clock,
  ChevronRight, Mail, Video, Phone, Calendar, MapPin,
  LucideIcon, Sun, Moon
} from 'lucide-react';

// Type Definitions
type FriendStatus = 'online' | 'offline';
type FriendCategory = 'close' | 'work' | 'family' | 'school' | 'other';
type ButtonVariant = 'primary' | 'secondary' | 'danger' | 'success';

interface Friend {
  id: number;
  name: string;
  username: string;
  avatar: string;
  mutualFriends: number;
  status: FriendStatus;
  lastActive: string;
  category: FriendCategory;
  location: string;
  email: string;
}

interface Suggestion {
  id: number;
  name: string;
  username: string;
  avatar: string;
  mutualFriends: number;
  category: FriendCategory;
  location: string;
}

interface FriendRequest {
  id: number;
  name: string;
  username: string;
  avatar: string;
  mutualFriends: number;
  requestedAt: string;
}

interface Tab {
  id: string;
  label: string;
  icon: LucideIcon;
  count: number;
}

interface FriendsPageProps {
  isDarkMode?: boolean;
}

// Skeleton Loading Component with dark mode support
const FriendCardSkeleton = ({ isDarkMode = false }: { isDarkMode?: boolean }) => (
  <div className={`p-5 rounded-xl border animate-pulse ${
    isDarkMode 
      ? 'bg-gray-800 border-gray-700' 
      : 'bg-white border-gray-100'
  }`}>
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-4">
        <div className={`w-14 h-14 rounded-full ${
          isDarkMode ? 'bg-gray-700' : 'bg-gray-200'
        }`}></div>
        <div className="space-y-2">
          <div className={`h-4 rounded w-32 ${
            isDarkMode ? 'bg-gray-700' : 'bg-gray-200'
          }`}></div>
          <div className={`h-3 rounded w-24 ${
            isDarkMode ? 'bg-gray-700' : 'bg-gray-200'
          }`}></div>
          <div className={`h-3 rounded w-20 ${
            isDarkMode ? 'bg-gray-700' : 'bg-gray-200'
          }`}></div>
        </div>
      </div>
      <div className="flex gap-2">
        <div className={`w-10 h-10 rounded-lg ${
          isDarkMode ? 'bg-gray-700' : 'bg-gray-200'
        }`}></div>
        <div className={`w-10 h-10 rounded-lg ${
          isDarkMode ? 'bg-gray-700' : 'bg-gray-200'
        }`}></div>
      </div>
    </div>
  </div>
);

// Friend Category Badge with dark mode support
const CategoryBadge = ({ category, isDarkMode = false }: { 
  category: FriendCategory; 
  isDarkMode?: boolean 
}) => {
  const lightColors: Record<FriendCategory, string> = {
    close: 'bg-blue-50 text-blue-600 border-blue-100',
    work: 'bg-purple-50 text-purple-600 border-purple-100',
    family: 'bg-green-50 text-green-600 border-green-100',
    school: 'bg-amber-50 text-amber-600 border-amber-100',
    other: 'bg-gray-50 text-gray-600 border-gray-100'
  };

  const darkColors: Record<FriendCategory, string> = {
    close: 'bg-blue-900/30 text-blue-300 border-blue-800',
    work: 'bg-purple-900/30 text-purple-300 border-purple-800',
    family: 'bg-green-900/30 text-green-300 border-green-800',
    school: 'bg-amber-900/30 text-amber-300 border-amber-800',
    other: 'bg-gray-800 text-gray-300 border-gray-700'
  };

  const colors = isDarkMode ? darkColors : lightColors;

  return (
    <span className={`px-3 py-1 rounded-full text-xs font-medium border ${colors[category]}`}>
      {category.charAt(0).toUpperCase() + category.slice(1)}
    </span>
  );
};

// Action Button Component with dark mode support
interface ActionButtonProps {
  icon: LucideIcon;
  label: string;
  variant?: ButtonVariant;
  onClick: () => void;
  isDarkMode?: boolean;
}

const ActionButton = ({ 
  icon: Icon, 
  label, 
  variant = 'secondary', 
  onClick,
  isDarkMode = false 
}: ActionButtonProps) => {
  const lightVariants: Record<ButtonVariant, string> = {
    primary: 'bg-gray-900 text-white hover:bg-gray-800',
    secondary: 'bg-gray-100 text-gray-700 hover:bg-gray-200',
    danger: 'bg-red-50 text-red-600 hover:bg-red-100',
    success: 'bg-green-50 text-green-600 hover:bg-green-100'
  };

  const darkVariants: Record<ButtonVariant, string> = {
    primary: 'bg-gray-700 text-white hover:bg-gray-600',
    secondary: 'bg-gray-800 text-gray-200 hover:bg-gray-700',
    danger: 'bg-red-900/30 text-red-300 hover:bg-red-900/40',
    success: 'bg-green-900/30 text-green-300 hover:bg-green-900/40'
  };

  const variants = isDarkMode ? darkVariants : lightVariants;

  return (
    <button
      onClick={onClick}
      className={`px-4 py-2 rounded-lg transition-all duration-200 flex items-center gap-2 text-sm font-medium ${variants[variant]}`}
    >
      <Icon className="w-4 h-4" />
      {label}
    </button>
  );
};

export default function EnhancedFriendsPage({ isDarkMode = false }: FriendsPageProps) {
  const [activeTab, setActiveTab] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<FriendCategory | 'all'>('all');
  const [showFilters, setShowFilters] = useState(false);
  const [friendRequests, setFriendRequests] = useState<FriendRequest[]>([]);

  // Enhanced friend data structure
  const [friends, setFriends] = useState<Friend[]>([
    { 
      id: 1, 
      name: 'Emma Wilson', 
      username: '@emmaw', 
      avatar: '👩‍💼', 
      mutualFriends: 12, 
      status: 'online',
      lastActive: 'Just now',
      category: 'close',
      location: 'San Francisco, CA',
      email: 'emma@example.com'
    },
    { 
      id: 2, 
      name: 'James Chen', 
      username: '@jchen', 
      avatar: '👨‍💻', 
      mutualFriends: 8, 
      status: 'offline',
      lastActive: '2 hours ago',
      category: 'work',
      location: 'New York, NY',
      email: 'james@example.com'
    },
    { 
      id: 3, 
      name: 'Sofia Rodriguez', 
      username: '@sofia_r', 
      avatar: '👩‍🎨', 
      mutualFriends: 15, 
      status: 'online',
      lastActive: 'Just now',
      category: 'school',
      location: 'Miami, FL',
      email: 'sofia@example.com'
    },
    { 
      id: 4, 
      name: 'Marcus Johnson', 
      username: '@mjohnson', 
      avatar: '👨‍🔬', 
      mutualFriends: 5, 
      status: 'online',
      lastActive: '30 min ago',
      category: 'close',
      location: 'Chicago, IL',
      email: 'marcus@example.com'
    },
    { 
      id: 5, 
      name: 'Aisha Patel', 
      username: '@aisha.p', 
      avatar: '👩‍⚕️', 
      mutualFriends: 20, 
      status: 'offline',
      lastActive: '1 day ago',
      category: 'family',
      location: 'Boston, MA',
      email: 'aisha@example.com'
    },
    { 
      id: 6, 
      name: 'Lucas Kim', 
      username: '@lucask', 
      avatar: '👨‍🎓', 
      mutualFriends: 10, 
      status: 'online',
      lastActive: 'Just now',
      category: 'work',
      location: 'Seattle, WA',
      email: 'lucas@example.com'
    }
  ]);

  const suggestions: Suggestion[] = [
    { 
      id: 7, 
      name: 'Nina Shah', 
      username: '@ninashah', 
      avatar: '👩‍🏫', 
      mutualFriends: 18,
      category: 'school',
      location: 'Austin, TX'
    },
    { 
      id: 8, 
      name: 'Oliver Brown', 
      username: '@oliver_b', 
      avatar: '👨‍🎨', 
      mutualFriends: 7,
      category: 'other',
      location: 'Portland, OR'
    },
    { 
      id: 9, 
      name: 'Zara Ahmed', 
      username: '@zara.a', 
      avatar: '👩‍💼', 
      mutualFriends: 14,
      category: 'work',
      location: 'Denver, CO'
    }
  ];

  const requests: FriendRequest[] = [
    { 
      id: 10, 
      name: 'Daniel Lee', 
      username: '@dan_lee', 
      avatar: '👨‍💼', 
      mutualFriends: 3,
      requestedAt: '2 days ago'
    },
    { 
      id: 11, 
      name: 'Isabella Garcia', 
      username: '@bella_g', 
      avatar: '👩‍🔬', 
      mutualFriends: 9,
      requestedAt: '1 day ago'
    }
  ];

  // Filter friends based on search and category
  const filteredFriends = friends.filter(friend => {
    const matchesSearch = friend.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         friend.username.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || friend.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  // Get unique categories for filter
  const categories: Array<FriendCategory | 'all'> = ['all', ...new Set(friends.map(f => f.category))];

  // Simulate loading
  useEffect(() => {
    if (searchQuery) {
      setIsLoading(true);
      const timer = setTimeout(() => setIsLoading(false), 500);
      return () => clearTimeout(timer);
    }
  }, [searchQuery]);

  // Handle friend actions
  const handleRemoveFriend = (friendId: number) => {
    setFriends(friends.filter(f => f.id !== friendId));
  };

  const handleAcceptRequest = (requestId: number) => {
    const request = requests.find(r => r.id === requestId);
    if (request) {
      const newFriend: Friend = {
        ...request,
        status: 'online',
        category: 'other',
        lastActive: 'Just now',
        location: 'Unknown',
        email: `${request.username.replace('@', '')}@example.com`
      };
      setFriends([...friends, newFriend]);
      setFriendRequests(requests.filter(r => r.id !== requestId));
    }
  };

  const handleDeclineRequest = (requestId: number) => {
    setFriendRequests(requests.filter(r => r.id !== requestId));
  };

  const handleAddFriend = (suggestionId: number) => {
    // In a real app, this would make an API call
    alert(`Friend request sent to suggestion ${suggestionId}`);
  };

  const tabs: Tab[] = [
    { id: 'all', label: 'All Friends', icon: Users, count: friends.length },
    { id: 'suggestions', label: 'Suggestions', icon: UserPlus, count: suggestions.length },
    { id: 'requests', label: 'Requests', icon: UserCheck, count: requests.length }
  ];

  // Theme classes
  const bgClass = isDarkMode 
    ? 'bg-gradient-to-b from-gray-900 to-gray-800' 
    : 'bg-gradient-to-b from-gray-50 to-white';
  
  const headerBgClass = isDarkMode 
    ? 'bg-gray-900 border-gray-800' 
    : 'bg-white border-gray-100';
  
  const cardBgClass = isDarkMode 
    ? 'bg-gray-800 border-gray-700 hover:border-gray-600' 
    : 'bg-white border-gray-100 hover:border-gray-200';
    
  const textClass = isDarkMode 
    ? 'text-gray-100' 
    : 'text-gray-900';
    
  const mutedTextClass = isDarkMode 
    ? 'text-gray-400' 
    : 'text-gray-500';
    
  const inputBgClass = isDarkMode 
    ? 'bg-gray-800 border-gray-700 focus:ring-gray-700 focus:border-gray-600' 
    : 'bg-gray-50 border-gray-200 focus:ring-gray-900 focus:border-transparent';

  const emptyStateBgClass = isDarkMode 
    ? 'bg-gray-800' 
    : 'bg-gray-100';

  return (
    <div className={`min-h-screen ${bgClass} transition-colors duration-300`}>
      {/* Header */}
      <div className={`${headerBgClass} border-b sticky top-0 z-10 transition-colors duration-300`}>
        <div className="max-w-6xl mx-auto px-6 py-6">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-4">
              <div className={`p-3 rounded-xl ${isDarkMode ? 'bg-gray-700' : 'bg-gray-900'}`}>
                <Users className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className={`text-2xl font-semibold ${textClass}`}>Friends</h1>
                <p className={`text-sm ${mutedTextClass} mt-1`}>
                  {friends.length} connections · {requests.length} pending requests
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className={`p-2 rounded-lg ${isDarkMode ? 'bg-gray-800' : 'bg-gray-100'}`}>
                {isDarkMode ? (
                  <Sun className="w-5 h-5 text-yellow-400" />
                ) : (
                  <Moon className="w-5 h-5 text-gray-600" />
                )}
              </div>
              <button className={`p-3 rounded-xl transition-all duration-200 hover:${isDarkMode ? 'bg-gray-700' : 'bg-gray-50'}`}>
                <UserPlus className={`w-5 h-5 ${mutedTextClass}`} />
              </button>
              <button className={`p-3 rounded-xl transition-all duration-200 hover:${isDarkMode ? 'bg-gray-700' : 'bg-gray-50'}`}>
                <MoreVertical className={`w-5 h-5 ${mutedTextClass}`} />
              </button>
            </div>
          </div>

          {/* Search and Filter */}
          <div className="flex items-center gap-4">
            <div className="flex-1 relative">
              <Search className={`absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 ${mutedTextClass}`} />
              <input
                type="text"
                placeholder="Search by name, username, or location..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className={`w-full pl-12 pr-4 py-3 rounded-xl focus:outline-none focus:ring-2 transition-all text-sm ${inputBgClass}`}
              />
            </div>
            <button
              onClick={() => setShowFilters(!showFilters)}
              className={`p-3 rounded-xl border transition-all duration-200 flex items-center gap-2 ${
                showFilters 
                  ? `${isDarkMode ? 'bg-gray-700 text-white border-gray-600' : 'bg-gray-900 text-white border-gray-900'}` 
                  : `${isDarkMode ? 'bg-gray-800 text-gray-300 border-gray-700 hover:border-gray-600' : 'bg-white text-gray-600 border-gray-200 hover:border-gray-300'}`
              }`}
            >
              <Filter className="w-5 h-5" />
              <span className="text-sm font-medium">Filter</span>
            </button>
          </div>

          {/* Category Filters */}
          {showFilters && (
            <div className="mt-4 pb-2 flex gap-2 overflow-x-auto">
              {categories.map(category => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-lg whitespace-nowrap transition-all duration-200 ${
                    selectedCategory === category
                      ? `${isDarkMode ? 'bg-gray-700 text-white' : 'bg-gray-900 text-white'}`
                      : `${isDarkMode ? 'bg-gray-800 text-gray-300 hover:bg-gray-700' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`
                  }`}
                >
                  {category === 'all' ? 'All Friends' : category.charAt(0).toUpperCase() + category.slice(1)}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Tabs */}
      <div className={`${isDarkMode ? 'bg-gray-900/80' : 'bg-white/80'} backdrop-blur-sm border-b ${isDarkMode ? 'border-gray-800' : 'border-gray-100'} sticky top-[152px] z-10 transition-colors duration-300`}>
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex gap-8">
            {tabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`py-4 px-1 flex items-center gap-2 transition-all duration-200 relative ${
                  activeTab === tab.id
                    ? textClass
                    : `${mutedTextClass} hover:${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`
                }`}
              >
                <tab.icon className="w-5 h-5" />
                <span className="font-medium">{tab.label}</span>
                <span className={`text-sm px-2 py-1 rounded-full ${
                  activeTab === tab.id 
                    ? `${isDarkMode ? 'bg-gray-700 text-white' : 'bg-gray-900 text-white'}` 
                    : `${isDarkMode ? 'bg-gray-800 text-gray-400' : 'bg-gray-100 text-gray-600'}`
                }`}>
                  {tab.count}
                </span>
                {activeTab === tab.id && (
                  <div className={`absolute bottom-0 left-0 right-0 h-0.5 ${isDarkMode ? 'bg-gray-700' : 'bg-gray-900'}`}></div>
                )}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-6xl mx-auto px-6 py-8 transition-colors duration-300">
        {isLoading ? (
          <div className="space-y-3">
            {[1, 2, 3].map(i => <FriendCardSkeleton key={i} isDarkMode={isDarkMode} />)}
          </div>
        ) : (
          <>
            {activeTab === 'all' && (
              <div>
                <div className="flex items-center justify-between mb-6">
                  <h2 className={`text-lg font-semibold ${textClass}`}>
                    {selectedCategory === 'all' ? 'All Friends' : selectedCategory.charAt(0).toUpperCase() + selectedCategory.slice(1)}
                    <span className={`font-normal ml-2 ${mutedTextClass}`}>({filteredFriends.length})</span>
                  </h2>
                  <button className={`text-sm ${mutedTextClass} hover:${textClass} flex items-center gap-1`}>
                    Sort by: Recently active <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {filteredFriends.map(friend => (
                    <div key={friend.id} className={`p-5 rounded-xl border hover:shadow-lg transition-all duration-300 ${cardBgClass}`}>
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex items-center gap-3">
                          <div className="relative">
                            <div className={`w-16 h-16 rounded-full flex items-center justify-center text-3xl ${
                              isDarkMode 
                                ? 'bg-gradient-to-br from-gray-700 to-gray-600' 
                                : 'bg-gradient-to-br from-gray-100 to-gray-200'
                            }`}>
                              {friend.avatar}
                            </div>
                            {friend.status === 'online' && (
                              <div className="absolute bottom-1 right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-gray-800"></div>
                            )}
                          </div>
                          <div>
                            <h3 className={`font-semibold ${textClass}`}>{friend.name}</h3>
                            <p className={`text-sm ${mutedTextClass}`}>{friend.username}</p>
                            <div className="flex items-center gap-2 mt-2">
                              <CategoryBadge category={friend.category} isDarkMode={isDarkMode} />
                              <span className={`text-xs flex items-center gap-1 ${
                                friend.status === 'online' ? 'text-green-500' : mutedTextClass
                              }`}>
                                <Clock className="w-3 h-3" />
                                {friend.lastActive}
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                      
                      <div className="space-y-3 mb-4">
                        <div className={`flex items-center gap-2 text-sm ${mutedTextClass}`}>
                          <Users className="w-4 h-4" />
                          <span>{friend.mutualFriends} mutual friends</span>
                        </div>
                        <div className={`flex items-center gap-2 text-sm ${mutedTextClass}`}>
                          <MapPin className="w-4 h-4" />
                          <span>{friend.location}</span>
                        </div>
                      </div>

                      <div className="flex gap-2 pt-4 border-t border-gray-100">
                        <ActionButton 
                          icon={MessageCircle} 
                          label="Message" 
                          variant="primary"
                          onClick={() => console.log('Message', friend.id)}
                          isDarkMode={isDarkMode}
                        />
                        <ActionButton 
                          icon={Video} 
                          label="Call"
                          variant="secondary"
                          onClick={() => console.log('Call', friend.id)}
                          isDarkMode={isDarkMode}
                        />
                        <ActionButton 
                          icon={UserMinus} 
                          label="Remove"
                          variant="danger"
                          onClick={() => handleRemoveFriend(friend.id)}
                          isDarkMode={isDarkMode}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'suggestions' && (
              <div className="space-y-4">
                <div className="flex items-center justify-between mb-6">
                  <h2 className={`text-lg font-semibold ${textClass}`}>
                    People You May Know
                  </h2>
                  <button className={`text-sm ${mutedTextClass} hover:${textClass} flex items-center gap-1`}>
                    See all <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {suggestions.map(person => (
                    <div key={person.id} className={`p-5 rounded-xl border hover:shadow-lg transition-all duration-300 ${cardBgClass}`}>
                      <div className="text-center">
                        <div className={`w-20 h-20 rounded-full flex items-center justify-center text-4xl mx-auto mb-4 ${
                          isDarkMode 
                            ? 'bg-gradient-to-br from-gray-700 to-gray-600' 
                            : 'bg-gradient-to-br from-gray-100 to-gray-200'
                        }`}>
                          {person.avatar}
                        </div>
                        <h3 className={`font-semibold ${textClass}`}>{person.name}</h3>
                        <p className={`text-sm ${mutedTextClass} mb-2`}>{person.username}</p>
                        <div className={`flex items-center justify-center gap-2 mb-4 ${mutedTextClass}`}>
                          <Users className="w-4 h-4" />
                          <span className="text-sm">{person.mutualFriends} mutual friends</span>
                        </div>
                        <div className={`flex items-center justify-center gap-2 mb-6 ${mutedTextClass}`}>
                          <MapPin className="w-4 h-4" />
                          <span className="text-sm">{person.location}</span>
                        </div>
                        <div className="flex gap-2">
                          <button
                            onClick={() => handleAddFriend(person.id)}
                            className={`flex-1 px-4 py-3 rounded-lg transition-colors flex items-center justify-center gap-2 font-medium ${
                              isDarkMode 
                                ? 'bg-gray-700 text-white hover:bg-gray-600' 
                                : 'bg-gray-900 text-white hover:bg-gray-800'
                            }`}
                          >
                            <UserPlus className="w-4 h-4" />
                            Add Friend
                          </button>
                          <button className={`p-3 rounded-lg transition-colors ${
                            isDarkMode 
                              ? 'bg-gray-800 text-gray-300 hover:bg-gray-700' 
                              : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                          }`}>
                            <MoreVertical className="w-5 h-5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'requests' && (
              <div className="space-y-4">
                <div className="flex items-center justify-between mb-6">
                  <h2 className={`text-lg font-semibold ${textClass}`}>
                    Friend Requests
                  </h2>
                  {requests.length > 0 && (
                    <button className={`text-sm ${mutedTextClass} hover:${textClass}`}>
                      View all requests
                    </button>
                  )}
                </div>

                {requests.length === 0 ? (
                  <div className={`text-center py-12 rounded-xl ${emptyStateBgClass}`}>
                    <div className={`w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 ${
                      isDarkMode ? 'bg-gray-700' : 'bg-gray-200'
                    }`}>
                      <UserCheck className={`w-8 h-8 ${mutedTextClass}`} />
                    </div>
                    <h3 className={`text-lg font-medium mb-2 ${textClass}`}>No pending requests</h3>
                    <p className={mutedTextClass}>When someone sends you a friend request, it will appear here.</p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {requests.map(person => (
                      <div key={person.id} className={`p-5 rounded-xl border hover:shadow-md transition-all ${cardBgClass}`}>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-4">
                            <div className={`w-16 h-16 rounded-full flex items-center justify-center text-3xl ${
                              isDarkMode 
                                ? 'bg-gradient-to-br from-gray-700 to-gray-600' 
                                : 'bg-gradient-to-br from-gray-100 to-gray-200'
                            }`}>
                              {person.avatar}
                            </div>
                            <div>
                              <h3 className={`font-semibold ${textClass}`}>{person.name}</h3>
                              <p className={`text-sm ${mutedTextClass}`}>{person.username}</p>
                              <div className="flex items-center gap-4 mt-2">
                                <span className={`text-sm ${mutedTextClass} flex items-center gap-1`}>
                                  <Users className="w-4 h-4" />
                                  {person.mutualFriends} mutual friends
                                </span>
                                <span className={`text-xs ${mutedTextClass} flex items-center gap-1`}>
                                  <Clock className="w-3 h-3" />
                                  {person.requestedAt}
                                </span>
                              </div>
                            </div>
                          </div>
                          <div className="flex gap-2">
                            <button
                              onClick={() => handleAcceptRequest(person.id)}
                              className={`px-6 py-3 rounded-lg transition-colors flex items-center gap-2 ${
                                isDarkMode 
                                  ? 'bg-gray-700 text-white hover:bg-gray-600' 
                                  : 'bg-gray-900 text-white hover:bg-gray-800'
                              }`}
                            >
                              <Check className="w-4 h-4" />
                              Accept
                            </button>
                            <button
                              onClick={() => handleDeclineRequest(person.id)}
                              className={`p-3 rounded-lg transition-colors ${
                                isDarkMode 
                                  ? 'bg-gray-800 text-gray-300 hover:bg-gray-700' 
                                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                              }`}
                            >
                              <X className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </>
        )}
      </div>

      {/* Quick Actions Footer */}
      <div className="fixed bottom-6 right-6 flex flex-col gap-2">
        <button className={`p-4 rounded-full shadow-lg transition-all hover:scale-105 ${
          isDarkMode 
            ? 'bg-gray-700 text-white hover:bg-gray-600' 
            : 'bg-gray-900 text-white hover:bg-gray-800'
        }`}>
          <UserPlus className="w-6 h-6" />
        </button>
        <button className={`p-4 rounded-full shadow-lg transition-all hover:scale-105 ${
          isDarkMode 
            ? 'bg-gray-800 text-gray-300 border-gray-700 hover:bg-gray-700' 
            : 'bg-white text-gray-600 border-gray-200 hover:bg-gray-50'
        } border`}>
          <Mail className="w-6 h-6" />
        </button>
      </div>
    </div>
  );
}