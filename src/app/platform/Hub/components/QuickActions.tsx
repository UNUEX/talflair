// platform/Hub/components/QuickActions.tsx
import React from 'react';
import { useRouter } from 'next/navigation';

interface QuickActionsProps {
  activeTab: 'teams' | 'initiatives' | 'projects';
}

const QuickActions: React.FC<QuickActionsProps> = ({ activeTab }) => {
  const router = useRouter();

  const actions = {
    teams: [
      { label: 'Create Team', icon: '👥', color: 'bg-white/10', action: () => router.push('/store/team/create') },
      { label: 'Invite Members', icon: '📨', color: 'bg-white/10', action: () => {} },
      { label: 'Manage Roles', icon: '🎯', color: 'bg-white/10', action: () => {} },
      { label: 'Team Stats', icon: '📊', color: 'bg-white/10', action: () => {} },
    ],
    initiatives: [
      { label: 'New Initiative', icon: '🎯', color: 'bg-white/10', action: () => router.push('/store/events/create') },
      { label: 'Calendar', icon: '🗓️', color: 'bg-white/10', action: () => {} },
      { label: 'My Tickets', icon: '🎫', color: 'bg-white/10', action: () => {} },
      { label: 'Recommendations', icon: '✨', color: 'bg-white/10', action: () => {} },
    ],
    projects: [
      { label: 'New Project', icon: '🚀', color: 'bg-white/10', action: () => router.push('/store/services/create') },
      { label: 'Tasks', icon: '📋', color: 'bg-white/10', action: () => {} },
      { label: 'Deadlines', icon: '⏰', color: 'bg-white/10', action: () => {} },
      { label: 'Progress', icon: '📈', color: 'bg-white/10', action: () => {} },
    ],
  };

  const currentActions = actions[activeTab] || actions.teams;

  return (
    <div className="bg-white/5 border-y border-white/10 backdrop-blur-sm">
      <div className="px-6 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <svg className="w-4 h-4 text-white/60" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
            <span className="text-xs text-white/50 uppercase tracking-wider">Quick Actions</span>
          </div>
          <div className="flex gap-2">
            {currentActions.map((action, idx) => (
              <button
                key={idx}
                onClick={action.action}
                className={`px-4 py-2.5 rounded-xl text-sm transition-all duration-200 hover:scale-105 flex items-center gap-2 ${action.color} hover:bg-white/20`}
              >
                <span className="text-white/80">{action.icon}</span>
                <span className="text-white">{action.label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default QuickActions;