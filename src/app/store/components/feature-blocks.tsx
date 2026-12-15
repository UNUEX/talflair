// components/feature-blocks.tsx
import React, { useEffect, useRef, useState } from 'react';
import { Sparkles, TrendingUp, Shield, Globe, ArrowRight, Play, CheckCircle2 } from 'lucide-react';

export const FeatureBlocks: React.FC = () => {
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      if (scrollRef.current) {
        const { top, height } = scrollRef.current.getBoundingClientRect();
        const progress = Math.max(0, Math.min(1, (window.innerHeight - top) / height));
        setScrollProgress(progress);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="space-y-32 py-16">
      {/* Секция 1: Полноэкранное изображение с оверлеем и текстом */}
      <section className="relative h-screen overflow-hidden rounded-3xl group">
        <div 
          className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
          style={{
            backgroundImage: 'url("https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&auto=format&fit=crop&w=2850&q=80")',
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-black/30"></div>
        </div>
        
        <div className="relative z-10 h-full flex flex-col justify-end p-8 md:p-16 lg:p-24">
          <div className="max-w-4xl mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-yellow-500/20 backdrop-blur-sm border border-yellow-500/30 rounded-full mb-6">
              <Sparkles className="text-yellow-400" size={16} />
              <span className="text-yellow-400 text-sm font-medium">Новый подход к коллаборации</span>
            </div>
            
            <h2 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
              <span className="bg-gradient-to-r from-white via-yellow-100 to-yellow-400 bg-clip-text text-transparent">
                Объединяйте таланты
              </span>
            </h2>
            
            <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-2xl leading-relaxed">
              Создавайте команды мечты для реализации самых амбициозных проектов. 
              Находите единомышленников и профессионалов в одном месте.
            </p>
            
            <div className="flex flex-wrap gap-4">
              <button className="group/btn relative px-8 py-4 bg-yellow-500 hover:bg-yellow-400 text-black rounded-full font-bold text-lg transition-all duration-300 overflow-hidden">
                <div className="absolute inset-0 bg-white/30 translate-y-full group-hover/btn:translate-y-0 transition-transform duration-300" />
                <span className="relative flex items-center gap-2">
                  Начать сейчас
                  <ArrowRight size={20} className="group-hover/btn:translate-x-1 transition-transform" />
                </span>
              </button>
              
              <button className="px-8 py-4 bg-white/10 backdrop-blur-sm hover:bg-white/20 border border-white/30 rounded-full font-medium text-lg transition-all duration-300">
                Узнать больше
              </button>
            </div>
          </div>
        </div>
        
        {/* Floating stats */}
        <div className="absolute top-16 right-16 bg-black/40 backdrop-blur-md border border-white/10 rounded-2xl p-6 animate-float hidden lg:block">
          <div className="text-4xl font-bold text-yellow-400 mb-2">500+</div>
          <div className="text-gray-300">Активных проектов</div>
        </div>
        
        <div className="absolute top-1/3 left-16 bg-black/40 backdrop-blur-md border border-white/10 rounded-2xl p-6 animate-float hidden lg:block" style={{ animationDelay: '1s' }}>
          <div className="text-4xl font-bold text-yellow-400 mb-2">2K+</div>
          <div className="text-gray-300">Профессионалов</div>
        </div>
      </section>

      {/* Секция 2: Bento Grid с анимированными карточками */}
      <section className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="bg-gradient-to-r from-yellow-400 to-yellow-600 bg-clip-text text-transparent">
              Почему выбирают нас
            </span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Платформа, которая упрощает сложное и делает коллаборацию естественной
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-fr">
          {/* Большая карточка */}
          <div className="md:col-span-2 lg:row-span-2 relative group overflow-hidden rounded-3xl bg-gradient-to-br from-yellow-600/20 to-yellow-900/20 border border-yellow-500/20 p-8 hover:border-yellow-500/40 transition-all duration-500">
            <div className="absolute inset-0 bg-gradient-to-br from-yellow-500/0 via-yellow-500/5 to-yellow-500/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            
            <div className="relative z-10">
              <div className="inline-flex p-4 bg-yellow-500/10 rounded-2xl mb-6">
                <TrendingUp className="text-yellow-400" size={32} />
              </div>
              
              <h3 className="text-3xl font-bold mb-4">Рост вместе с командой</h3>
              <p className="text-gray-400 text-lg mb-8 max-w-xl">
                Каждый проект — это возможность развития. Учитесь, делитесь опытом и 
                достигайте новых высот в команде профессионалов.
              </p>
              
              <div className="space-y-3">
                {['Менторство от экспертов', 'Портфолио проектов', 'Нетворкинг'].map((item, idx) => (
                  <div key={idx} className="flex items-center gap-3">
                    <CheckCircle2 className="text-yellow-400" size={20} />
                    <span className="text-gray-300">{item}</span>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="absolute bottom-0 right-0 w-64 h-64 bg-yellow-500/10 rounded-full blur-3xl -mb-32 -mr-32 group-hover:bg-yellow-500/20 transition-colors duration-500"></div>
          </div>
          
          {/* Средние карточки */}
          <div className="relative group overflow-hidden rounded-3xl bg-gradient-to-br from-zinc-900 to-zinc-950 border border-zinc-800 p-8 hover:border-yellow-500/40 transition-all duration-500">
            <div className="absolute inset-0 bg-gradient-to-br from-yellow-500/0 to-yellow-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            
            <div className="relative z-10">
              <Shield className="text-yellow-400 mb-4" size={32} />
              <h3 className="text-2xl font-bold mb-3">Безопасные сделки</h3>
              <p className="text-gray-400">
                Защита интересов всех участников через систему эскроу и прозрачные условия
              </p>
            </div>
          </div>
          
          <div className="relative group overflow-hidden rounded-3xl bg-gradient-to-br from-zinc-900 to-zinc-950 border border-zinc-800 p-8 hover:border-yellow-500/40 transition-all duration-500">
            <div className="absolute inset-0 bg-gradient-to-br from-yellow-500/0 to-yellow-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            
            <div className="relative z-10">
              <Globe className="text-yellow-400 mb-4" size={32} />
              <h3 className="text-2xl font-bold mb-3">Глобальное сообщество</h3>
              <p className="text-gray-400">
                Работайте с талантами со всего мира без географических ограничений
              </p>
            </div>
          </div>
          
          {/* Широкая карточка с графиком */}
          <div className="md:col-span-2 relative group overflow-hidden rounded-3xl bg-gradient-to-br from-zinc-900 to-zinc-950 border border-zinc-800 p-8 hover:border-yellow-500/40 transition-all duration-500">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-2xl font-bold mb-3">Прозрачная аналитика</h3>
                <p className="text-gray-400 max-w-md">
                  Отслеживайте прогресс, анализируйте результаты и принимайте решения на основе данных
                </p>
              </div>
              
              <div className="hidden lg:block">
                <div className="flex items-end gap-2 h-32">
                  {[40, 60, 45, 80, 65, 90, 75].map((height, idx) => (
                    <div
                      key={idx}
                      className="w-8 bg-gradient-to-t from-yellow-600 to-yellow-400 rounded-t-lg transition-all duration-500 hover:from-yellow-500 hover:to-yellow-300"
                      style={{ height: `${height}%` }}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Секция 3: Split screen с видео/изображением */}
      <section className="relative overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-yellow-500/10 border border-yellow-500/30 rounded-full mb-6">
                <Play className="text-yellow-400" size={16} />
                <span className="text-yellow-400 text-sm font-medium">Посмотрите, как это работает</span>
              </div>
              
              <h2 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
                Создавайте проекты
                <span className="bg-gradient-to-r from-yellow-400 to-yellow-600 bg-clip-text text-transparent">
                  {' '}за минуты
                </span>
              </h2>
              
              <p className="text-xl text-gray-400 mb-8 leading-relaxed">
                Интуитивный интерфейс позволяет быстро описать задачу, установить бюджет 
                и найти исполнителей. Никаких сложных форм и бюрократии.
              </p>
              
              <ul className="space-y-4 mb-8">
                {[
                  'Шаблоны для быстрого старта',
                  'AI-помощник для описания проекта',
                  'Автоматический подбор специалистов',
                  'Встроенная система коммуникации'
                ].map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <div className="mt-1 flex-shrink-0 w-6 h-6 rounded-full bg-yellow-500/20 flex items-center justify-center">
                      <CheckCircle2 className="text-yellow-400" size={16} />
                    </div>
                    <span className="text-gray-300 text-lg">{item}</span>
                  </li>
                ))}
              </ul>
              
              <button className="group/btn relative px-8 py-4 bg-gradient-to-r from-yellow-600 to-yellow-500 hover:from-yellow-500 hover:to-yellow-400 text-black rounded-full font-bold text-lg transition-all duration-300 overflow-hidden">
                <div className="absolute inset-0 bg-white/20 translate-x-[-100%] group-hover/btn:translate-x-[100%] transition-transform duration-1000" />
                <span className="relative flex items-center gap-2">
                  Попробовать бесплатно
                  <ArrowRight size={20} className="group-hover/btn:translate-x-1 transition-transform" />
                </span>
              </button>
            </div>
            
            <div className="order-1 lg:order-2 relative">
              <div className="relative rounded-3xl overflow-hidden group cursor-pointer">
                <div 
                  className="aspect-[4/3] bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                  style={{
                    backgroundImage: 'url("https://images.unsplash.com/photo-1600880292203-757bb62b4baf?ixlib=rb-4.0.3&auto=format&fit=crop&w=2850&q=80")',
                  }}
                >
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                </div>
                
                {/* Play button overlay */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-20 h-20 rounded-full bg-yellow-500/90 backdrop-blur-sm flex items-center justify-center group-hover:bg-yellow-400 transition-all duration-300 group-hover:scale-110">
                    <Play className="text-black ml-1" size={32} fill="currentColor" />
                  </div>
                </div>
                
                {/* Декоративные элементы */}
                <div className="absolute -top-4 -right-4 w-24 h-24 bg-yellow-500/20 rounded-full blur-2xl animate-pulse"></div>
                <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-yellow-600/20 rounded-full blur-2xl animate-pulse" style={{ animationDelay: '1s' }}></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Секция 4: Параллакс с прокруткой */}
      <section ref={scrollRef} className="relative min-h-screen flex items-center overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: 'url("https://images.unsplash.com/photo-1557804506-669a67965ba0?ixlib=rb-4.0.3&auto=format&fit=crop&w=2850&q=80")',
            transform: `translateY(${scrollProgress * 100}px)`,
            opacity: 0.3
          }}
        />
        
        <div className="absolute inset-0 bg-gradient-to-b from-black via-transparent to-black"></div>
        
        <div className="relative z-10 container mx-auto px-4 py-24">
          <div className="max-w-4xl mx-auto text-center">
            <h2 
              className="text-5xl md:text-6xl lg:text-7xl font-bold mb-8 leading-tight"
              style={{
                transform: `translateY(${(1 - scrollProgress) * 50}px)`,
                opacity: scrollProgress
              }}
            >
              <span className="bg-gradient-to-r from-yellow-400 via-yellow-300 to-yellow-500 bg-clip-text text-transparent">
                Готовы начать?
              </span>
            </h2>
            
            <p 
              className="text-2xl md:text-3xl text-gray-300 mb-12 leading-relaxed"
              style={{
                transform: `translateY(${(1 - scrollProgress) * 30}px)`,
                opacity: scrollProgress
              }}
            >
              Присоединяйтесь к тысячам профессионалов, которые уже реализуют 
              свои проекты на нашей платформе
            </p>
            
            <div 
              className="flex flex-wrap gap-6 justify-center"
              style={{
                transform: `translateY(${(1 - scrollProgress) * 20}px)`,
                opacity: scrollProgress
              }}
            >
              <button className="group relative px-10 py-5 bg-gradient-to-r from-yellow-600 to-yellow-500 hover:from-yellow-500 hover:to-yellow-400 text-black rounded-full font-bold text-xl transition-all duration-300 overflow-hidden shadow-2xl shadow-yellow-500/25">
                <div className="absolute inset-0 bg-white/30 scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
                <span className="relative flex items-center gap-3">
                  Создать первый проект
                  <ArrowRight size={24} className="group-hover:translate-x-2 transition-transform" />
                </span>
              </button>
              
              <button className="px-10 py-5 bg-white/5 backdrop-blur-sm hover:bg-white/10 border-2 border-white/20 hover:border-yellow-500/50 rounded-full font-medium text-xl transition-all duration-300">
                Связаться с нами
              </button>
            </div>
          </div>
        </div>
        
        {/* Animated gradient orbs */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-yellow-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-yellow-600/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
      </section>
    </div>
  );
};