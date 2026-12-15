// src/components/hero-section.tsx
import React, { useEffect, useRef } from 'react';
import { Users, Rocket, Target, Zap } from 'lucide-react';
import { useRouter } from 'next/navigation';

interface HeroSectionProps {
  userRole: 'seeker' | 'provider';
  setShowCreateModal: (show: boolean) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ userRole, setShowCreateModal }) => {
  const router = useRouter();
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (containerRef.current) {
        const { left, top, width, height } = containerRef.current.getBoundingClientRect();
        const x = (e.clientX - left) / width;
        const y = (e.clientY - top) / height;
        
        containerRef.current.style.setProperty('--mouse-x', `${x}`);
        containerRef.current.style.setProperty('--mouse-y', `${y}`);
      }
    };

    containerRef.current?.addEventListener('mousemove', handleMouseMove);
    return () => containerRef.current?.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const quickActions = [
    { icon: Users, label: 'Найти команду', action: () => router.push('/store/team') },
    { icon: Target, label: 'Предложить услуги', action: () => router.push('/store/services') },
    { icon: Rocket, label: 'События', action: () => router.push('/store/events') }
  ];

  return (
    <div 
      ref={containerRef}
      className="relative bg-gradient-to-r from-zinc-900 to-zinc-950 border border-yellow-600/20 rounded-2xl p-8 mb-8 overflow-hidden group"
      style={{
        background: `
          radial-gradient(
            circle at calc(var(--mouse-x, 0.5) * 100%) calc(var(--mouse-y, 0.5) * 100%),
            rgba(234, 179, 8, 0.1) 0%,
            transparent 50%
          ),
          linear-gradient(to right, #18181b, #09090b)
        `
      }}
    >
      {/* Animated background elements */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute -top-20 -right-20 w-64 h-64 bg-yellow-500 rounded-full blur-3xl animate-pulse" />
        <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-yellow-600 rounded-full blur-3xl animate-pulse delay-1000" />
      </div>
      
      <div className="relative z-10 flex items-center justify-between">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-bold mb-4 animate-fadeInUp">
            <span className="bg-gradient-to-r from-yellow-400 to-yellow-600 bg-clip-text text-transparent">
              {userRole === 'seeker' ? 'Найди свою команду для реализации идей' : 'Предложи экспертизу и присоединяйся к проектам'}
            </span>
          </h2>
          <p className="text-gray-400 mb-6 animate-fadeInUp" style={{ animationDelay: '0.1s' }}>
            {userRole === 'seeker' 
              ? 'Опубликуй проект, опиши задачи и найди исполнителей. От разовых задач до долгосрочных коллабораций.'
              : 'Выбери интересный проект, продемонстрируй навыки и стань частью команды. Оплата, equity или опыт — решай сам.'}
          </p>
          
          <div className="flex flex-wrap gap-4 animate-fadeInUp" style={{ animationDelay: '0.2s' }}>
            {quickActions.map((action, idx) => {
              const Icon = action.icon;
              return (
                <button
                  key={idx}
                  onClick={action.action}
                  className="relative px-6 py-3 bg-zinc-800 hover:bg-zinc-700 border border-yellow-600/20 rounded-lg transition-all duration-300 flex items-center space-x-2 group/btn overflow-hidden"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-yellow-600/0 via-yellow-600/20 to-yellow-600/0 translate-x-[-100%] group-hover/btn:translate-x-[100%] transition-transform duration-1000" />
                  <Icon size={20} className="text-yellow-400 group-hover/btn:text-yellow-300 relative z-10" />
                  <span className="relative z-10">{action.label}</span>
                </button>
              );
            })}
          </div>
        </div>
        
        <div className="hidden lg:block animate-float" style={{ animationDelay: '0.3s' }}>
          <div className="relative">
            <div className="w-64 h-64 bg-gradient-to-br from-yellow-600/20 to-yellow-500/10 rounded-full blur-2xl animate-pulse" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
              <div className="relative">
                <Users className="text-yellow-400" size={120} />
                <div className="absolute inset-0 animate-spin-slow">
                  <div className="w-full h-full border-2 border-yellow-400/30 rounded-full border-t-transparent" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      

{/* Floating particles - fixed positions for hydration */}
<div className="absolute inset-0 pointer-events-none">
  {[
    { left: '10%', top: '20%', delay: '0s', duration: '4s' },
    { left: '30%', top: '40%', delay: '1s', duration: '5s' },
    { left: '50%', top: '60%', delay: '2s', duration: '3s' },
    { left: '70%', top: '30%', delay: '3s', duration: '6s' },
    { left: '90%', top: '80%', delay: '4s', duration: '4s' },
    { left: '20%', top: '70%', delay: '0.5s', duration: '5s' },
    { left: '40%', top: '10%', delay: '1.5s', duration: '4s' },
    { left: '60%', top: '90%', delay: '2.5s', duration: '3s' },
    { left: '80%', top: '50%', delay: '3.5s', duration: '6s' },
    { left: '15%', top: '85%', delay: '0.8s', duration: '5s' },
  ].map((particle, i) => (
    <div
      key={i}
      className="absolute w-1 h-1 bg-yellow-400/50 rounded-full animate-float"
      style={{
        left: particle.left,
        top: particle.top,
        animationDelay: particle.delay,
        animationDuration: particle.duration
      }}
    />
  ))}
</div>
    </div>
  );
};

export const WelcomeHeroSection: React.FC<{ setShowCreateModal: (show: boolean) => void }> = ({ setShowCreateModal }) => {
  const statsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const counters = entry.target.querySelectorAll('.count');
            counters.forEach((counter) => {
              const target = parseInt(counter.getAttribute('data-target') || '0');
              const duration = 2000;
              const step = target / (duration / 16);
              
              let current = 0;
              const timer = setInterval(() => {
                current += step;
                if (current >= target) {
                  counter.textContent = target.toString();
                  clearInterval(timer);
                } else {
                  counter.textContent = Math.floor(current).toString();
                }
              }, 16);
            });
          }
        });
      },
      { threshold: 0.5 }
    );

    if (statsRef.current) {
      observer.observe(statsRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div className="relative mb-8 overflow-hidden rounded-2xl animate-fadeInUp">
      {/* Фоновая картинка с параллакс эффектом */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-fixed"
        style={{
          backgroundImage: 'url("https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-4.0.3&auto=format&fit=crop&w=2850&q=80")',
          transform: 'translateZ(0)'
        }}
      >
        {/* Затемнение фона с градиентом */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/70 to-black/50"></div>
        {/* Анимированный градиент поверх */}
        <div className="absolute inset-0 bg-gradient-to-r from-yellow-600/5 via-transparent to-yellow-600/5 animate-gradient-x"></div>
      </div>
      
      {/* Контент поверх картинки */}
      <div className="relative z-10 p-8 md:p-12 lg:p-16">
        <div className="max-w-4xl mx-auto">
          <div className="inline-block mb-6 animate-slideUp">
            <span className="px-4 py-2 bg-gradient-to-r from-yellow-600 to-yellow-500 text-black rounded-full font-bold text-sm shadow-lg shadow-yellow-500/25">
              🚀 Центр Коллабораций
            </span>
          </div>
          
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight animate-slideUp" style={{ animationDelay: '0.1s' }}>
            <span className="bg-gradient-to-r from-yellow-400 via-yellow-300 to-yellow-500 bg-clip-text text-transparent">
              Welcome to Center
            </span>
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-200 mb-8 leading-relaxed max-w-3xl animate-slideUp" style={{ animationDelay: '0.2s' }}>
            Место, где идеи встречают исполнителей, а проекты — команды.
            Создавайте, сотрудничайте, достигайте большего вместе.
          </p>

          
          <div className="flex flex-wrap gap-4 animate-slideUp" style={{ animationDelay: '0.4s' }}>
            <button 
              onClick={() => setShowCreateModal(true)}
              className="group relative px-8 py-4 bg-gradient-to-r from-yellow-600 to-yellow-500 hover:from-yellow-500 hover:to-yellow-400 text-black rounded-lg font-bold text-lg transition-all duration-300 overflow-hidden shadow-lg hover:shadow-yellow-500/25"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
              <span className="relative">Создать проект</span>
            </button>
            <button className="group relative px-8 py-4 bg-white/10 backdrop-blur-sm hover:bg-white/20 border border-white/30 rounded-lg font-medium text-lg transition-all duration-300 overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-white/10 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
              <span className="relative">Как это работает</span>
            </button>
          </div>
        </div>
      </div>
      
      {/* Декоративные элементы */}
      <div className="absolute right-0 top-0 bottom-0 w-1/3 bg-gradient-to-l from-yellow-600/10 to-transparent animate-pulse"></div>
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black to-transparent"></div>
      
      {/* Floating icons */}
      <div className="absolute top-8 right-8 animate-float">
        <Rocket className="text-yellow-400/30" size={32} />
      </div>
      <div className="absolute bottom-8 left-8 animate-float" style={{ animationDelay: '1s' }}>
        <Zap className="text-yellow-400/30" size={32} />
      </div>
      <div className="absolute top-1/2 left-1/4 animate-float" style={{ animationDelay: '2s' }}>
        <Target className="text-yellow-400/30" size={28} />
      </div>
      
      {/* Mouse trail effect */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="mouse-trail"></div>
      </div>
    </div>
  );
};