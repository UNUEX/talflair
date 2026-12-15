// platform/Hub/components/Recommendations.tsx
import React from 'react';

const Recommendations: React.FC = () => {
  const recommendations = [
    { 
      id: 1, 
      title: 'Команда AI разработки', 
      reason: 'Совпадают ваши навыки в машинном обучении', 
      icon: '🤖',
      members: 8,
      tags: ['AI', 'ML', 'Python'],
      match: 92,
      accent: 'bg-white/10'
    },
    { 
      id: 2, 
      title: 'Blockchain Hackathon', 
      reason: 'Похожие интересы в Web3 технологиях', 
      icon: '⛓️',
      members: 24,
      tags: ['Web3', 'Blockchain', 'Solidity'],
      match: 87,
      accent: 'bg-white/10'
    },
    { 
      id: 3, 
      title: 'Проект мобильного приложения', 
      reason: 'Ищут React Native разработчика', 
      icon: '📱',
      members: 5,
      tags: ['React Native', 'Mobile', 'TypeScript'],
      match: 95,
      accent: 'bg-white/10'
    },
    { 
      id: 4, 
      title: 'UI/UX Design Community', 
      reason: 'На основе вашего портфолио', 
      icon: '🎨',
      members: 42,
      tags: ['Design', 'Figma', 'UI/UX'],
      match: 78,
      accent: 'bg-white/10'
    },
  ];

  return (
    <div className="bg-neutral-900/50 backdrop-blur-xl border-t border-neutral-800/30 p-6 mt-6 rounded-2xl">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-neutral-800/50 flex items-center justify-center border border-neutral-700/50">
            <span className="text-lg text-white/80">✨</span>
          </div>
          <div>
            <h3 className="font-bold text-white text-lg">Персональные рекомендации</h3>
            <p className="text-neutral-400 text-sm">На основе вашей активности и интересов</p>
          </div>
        </div>
        <button className="px-4 py-2.5 bg-neutral-800/50 border border-neutral-700/50 rounded-xl text-neutral-300 hover:text-white hover:border-white/30 transition-all duration-200">
          Показать все
        </button>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {recommendations.map((rec) => (
          <div key={rec.id} className="group relative bg-neutral-900/50 rounded-2xl border border-neutral-800/50 p-5 hover:border-white/20 transition-all duration-300 hover:scale-[1.02]">
            {/* Индикатор совпадения */}
            <div className="absolute -top-2 -right-2 w-12 h-12 rounded-full bg-white/10 flex items-center justify-center border border-white/20">
              <span className="text-xs font-bold text-white">{rec.match}%</span>
            </div>
            
            <div className="flex items-start gap-3 mb-4">
              <div className={`w-14 h-14 rounded-xl ${rec.accent} flex items-center justify-center border border-white/20`}>
                <span className="text-2xl text-white/80">{rec.icon}</span>
              </div>
              <div className="flex-1">
                <h4 className="font-bold text-white text-sm leading-tight mb-1">{rec.title}</h4>
                <div className="flex items-center gap-2 text-xs text-neutral-400">
                  <span>👥 {rec.members}</span>
                  <span className="w-1 h-1 rounded-full bg-neutral-600"></span>
                  <span className="text-white/80">{rec.match}% совпадение</span>
                </div>
              </div>
            </div>
            
            <p className="text-neutral-400 text-xs mb-4">{rec.reason}</p>
            
            <div className="flex flex-wrap gap-1.5 mb-4">
              {rec.tags.map((tag, idx) => (
                <span
                  key={idx}
                  className="px-2 py-1 bg-neutral-800/50 text-neutral-300 rounded-lg text-xs border border-neutral-700/50"
                >
                  #{tag}
                </span>
              ))}
            </div>
            
            <button className="w-full bg-neutral-800/50 text-white py-3 rounded-xl text-sm font-medium hover:bg-neutral-700/50 transition-all duration-200 group-hover:bg-neutral-700/50 border border-neutral-700/50">
              Присоединиться
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Recommendations;