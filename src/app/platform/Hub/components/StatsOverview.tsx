// platform/Hub/components/StatsOverview.tsx
import React from 'react';

interface StatsOverviewProps {
  activeTab: 'teams' | 'initiatives' | 'projects';
  data: any[];
}

const StatsOverview: React.FC<StatsOverviewProps> = ({ activeTab, data }) => {
  const getStats = () => {
    const stats = {
      teams: {
        total: data.length,
        active: data.filter((t: any) => t.status === 'active').length,
        members: data.reduce((sum: number, t: any) => sum + (t.membersCount || 0), 0),
        projects: data.reduce((sum: number, t: any) => sum + (t.projectsCount || 0), 0),
      },
      initiatives: {
        total: data.length,
        upcoming: data.filter((e: any) => e.startDate ? new Date(e.startDate) > new Date() : false).length,
        past: data.filter((e: any) => e.startDate ? new Date(e.startDate) <= new Date() : false).length,
        online: data.filter((e: any) => e.format === 'online').length,
      },
      projects: {
        total: data.length,
        active: data.filter((p: any) => p.status === 'active').length,
        completed: data.filter((p: any) => p.status === 'completed').length,
          inProgress: data.filter((p: any) => 
    p.status !== 'completed' && p.status !== 'cancelled').length,
      },
    };

    return stats[activeTab];
  };

  const stats = getStats();

  return (
    <div className="bg-white/5 rounded-2xl border border-white/10 p-6">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {Object.entries(stats).map(([key, value], idx) => (
          <div key={key} className="text-center group cursor-pointer">
            <div className="text-4xl font-bold text-white mb-2 group-hover:scale-110 transition-transform duration-300">
              {value}
            </div>
            <div className="text-sm text-white/50 capitalize">
              {key === 'total' && 'Total'}
              {key === 'active' && 'Active'}
              {key === 'members' && 'Members'}
              {key === 'projects' && 'Projects'}
              {key === 'upcoming' && 'Upcoming'}
              {key === 'past' && 'Past'}
              {key === 'online' && 'Online'}
              {key === 'completed' && 'Completed'}
              {key === 'inProgress' && 'In Progress'}
            </div>
            <div className="h-1 w-12 mx-auto mt-3 bg-white/30 rounded-full group-hover:w-16 transition-all duration-300"></div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default StatsOverview;