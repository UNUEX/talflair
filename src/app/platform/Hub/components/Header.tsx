// platform/Hub/components/Header.tsx
import React from 'react';

interface HeaderProps {
  sidebarOpen: boolean;
  setSidebarOpen: (open: boolean) => void;
  activeTab: 'dashboard' | 'teams' | 'initiatives' | 'projects' | 'creations' | 'applications' | 'build' | 'ventures' | 'rnd' | null;
  onRefresh: () => void;
  userName: string;
  userRole: string;
}

const Header: React.FC<HeaderProps> = ({
  sidebarOpen,
  setSidebarOpen,
  activeTab,
  onRefresh,
  userName,
  userRole
}) => {
  const getHeaderInfo = () => {
    const tabs = {
      dashboard: { title: 'Dashboard', subtitle: 'Overview and statistics', icon: '📊', color: 'bg-white/10' },
      teams: { title: 'Teams', subtitle: 'Team management and collaboration', icon: '👥', color: 'bg-white/10' },
      initiatives: { title: 'Initiatives', subtitle: 'Communities and events', icon: '🎯', color: 'bg-white/10' },
      projects: { title: 'My Projects', subtitle: 'Projects and tasks', icon: '🚀', color: 'bg-white/10' },
      creations: { title: 'Creations', subtitle: 'Created assets overview', icon: '✨', color: 'bg-white/10' },
      build: { title: 'Build', subtitle: 'Development and construction', icon: '🔨', color: 'bg-white/10' },
      ventures: { title: 'Ventures', subtitle: 'Startups and investments', icon: '💼', color: 'bg-white/10' },
      rnd: { title: 'R&D', subtitle: 'Research and development', icon: '🔬', color: 'bg-white/10' },
      applications: { title: 'Applications', subtitle: 'Your submitted applications', icon: '📋', color: 'bg-white/10' }, 
    };
    
    return activeTab ? tabs[activeTab] : tabs.dashboard;
  };

  const headerInfo = getHeaderInfo();

  return (
    <header className="relative bg-black/80 backdrop-blur-xl border-b border-white/10 px-5 py-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          {/* Кнопка меню */}
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="p-1.5 rounded-lg bg-white/5 border border-white/10 hover:border-white/20 transition-all duration-200 hover:scale-105"
          >
            <svg className="w-4 h-4 text-white/60 hover:text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
          
          {/* Информация о разделе */}
          <div className="flex items-center gap-2.5">
            <div className="relative">
              <div className={`w-10 h-10 rounded-lg ${headerInfo.color} p-0.5 border border-white/10`}>
                <div className="w-full h-full rounded-lg bg-black/80 flex items-center justify-center">
                  <span className="text-lg text-white/80">{headerInfo.icon}</span>
                </div>
              </div>
            </div>
            <div>
              <h1 className="text-lg font-bold text-white">{headerInfo.title}</h1>
              <p className="text-white/50 text-xs mt-0.5">
                {headerInfo.subtitle}
              </p>
            </div>
          </div>
        </div>
        
        {/* Правая часть */}
        <div className="flex items-center gap-2">
          {/* Поиск */}
          <div className="relative">
            <input
              type="text"
              placeholder="Search..."
              className="w-48 px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-sm text-white placeholder-white/30 focus:outline-none focus:border-white/20 focus:ring-1 focus:ring-white/10 transition-all"
            />
            <svg className="absolute right-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-white/30" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>

          {/* Обновить */}
          <button 
            onClick={onRefresh}
            className="px-3 py-1.5 bg-white/5 border border-white/10 rounded-lg text-white/60 hover:text-white hover:border-white/20 transition-all duration-200 flex items-center gap-1.5 text-sm hover:scale-105"
          >
            <svg className="w-3.5 h-3.5 group-hover:rotate-180 transition-transform duration-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
            Refresh
          </button>

          {/* Профиль пользователя */}
          <div className="flex items-center gap-2 pl-2 border-l border-white/10">
            <div className="text-right">
              <div className="text-sm font-medium text-white">{userName}</div>
              <div className="text-xs text-white/50">{userRole}</div>
            </div>
            <div className="relative group">
              <div className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 cursor-pointer hover:scale-105 transition-transform duration-200"></div>
              <div className="absolute -bottom-1 -right-1 w-3 h-3 rounded-full bg-white/20 border border-black flex items-center justify-center">
                <span className="text-[8px] text-white/60">✓</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;