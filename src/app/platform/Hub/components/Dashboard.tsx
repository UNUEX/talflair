// platform/Hub/components/Dashboard.tsx
"use client";
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import ApplicationsList from './ApplicationsList';
import {
  UserGroupIcon,
  RocketLaunchIcon,
  LightBulbIcon,
  SparklesIcon,
  CalendarIcon,
  FolderIcon,
  GlobeAltIcon,
  BoltIcon,
  ChartBarIcon,
  ClockIcon,
  MagnifyingGlassIcon,
  EnvelopeIcon,
  CheckCircleIcon,
  DocumentTextIcon
} from '@heroicons/react/24/outline';

interface DashboardProps {
  teams: any[];
  events: any[];
  communities: any[];
  projects: any[];
  createdTeams: any[];
  createdEvents: any[];
  createdCommunities: any[];
  createdProjects: any[];
  loading: boolean;
  onTabSelect: (tab: 'teams' | 'initiatives' | 'projects' | 'creations' | 'applications') => void;
}

const Dashboard: React.FC<DashboardProps> = ({
  teams,
  events,
  communities,
  projects,
  createdTeams,
  createdEvents,
  createdCommunities,
  createdProjects,
  loading,
  onTabSelect
}) => {
  const router = useRouter();
  const [activeApplicationsTab, setActiveApplicationsTab] = useState<'projects' | 'teams' | 'events'>('projects');

  const stats = {
    totalActivities: teams.length + projects.length + events.length + communities.length,
    activeProjects: projects.filter(p => p.status === 'active').length,
    upcomingEvents: events.filter(e => new Date(e.startDate) > new Date()).length,
    teamMembers: teams.reduce((sum, t) => sum + (t.membersCount || 0), 0),
    pendingApplications: 0, // Можно добавить реальное число из API
  };

  const recentActivities = [
    ...createdTeams.slice(0, 2).map(t => ({ 
      ...t, 
      type: 'team', 
      icon: <UserGroupIcon className="w-4 h-4 text-white/80" />, 
      color: 'bg-white/5' 
    })),
    ...createdProjects.slice(0, 2).map(p => ({ 
      ...p, 
      type: 'project', 
      icon: <FolderIcon className="w-4 h-4 text-white/80" />, 
      color: 'bg-white/5' 
    })),
    ...createdEvents.slice(0, 2).map(e => ({ 
      ...e, 
      type: 'event', 
      icon: <CalendarIcon className="w-4 h-4 text-white/80" />, 
      color: 'bg-white/5' 
    })),
    ...createdCommunities.slice(0, 2).map(c => ({ 
      ...c, 
      type: 'community', 
      icon: <GlobeAltIcon className="w-4 h-4 text-white/80" />, 
      color: 'bg-white/5' 
    })),
  ].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()).slice(0, 4);

  const sections = [
    { 
      id: 'teams', 
      label: 'Teams', 
      count: teams.length, 
      icon: <UserGroupIcon className="w-5 h-5 text-white/80" />, 
      color: 'bg-white/5', 
      description: 'Team management' 
    },
    { 
      id: 'projects', 
      label: 'My Projects', 
      count: projects.length, 
      icon: <RocketLaunchIcon className="w-5 h-5 text-white/80" />, 
      color: 'bg-white/5', 
      description: 'Current tasks' 
    },
    { 
      id: 'initiatives', 
      label: 'Initiatives', 
      count: events.length + communities.length, 
      icon: <LightBulbIcon className="w-5 h-5 text-white/80" />, 
      color: 'bg-white/5', 
      description: 'Communities & events' 
    },
    { 
      id: 'creations', 
      label: 'Creations', 
      count: createdTeams.length + createdProjects.length + createdEvents.length + createdCommunities.length, 
      icon: <SparklesIcon className="w-5 h-5 text-white/80" />, 
      color: 'bg-white/5', 
      description: 'All activities' 
    },
    { 
      id: 'applications', 
      label: 'Applications', 
      count: stats.pendingApplications, 
      icon: <EnvelopeIcon className="w-5 h-5 text-white/80" />, 
      color: 'bg-white/5', 
      description: 'Your applications' 
    },
  ];

  const quickActions = [
    { 
      label: 'Create Team', 
      icon: <UserGroupIcon className="w-5 h-5 text-white/80" />, 
      path: '/store/team/create', 
      color: 'bg-white/5 hover:bg-white/10' 
    },
    { 
      label: 'New Project', 
      icon: <RocketLaunchIcon className="w-5 h-5 text-white/80" />, 
      path: '/store/services/create', 
      color: 'bg-white/5 hover:bg-white/10' 
    },
    { 
      label: 'New Initiative', 
      icon: <LightBulbIcon className="w-5 h-5 text-white/80" />, 
      path: '/store/events/create', 
      color: 'bg-white/5 hover:bg-white/10' 
    },
    { 
      label: 'My Applications', 
      icon: <DocumentTextIcon className="w-5 h-5 text-white/80" />, 
      path: '#', 
      color: 'bg-white/5 hover:bg-white/10',
      onClick: () => onTabSelect('applications')
    },
  ];

  const applicationTypes = [
    { id: 'projects', label: 'Project Applications', icon: <FolderIcon className="w-4 h-4" /> },
    { id: 'teams', label: 'Team Applications', icon: <UserGroupIcon className="w-4 h-4" /> },
    { id: 'events', label: 'Event Applications', icon: <CalendarIcon className="w-4 h-4" /> },
  ];

  const handleItemClick = (item: any, type: string) => {
    switch (type) {
      case 'team': router.push(`/store/team/${item._id}`); break;
      case 'event': router.push(`/store/events/${item._id}`); break;
      case 'community': router.push(`/store/community/${item._id}`); break;
      case 'project': router.push(`/store/services/${item._id}`); break;
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center py-20">
        <div className="relative">
          <div className="w-16 h-16 border-4 border-white/5 rounded-full"></div>
          <div className="absolute top-0 left-0 w-16 h-16 border-4 border-white/30 rounded-full animate-spin border-t-transparent"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Приветствие */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-2xl font-bold text-white mb-2">Welcome to Your Hub</h1>
            <p className="text-white/50">Control center for all your platform activities</p>
          </div>
          <div className="text-right">
            <div className="text-sm text-white/50">Total Statistics</div>
            <div className="text-2xl font-bold text-white">{stats.totalActivities} activities</div>
          </div>
        </div>
      </div>

      {/* Быстрые действия */}
      <div>
        <h2 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
          <BoltIcon className="w-5 h-5 text-white/80" />
          Quick Actions
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {quickActions.map((action, idx) => (
            <button
              key={idx}
              onClick={action.onClick || (() => router.push(action.path))}
              className={`p-3 rounded-xl border border-white/10 text-sm transition-all duration-200 hover:scale-[1.02] flex items-center gap-2 ${action.color}`}
            >
              <span className="text-lg">{action.icon}</span>
              <span className="text-white">{action.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Секции */}
      <div>
        <h2 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
          <ChartBarIcon className="w-5 h-5 text-white/80" />
          Your Sections
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
          {sections.map((section) => (
            <button
              key={section.id}
              onClick={() => onTabSelect(section.id as any)}
              className="group bg-white/5 rounded-xl border border-white/10 p-4 hover:border-white/20 hover:scale-[1.02] transition-all duration-200 text-left"
            >
              <div className="flex items-center justify-between mb-3">
                <div className={`w-10 h-10 rounded-lg ${section.color} flex items-center justify-center border border-white/10`}>
                  <span className="text-lg text-white/80">{section.icon}</span>
                </div>
                {section.id === 'applications' && stats.pendingApplications > 0 && (
                  <span className="text-xs px-2 py-1 rounded-full bg-red-500/20 text-red-400 border border-red-500/30">
                    {stats.pendingApplications}
                  </span>
                )}
              </div>
              <h3 className="font-bold text-white text-sm mb-1">{section.label}</h3>
              <p className="text-xs text-white/50">{section.description}</p>
            </button>
          ))}
        </div>
      </div>

      {/* Основной контент - заявки */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Недавняя активность */}
        <div>
          <h2 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
            <ClockIcon className="w-5 h-5 text-white/80" />
            Recent Activity
          </h2>
          <div className="space-y-3">
            {recentActivities.length > 0 ? (
              recentActivities.map((item, idx) => (
                <div
                  key={idx}
                  onClick={() => handleItemClick(item, item.type)}
                  className="group bg-white/5 rounded-lg border border-white/10 p-3 hover:border-white/20 cursor-pointer transition-all duration-200"
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${item.color} border border-white/10`}>
                      <span className="text-sm text-white/80">{item.icon}</span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="font-medium text-sm text-white truncate">
                        {item.name || item.title}
                      </div>
                      <div className="text-xs text-white/50 mt-0.5">
                        {item.type === 'team' ? 'Team' : 
                         item.type === 'project' ? 'Project' : 
                         item.type === 'event' ? 'Event' : 'Community'}
                      </div>
                    </div>
                    <div className="text-xs text-white/30">
                      {new Date(item.createdAt).toLocaleDateString('en-US')}
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="bg-white/5 rounded-lg border border-white/10 p-6 text-center">
                <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center mx-auto mb-3 border border-white/10">
                  <span className="text-xl text-white/30">📭</span>
                </div>
                <p className="text-white/50 text-sm">No activity yet</p>
              </div>
            )}
          </div>
        </div>

        {/* Заявки */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <EnvelopeIcon className="w-5 h-5 text-white/80" />
              Your Applications
            </h2>
            <button
              onClick={() => onTabSelect('applications')}
              className="text-sm text-white/60 hover:text-white transition"
            >
              View all →
            </button>
          </div>
          
          {/* Типы заявок */}
          <div className="flex gap-2 mb-4">
            {applicationTypes.map((type) => (
              <button
                key={type.id}
                onClick={() => setActiveApplicationsTab(type.id as any)}
                className={`px-3 py-1.5 rounded-lg text-xs flex items-center gap-1.5 transition ${
                  activeApplicationsTab === type.id
                    ? 'bg-white/10 text-white border border-white/20'
                    : 'bg-white/5 text-white/60 hover:bg-white/10 border border-white/10'
                }`}
              >
                <span className="text-sm">{type.icon}</span>
                {type.label}
              </button>
            ))}
          </div>
          
          {/* Контент заявок */}
          <div className="bg-white/5 rounded-xl border border-white/10 p-4">
            {activeApplicationsTab === 'projects' ? (
              <ApplicationsList />
            ) : activeApplicationsTab === 'teams' ? (
              <div className="text-center py-8">
                <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center mx-auto mb-3 border border-white/10">
                  <UserGroupIcon className="w-6 h-6 text-white/30" />
                </div>
                <p className="text-white/50 text-sm mb-2">No team applications</p>
                <p className="text-white/30 text-xs">Join teams to see applications here</p>
              </div>
            ) : (
              <div className="text-center py-8">
                <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center mx-auto mb-3 border border-white/10">
                  <CalendarIcon className="w-6 h-6 text-white/30" />
                </div>
                <p className="text-white/50 text-sm mb-2">No event applications</p>
                <p className="text-white/30 text-xs">Register for events to see applications here</p>
              </div>
            )}
          </div>
        </div>

        {/* Статистика */}
        <div>
          <h2 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
            <ChartBarIcon className="w-5 h-5 text-white/80" />
            Quick Stats
          </h2>
          <div className="grid grid-cols-2 gap-3">
            {[
              { label: 'Active Projects', value: stats.activeProjects, color: 'border-white/10' },
              { label: 'Upcoming Events', value: stats.upcomingEvents, color: 'border-white/10' },
              { label: 'Team Members', value: stats.teamMembers, color: 'border-white/10' },
              { label: 'Total Activities', value: stats.totalActivities, color: 'border-white/10' },
            ].map((stat, idx) => (
              <div key={idx} className="bg-white/5 rounded-xl border border-white/10 p-4">
                <div className="text-2xl font-bold text-white">
                  {stat.value}
                </div>
                <div className="text-xs text-white/50 mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;