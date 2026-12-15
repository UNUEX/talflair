// platform/components/DashboardPage.tsx
import React, { useState } from "react";
import { 
  FiUsers, 
  FiEye, 
  FiTrendingUp,
  FiBarChart,
  FiActivity,
  FiShare,
  FiMessageCircle,
  FiHeart,
  FiDollarSign,
  FiTarget,
  FiGlobe,
  FiChevronRight,
  FiChevronLeft,
  FiFilter,
  FiPlus,
  FiCalendar,
  FiClock,
  FiMapPin,
  FiCheck,
  FiMoreVertical,
  FiStar,
  FiAward,
  FiZap
} from "react-icons/fi";

interface AudienceSegment {
  label: string;
  value: number;
  color: string;
  gradient: string;
}

interface ContentMetric {
  id: number;
  title: string;
  category: string;
  value: string;
  trend: number;
  color: string;
  gradient: string;
  icon: React.ReactNode;
}

interface CalendarEvent {
  id: number;
  title: string;
  date: Date;
  time: string;
  type: 'meeting' | 'webinar' | 'deadline' | 'social' | 'personal';
  gradient: string;
}

const DashboardPage: React.FC = () => {
  const [audienceSegments] = useState<AudienceSegment[]>([
    { 
      label: "Female", 
      value: 20, 
      color: "#FF6B8B",
      gradient: "linear-gradient(135deg, #FF6B8B 0%, #FF8E53 100%)"
    },
    { 
      label: "Male", 
      value: 50, 
      color: "#6B8BFF",
      gradient: "linear-gradient(135deg, #6B8BFF 0%, #53CFF8 100%)"
    },
    { 
      label: "Other", 
      value: 30, 
      color: "#8BFF6B",
      gradient: "linear-gradient(135deg, #8BFF6B 0%, #53F8E8 100%)"
    },
  ]);

  const [contentMetrics] = useState<ContentMetric[]>([
    { 
      id: 1, 
      title: "Content Views", 
      category: "Blog", 
      value: "7.2K", 
      trend: 12.5,
      color: "#FF6B8B",
      gradient: "linear-gradient(135deg, rgba(255,107,139,0.1) 0%, rgba(255,142,83,0.1) 100%)",
      icon: <FiEye />
    },
    { 
      id: 2, 
      title: "Engagement Rate", 
      category: "Product", 
      value: "3.8K", 
      trend: 24.3,
      color: "#6B8BFF",
      gradient: "linear-gradient(135deg, rgba(107,139,255,0.1) 0%, rgba(83,207,248,0.1) 100%)",
      icon: <FiActivity />
    },
    { 
      id: 3, 
      title: "User Posts", 
      category: "User", 
      value: "2.1K", 
      trend: 8.2,
      color: "#8BFF6B",
      gradient: "linear-gradient(135deg, rgba(139,255,107,0.1) 0%, rgba(83,248,232,0.1) 100%)",
      icon: <FiUsers />
    },
    { 
      id: 4, 
      title: "Revenue Impact", 
      category: "Company", 
      value: "$6.4K", 
      trend: 18.7,
      color: "#FF8B6B",
      gradient: "linear-gradient(135deg, rgba(255,139,107,0.1) 0%, rgba(255,207,83,0.1) 100%)",
      icon: <FiDollarSign />
    },
  ]);

  const [currentDate, setCurrentDate] = useState(new Date());
  const [events, setEvents] = useState<CalendarEvent[]>([
    { 
      id: 1, 
      title: "Team Strategy Meeting", 
      date: new Date(2024, 1, 10), 
      time: "10:00 AM", 
      type: 'meeting', 
      gradient: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)"
    },
    { 
      id: 2, 
      title: "Product Launch Webinar", 
      date: new Date(2024, 1, 15), 
      time: "2:00 PM", 
      type: 'webinar', 
      gradient: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)"
    },
    { 
      id: 3, 
      title: "Content Deadline", 
      date: new Date(2024, 1, 20), 
      time: "6:00 PM", 
      type: 'deadline', 
      gradient: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)"
    },
    { 
      id: 4, 
      title: "Community Networking", 
      date: new Date(2024, 1, 8), 
      time: "4:30 PM", 
      type: 'social', 
      gradient: "linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)"
    },
    { 
      id: 5, 
      title: "Personal Development", 
      date: new Date(2024, 1, 12), 
      time: "3:00 PM", 
      type: 'personal', 
      gradient: "linear-gradient(135deg, #fa709a 0%, #fee140 100%)"
    },
  ]);
  
  const [newEvent, setNewEvent] = useState({
    title: "",
    date: "",
    time: "",
    type: "meeting" as CalendarEvent['type']
  });
  const [showEventForm, setShowEventForm] = useState(false);

  // Calendar functions
  const getDaysInMonth = (year: number, month: number) => {
    return new Date(year, month + 1, 0).getDate();
  };

  const getFirstDayOfMonth = (year: number, month: number) => {
    return new Date(year, month, 1).getDay();
  };

  const daysInMonth = getDaysInMonth(currentDate.getFullYear(), currentDate.getMonth());
  const firstDayOfMonth = getFirstDayOfMonth(currentDate.getFullYear(), currentDate.getMonth());
  
  const monthNames = ["January", "February", "March", "April", "May", "June", 
                     "July", "August", "September", "October", "November", "December"];
  
  // Исправлено: уникальные ключи для дней недели
  const weekDays = [
    { key: 'sun', label: 'S' },
    { key: 'mon', label: 'M' },
    { key: 'tue', label: 'T' },
    { key: 'wed', label: 'W' },
    { key: 'thu', label: 'T' },
    { key: 'fri', label: 'F' },
    { key: 'sat', label: 'S' }
  ];

  const goToPreviousMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
  };

  const goToNextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));
  };

  const getEventsForDay = (day: number) => {
    const dayDate = new Date(currentDate.getFullYear(), currentDate.getMonth(), day);
    return events.filter(event => 
      event.date.getDate() === dayDate.getDate() &&
      event.date.getMonth() === dayDate.getMonth() &&
      event.date.getFullYear() === dayDate.getFullYear()
    );
  };

  const handleAddEvent = () => {
    if (newEvent.title && newEvent.date && newEvent.time) {
      const gradients = {
        meeting: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
        webinar: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)",
        deadline: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)",
        social: "linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)",
        personal: "linear-gradient(135deg, #fa709a 0%, #fee140 100%)"
      };
      
      const newEventObj: CalendarEvent = {
        id: events.length + 1,
        title: newEvent.title,
        date: new Date(newEvent.date),
        time: newEvent.time,
        type: newEvent.type,
        gradient: gradients[newEvent.type]
      };
      
      setEvents([...events, newEventObj]);
      setNewEvent({ title: "", date: "", time: "", type: "meeting" });
      setShowEventForm(false);
    }
  };

  const deleteEvent = (id: number) => {
    setEvents(events.filter(event => event.id !== id));
  };

  const getEventTypeIcon = (type: CalendarEvent['type']) => {
    switch(type) {
      case 'meeting': return <FiUsers />;
      case 'webinar': return <FiGlobe />;
      case 'deadline': return <FiCheck />;
      case 'social': return <FiHeart />;
      case 'personal': return <FiStar />;
      default: return <FiCalendar />;
    }
  };

  return (
    <main className="ml-0 md:ml-34 p-6 pt-20 bg-gradient-to-br from-gray-50 via-white to-blue-50/30 dark:from-gray-900 dark:via-gray-900 dark:to-blue-900/10 min-h-screen">
      <div className="max-w-7xl mx-auto">
        
        {/* Minimal Header */}
        <div className="mb-10">
          <div className="flex items-start justify-between">
            <div>
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-2 h-8 rounded-full bg-gradient-to-b from-blue-500 to-purple-500" />
                <h1 className="text-3xl font-light text-gray-900 dark:text-white tracking-tight">Analytics Dashboard</h1>
              </div>
              <div className="flex items-center space-x-6">
                <div className="text-sm text-gray-600 dark:text-gray-400 bg-white/50 dark:bg-gray-800/50 px-3 py-1.5 rounded-full backdrop-blur-sm">
                  Real-time monitoring • Weekly report • Performance tracking
                </div>
                <div className="h-4 w-px bg-gradient-to-b from-transparent via-gray-300 dark:via-gray-700 to-transparent" />
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 rounded-full bg-gradient-to-r from-green-500 to-emerald-500 animate-pulse" />
                  <span className="text-sm text-gray-600 dark:text-gray-400">Live updates active</span>
                </div>
              </div>
            </div>
            <button className="px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl text-sm font-medium hover:opacity-90 transition-all duration-300 hover:scale-[1.02] shadow-lg shadow-blue-500/20 flex items-center group">
              <FiPlus className="mr-2 group-hover:rotate-90 transition-transform duration-300" />
              Generate Report
            </button>
          </div>
        </div>

        {/* Top Stats - Gradient Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <div className="relative overflow-hidden rounded-2xl p-6 bg-gradient-to-br from-white/80 to-white/20 dark:from-gray-900/80 dark:to-gray-900/20 backdrop-blur-sm border border-white/50 dark:border-gray-800/50">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-purple-500/5" />
            <div className="relative">
              <div className="text-4xl font-light text-gray-900 dark:text-white mb-2 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">23K</div>
              <div className="text-sm text-gray-600 dark:text-gray-400">Total Audience</div>
              <div className="flex items-center text-blue-500 text-xs mt-3">
                <FiTrendingUp className="mr-1" />
                +12.5% this month
              </div>
            </div>
          </div>
          
          {contentMetrics.map((metric) => (
            <div 
              key={metric.id}
              className="relative overflow-hidden rounded-2xl p-6 backdrop-blur-sm border border-white/50 dark:border-gray-800/50 group hover:scale-[1.02] transition-all duration-300"
              style={{ background: metric.gradient }}
            >
              <div className="absolute inset-0 bg-white/40 dark:bg-gray-900/40 backdrop-blur-sm" />
              <div className="relative">
                <div className="flex items-center justify-between mb-4">
                  <div className="p-2.5 rounded-xl bg-white/50 dark:bg-gray-900/50 backdrop-blur-sm group-hover:scale-110 transition-transform">
                    <div style={{ color: metric.color }}>{metric.icon}</div>
                  </div>
                  <span className={`text-sm font-medium ${metric.trend >= 0 ? 'text-green-500' : 'text-red-500'} bg-white/50 dark:bg-gray-900/50 backdrop-blur-sm px-2 py-1 rounded-full`}>
                    {metric.trend >= 0 ? '+' : ''}{metric.trend}%
                  </span>
                </div>
                <div className="text-2xl font-light text-gray-900 dark:text-white mb-1">{metric.value}</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">{metric.title}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Left Column - Analytics */}
          <div className="lg:col-span-2 space-y-8">
            {/* Audience Distribution */}
            <div className="relative overflow-hidden rounded-3xl p-8 bg-gradient-to-br from-white/80 to-white/20 dark:from-gray-900/80 dark:to-gray-900/20 backdrop-blur-sm border border-white/50 dark:border-gray-800/50">
              <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-blue-500/10 to-purple-500/10 rounded-full -translate-y-32 translate-x-32" />
              <div className="relative">
                <div className="flex items-center justify-between mb-8">
                  <div>
                    <div className="text-sm text-gray-600 dark:text-gray-400 uppercase tracking-wider mb-2 font-medium">Audience Distribution</div>
                    <div className="text-2xl font-light text-gray-900 dark:text-white">Demographic Overview</div>
                  </div>
                  <div className="p-3 rounded-xl bg-gradient-to-br from-blue-500/10 to-purple-500/10">
                    <FiUsers className="text-blue-500 dark:text-blue-400" />
                  </div>
                </div>
                
                {/* Progress Bars */}
                <div className="space-y-6">
                  {audienceSegments.map((segment) => (
                    <div key={segment.label} className="group">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center space-x-3">
                          <div 
                            className="w-3 h-3 rounded-full transition-transform group-hover:scale-125 shadow-lg"
                            style={{ background: segment.gradient }}
                          />
                          <span className="text-gray-700 dark:text-gray-300 font-medium">{segment.label}</span>
                        </div>
                        <div className="text-lg font-light text-gray-900 dark:text-white">{segment.value}%</div>
                      </div>
                      <div className="h-2 bg-gray-100/50 dark:bg-gray-800/50 rounded-full overflow-hidden backdrop-blur-sm">
                        <div 
                          className="h-full rounded-full transition-all duration-700 group-hover:shadow-lg"
                          style={{ 
                            width: `${segment.value}%`,
                            background: segment.gradient
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
                
                {/* Stats Grid */}
                <div className="grid grid-cols-3 gap-6 mt-10 pt-8 border-t border-gray-200/50 dark:border-gray-700/50">
                  <div className="text-center">
                    <div className="text-3xl font-light text-gray-900 dark:text-white mb-2">18.5K</div>
                    <div className="text-xs text-gray-600 dark:text-gray-400">Active Users</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-light text-gray-900 dark:text-white mb-2">89%</div>
                    <div className="text-xs text-gray-600 dark:text-gray-400">Retention</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-light text-gray-900 dark:text-white mb-2">4.2K</div>
                    <div className="text-xs text-gray-600 dark:text-gray-400">New This Month</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Content Performance */}
            <div className="relative overflow-hidden rounded-3xl p-8 bg-gradient-to-br from-white/80 to-white/20 dark:from-gray-900/80 dark:to-gray-900/20 backdrop-blur-sm border border-white/50 dark:border-gray-800/50">
              <div className="absolute bottom-0 left-0 w-64 h-64 bg-gradient-to-br from-green-500/10 to-cyan-500/10 rounded-full translate-y-32 -translate-x-32" />
              <div className="relative">
                <div className="flex items-center justify-between mb-8">
                  <div>
                    <div className="text-sm text-gray-600 dark:text-gray-400 uppercase tracking-wider mb-2 font-medium">Content Performance</div>
                    <div className="text-2xl font-light text-gray-900 dark:text-white">Top Performing Content</div>
                  </div>
                  <div className="p-3 rounded-xl bg-gradient-to-br from-green-500/10 to-cyan-500/10">
                    <FiBarChart className="text-green-500 dark:text-green-400" />
                  </div>
                </div>
                
                <div className="space-y-4">
                  {contentMetrics.map((metric) => (
                    <div 
                      key={metric.id}
                      className="group flex items-center justify-between p-4 rounded-2xl bg-white/30 dark:bg-gray-900/30 backdrop-blur-sm border border-white/50 dark:border-gray-800/50 hover:bg-white/50 dark:hover:bg-gray-900/50 transition-all duration-300 hover:scale-[1.01]"
                    >
                      <div className="flex items-center space-x-4">
                        <div 
                          className="p-3 rounded-xl group-hover:scale-110 transition-transform shadow-lg"
                          style={{ background: metric.gradient }}
                        >
                          <div style={{ color: metric.color }}>{metric.icon}</div>
                        </div>
                        <div>
                          <div className="font-medium text-gray-900 dark:text-white">{metric.title}</div>
                          <div className="text-sm text-gray-600 dark:text-gray-400">{metric.category}</div>
                        </div>
                      </div>
                      
                      <div className="flex items-center space-x-6">
                        <div className="text-right">
                          <div className="text-xl font-light text-gray-900 dark:text-white">{metric.value}</div>
                          <div className="text-xs text-gray-600 dark:text-gray-400">views</div>
                        </div>
                        <div className="flex items-center space-x-2">
                          <div 
                            className={`text-sm font-medium px-3 py-1 rounded-full ${metric.trend >= 0 ? 'text-green-500 bg-green-500/10' : 'text-red-500 bg-red-500/10'}`}
                          >
                            {metric.trend >= 0 ? '+' : ''}{metric.trend}%
                          </div>
                          <button className="opacity-0 group-hover:opacity-100 transition-opacity p-1 hover:bg-white/50 dark:hover:bg-gray-900/50 rounded-lg">
                            <FiChevronRight className="text-gray-400" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Calendar & Events */}
          <div className="space-y-8">
            {/* Calendar */}
            <div className="relative overflow-hidden rounded-3xl p-6 bg-gradient-to-br from-white/80 to-white/20 dark:from-gray-900/80 dark:to-gray-900/20 backdrop-blur-sm border border-white/50 dark:border-gray-800/50">
              <div className="absolute top-0 right-0 w-48 h-48 bg-gradient-to-br from-purple-500/10 to-pink-500/10 rounded-full -translate-y-24 translate-x-24" />
              <div className="relative">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <div className="text-sm text-gray-600 dark:text-gray-400 uppercase tracking-wider mb-1 font-medium">Calendar</div>
                    <div className="text-xl font-light text-gray-900 dark:text-white">
                      {monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <button 
                      onClick={goToPreviousMonth}
                      className="p-2.5 rounded-xl bg-white/50 dark:bg-gray-900/50 backdrop-blur-sm hover:scale-110 transition-transform"
                    >
                      <FiChevronLeft className="text-gray-500" />
                    </button>
                    <button 
                      onClick={goToNextMonth}
                      className="p-2.5 rounded-xl bg-white/50 dark:bg-gray-900/50 backdrop-blur-sm hover:scale-110 transition-transform"
                    >
                      <FiChevronRight className="text-gray-500" />
                    </button>
                  </div>
                </div>

                {/* Week Days Header - Исправлено */}
                <div className="grid grid-cols-7 gap-1 mb-4">
                  {weekDays.map((day) => (
                    <div key={day.key} className="text-center text-sm text-gray-600 dark:text-gray-400 py-2 font-medium">
                      {day.label}
                    </div>
                  ))}
                </div>

                {/* Calendar Grid */}
                <div className="grid grid-cols-7 gap-1">
                  {Array.from({ length: firstDayOfMonth }).map((_, index) => (
                    <div key={`empty-${index}`} className="h-12" />
                  ))}
                  
                  {Array.from({ length: daysInMonth }).map((_, index) => {
                    const day = index + 1;
                    const dayEvents = getEventsForDay(day);
                    const isToday = day === new Date().getDate() && 
                                   currentDate.getMonth() === new Date().getMonth() && 
                                   currentDate.getFullYear() === new Date().getFullYear();
                    
                    return (
                      <div
                        key={`day-${day}`}
                        className={`relative h-12 flex items-center justify-center text-sm rounded-xl cursor-pointer transition-all duration-300 group
                          ${isToday 
                            ? 'bg-gradient-to-br from-blue-500 to-purple-500 text-white shadow-lg shadow-blue-500/30' 
                            : 'text-gray-700 dark:text-gray-300 hover:bg-white/50 dark:hover:bg-gray-900/50'
                          }`}
                        onClick={() => {
                          setNewEvent(prev => ({ ...prev, date: `${currentDate.getFullYear()}-${String(currentDate.getMonth() + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}` }));
                          setShowEventForm(true);
                        }}
                      >
                        {day}
                        
                        {/* Event Indicators */}
                        {dayEvents.length > 0 && (
                          <div className="absolute bottom-1 left-1/2 -translate-x-1/2 flex space-x-1">
                            {dayEvents.slice(0, 3).map((event, idx) => (
                              <div
                                key={`event-indicator-${event.id}-${idx}`}
                                className="w-1.5 h-1.5 rounded-full shadow-sm"
                                style={{ background: event.gradient }}
                              />
                            ))}
                            {dayEvents.length > 3 && (
                              <div className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-gray-400 to-gray-600" />
                            )}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>

                {/* Add Event Button */}
                <button
                  onClick={() => setShowEventForm(true)}
                  className="w-full mt-6 py-3.5 border-2 border-dashed border-gray-300/50 dark:border-gray-700/50 rounded-xl text-gray-600 dark:text-gray-400 hover:border-blue-500/50 hover:text-blue-500 dark:hover:text-blue-400 transition-all duration-300 flex items-center justify-center group bg-white/30 dark:bg-gray-900/30 backdrop-blur-sm hover:scale-[1.02]"
                >
                  <FiPlus className="mr-2 group-hover:rotate-90 transition-transform duration-300" />
                  Add New Event
                </button>
              </div>
            </div>

            {/* Upcoming Events */}
            <div className="relative overflow-hidden rounded-3xl p-6 bg-gradient-to-br from-white/80 to-white/20 dark:from-gray-900/80 dark:to-gray-900/20 backdrop-blur-sm border border-white/50 dark:border-gray-800/50">
              <div className="absolute bottom-0 left-0 w-48 h-48 bg-gradient-to-br from-cyan-500/10 to-blue-500/10 rounded-full translate-y-24 -translate-x-24" />
              <div className="relative">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <div className="text-sm text-gray-600 dark:text-gray-400 uppercase tracking-wider mb-1 font-medium">Upcoming Events</div>
                    <div className="text-xl font-light text-gray-900 dark:text-white">This Month</div>
                  </div>
                  <div className="p-3 rounded-xl bg-gradient-to-br from-cyan-500/10 to-blue-500/10">
                    <FiCalendar className="text-cyan-500 dark:text-cyan-400" />
                  </div>
                </div>

                <div className="space-y-4">
                  {events
                    .filter(event => event.date.getMonth() === currentDate.getMonth() && event.date.getFullYear() === currentDate.getFullYear())
                    .sort((a, b) => a.date.getDate() - b.date.getDate())
                    .slice(0, 4)
                    .map((event) => (
                      <div 
                        key={`event-${event.id}`}
                        className="group p-4 rounded-2xl border border-white/50 dark:border-gray-800/50 bg-white/30 dark:bg-gray-900/30 backdrop-blur-sm hover:bg-white/50 dark:hover:bg-gray-900/50 transition-all duration-300 hover:scale-[1.02]"
                      >
                        <div className="flex items-start justify-between mb-3">
                          <div className="flex items-center space-x-3">
                            <div 
                              className="p-3 rounded-xl group-hover:scale-110 transition-transform shadow-lg"
                              style={{ background: event.gradient }}
                            >
                              <div className="text-white">{getEventTypeIcon(event.type)}</div>
                            </div>
                            <div>
                              <h4 className="font-medium text-gray-900 dark:text-white">{event.title}</h4>
                              <div className="flex items-center text-xs text-gray-600 dark:text-gray-400 mt-2">
                                <FiCalendar className="mr-1.5" />
                                {event.date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                                <span className="mx-2">•</span>
                                <FiClock className="mr-1.5" />
                                {event.time}
                              </div>
                            </div>
                          </div>
                          <button 
                            onClick={() => deleteEvent(event.id)}
                            className="opacity-0 group-hover:opacity-100 transition-opacity p-1.5 hover:bg-white/50 dark:hover:bg-gray-900/50 rounded-lg"
                          >
                            <FiMoreVertical className="text-gray-400" />
                          </button>
                        </div>
                        
                        <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-200/50 dark:border-gray-700/50">
                          <span 
                            className="text-xs px-3 py-1.5 rounded-full capitalize font-medium"
                            style={{ 
                              background: `${event.gradient}20`,
                              color: '#fff',
                              textShadow: '0 1px 2px rgba(0,0,0,0.1)'
                            }}
                          >
                            {event.type}
                          </span>
                          <button className="text-xs text-blue-500 dark:text-blue-400 hover:text-blue-600 dark:hover:text-blue-300 font-medium">
                            View details →
                          </button>
                        </div>
                      </div>
                    ))}
                  
                  {events.filter(e => e.date.getMonth() === currentDate.getMonth()).length === 0 && (
                    <div className="text-center py-8 text-gray-500 dark:text-gray-400">
                      <FiCalendar className="mx-auto mb-3 text-3xl text-gray-300 dark:text-gray-700" />
                      <p className="text-sm">No events scheduled</p>
                      <p className="text-xs mt-1">Click on a date to add an event</p>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Performance Score */}
            <div className="relative overflow-hidden rounded-3xl p-6 bg-gradient-to-br from-gray-900 to-black dark:from-gray-900 dark:to-black">
              <div className="absolute top-0 right-0 w-48 h-48 bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-full -translate-y-24 translate-x-24" />
              <div className="relative">
                <div className="text-white mb-6">
                  <div className="text-sm text-gray-300 mb-2 font-medium">Performance Score</div>
                  <div className="flex items-center justify-between">
                    <div className="text-4xl font-light bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">8.5</div>
                    <div className="text-sm text-green-400 bg-green-500/10 px-3 py-1 rounded-full">
                      <FiTrendingUp className="inline mr-1" />
                      +2.3 points
                    </div>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <div>
                    <div className="flex items-center justify-between text-sm text-gray-300 mb-2">
                      <span>Engagement Rate</span>
                      <span className="font-medium">156.8K</span>
                    </div>
                    <div className="h-1.5 bg-gray-800 rounded-full overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-green-500 to-emerald-500 rounded-full" style={{ width: '78%' }} />
                    </div>
                  </div>
                  
                  <div>
                    <div className="flex items-center justify-between text-sm text-gray-300 mb-2">
                      <span>Growth Rate</span>
                      <span className="font-medium">+24%</span>
                    </div>
                    <div className="h-1.5 bg-gray-800 rounded-full overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full" style={{ width: '62%' }} />
                    </div>
                  </div>
                  
                  <div>
                    <div className="flex items-center justify-between text-sm text-gray-300 mb-2">
                      <span>Content Quality</span>
                      <span className="font-medium">92%</span>
                    </div>
                    <div className="h-1.5 bg-gray-800 rounded-full overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-purple-500 to-pink-500 rounded-full" style={{ width: '92%' }} />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Insights */}
        <div className="mt-8 pt-8 border-t border-gray-200/50 dark:border-gray-700/50">
          <div className="text-sm text-gray-600 dark:text-gray-400 uppercase tracking-wider mb-6 font-medium">Key Insights</div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="relative overflow-hidden rounded-2xl p-6 bg-gradient-to-br from-white/80 to-white/20 dark:from-gray-900/80 dark:to-gray-900/20 backdrop-blur-sm border border-white/50 dark:border-gray-800/50 group hover:scale-[1.02] transition-all duration-300">
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-blue-500/10 to-cyan-500/10 rounded-full -translate-y-16 translate-x-16" />
              <div className="relative">
                <div className="text-lg font-light text-gray-900 dark:text-white mb-3">
                  Peak engagement occurs weekdays at 2-4 PM
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                  Schedule important posts during these hours for maximum visibility
                </div>
                <div className="flex items-center text-blue-500 text-xs font-medium">
                  <FiClock className="mr-2" />
                  Time optimization
                </div>
              </div>
            </div>
            
            <div className="relative overflow-hidden rounded-2xl p-6 bg-gradient-to-br from-white/80 to-white/20 dark:from-gray-900/80 dark:to-gray-900/20 backdrop-blur-sm border border-white/50 dark:border-gray-800/50 group hover:scale-[1.02] transition-all duration-300">
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-green-500/10 to-emerald-500/10 rounded-full -translate-y-16 translate-x-16" />
              <div className="relative">
                <div className="text-lg font-light text-gray-900 dark:text-white mb-3">
                  Video content drives 3x more engagement
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                  Consider increasing video content production by 40%
                </div>
                <div className="flex items-center text-green-500 text-xs font-medium">
                  <FiTrendingUp className="mr-2" />
                  Content strategy
                </div>
              </div>
            </div>
            
            <div className="relative overflow-hidden rounded-2xl p-6 bg-gradient-to-br from-white/80 to-white/20 dark:from-gray-900/80 dark:to-gray-900/20 backdrop-blur-sm border border-white/50 dark:border-gray-800/50 group hover:scale-[1.02] transition-all duration-300">
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-purple-500/10 to-pink-500/10 rounded-full -translate-y-16 translate-x-16" />
              <div className="relative">
                <div className="text-lg font-light text-gray-900 dark:text-white mb-3">
                  User-generated content = 45% new followers
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                  Encourage community participation and content sharing
                </div>
                <div className="flex items-center text-purple-500 text-xs font-medium">
                  <FiUsers className="mr-2" />
                  Community growth
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Add Event Form Modal */}
      {showEventForm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 backdrop-blur-sm">
          <div className="relative overflow-hidden rounded-3xl p-8 max-w-md w-full mx-4 bg-gradient-to-br from-white/90 to-white/70 dark:from-gray-900/90 dark:to-gray-900/70 backdrop-blur-sm border border-white/50 dark:border-gray-800/50">
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-blue-500/10 to-purple-500/10 rounded-full -translate-y-16 translate-x-16" />
            <div className="relative">
              <div className="flex items-center justify-between mb-6">
                <div className="text-xl font-light text-gray-900 dark:text-white">Add New Event</div>
                <button 
                  onClick={() => setShowEventForm(false)}
                  className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 p-1 hover:bg-white/50 dark:hover:bg-gray-900/50 rounded-lg"
                >
                  ✕
                </button>
              </div>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm text-gray-600 dark:text-gray-400 mb-2 font-medium">Event Title</label>
                  <input
                    type="text"
                    value={newEvent.title}
                    onChange={(e) => setNewEvent({...newEvent, title: e.target.value})}
                    className="w-full px-4 py-3 bg-white/50 dark:bg-gray-900/50 backdrop-blur-sm border border-gray-200/50 dark:border-gray-700/50 rounded-xl text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500/30"
                    placeholder="Team meeting, Webinar, etc."
                  />
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm text-gray-600 dark:text-gray-400 mb-2 font-medium">Date</label>
                    <input
                      type="date"
                      value={newEvent.date}
                      onChange={(e) => setNewEvent({...newEvent, date: e.target.value})}
                      className="w-full px-4 py-3 bg-white/50 dark:bg-gray-900/50 backdrop-blur-sm border border-gray-200/50 dark:border-gray-700/50 rounded-xl text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500/30"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm text-gray-600 dark:text-gray-400 mb-2 font-medium">Time</label>
                    <input
                      type="time"
                      value={newEvent.time}
                      onChange={(e) => setNewEvent({...newEvent, time: e.target.value})}
                      className="w-full px-4 py-3 bg-white/50 dark:bg-gray-900/50 backdrop-blur-sm border border-gray-200/50 dark:border-gray-700/50 rounded-xl text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500/30"
                    />
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm text-gray-600 dark:text-gray-400 mb-2 font-medium">Event Type</label>
                  <div className="grid grid-cols-5 gap-2">
                    {(['meeting', 'webinar', 'deadline', 'social', 'personal'] as const).map((type) => {
                      const gradients = {
                        meeting: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                        webinar: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)",
                        deadline: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)",
                        social: "linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)",
                        personal: "linear-gradient(135deg, #fa709a 0%, #fee140 100%)"
                      };
                      
                      return (
                        <button
                          key={type}
                          onClick={() => setNewEvent({...newEvent, type})}
                          className={`p-3 rounded-xl border transition-all duration-300 capitalize ${
                            newEvent.type === type
                              ? 'border-transparent text-white shadow-lg'
                              : 'border-gray-200/50 dark:border-gray-700/50 text-gray-500 dark:text-gray-400 hover:border-gray-300 dark:hover:border-gray-600'
                          }`}
                          style={newEvent.type === type ? { background: gradients[type] } : {}}
                        >
                          {getEventTypeIcon(type)}
                          <div className="text-xs mt-1.5">{type}</div>
                        </button>
                      );
                    })}
                  </div>
                </div>
                
                <div className="flex space-x-3 pt-6">
                  <button
                    onClick={handleAddEvent}
                    className="flex-1 py-3.5 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl font-medium hover:opacity-90 transition-all duration-300 hover:scale-[1.02] shadow-lg shadow-blue-500/30"
                  >
                    Add Event
                  </button>
                  <button
                    onClick={() => setShowEventForm(false)}
                    className="flex-1 py-3.5 border border-gray-200/50 dark:border-gray-700/50 text-gray-700 dark:text-gray-300 rounded-xl font-medium hover:bg-white/50 dark:hover:bg-gray-800/50 transition-all duration-300"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
};

export default DashboardPage;