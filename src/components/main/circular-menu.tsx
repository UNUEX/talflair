'use client';
import React, { useState, useRef, useEffect } from 'react';
import { Home, User, Settings, Mail, Image, Music, Heart, Star, LucideIcon } from 'lucide-react';

interface MenuItem {
  id: number;
  icon: LucideIcon;
  title: string;
  description: string;
  color: string;
  angle: number;
  badge?: string;
}

const CircularMenu = () => {
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);
  const [isCardVisible, setIsCardVisible] = useState(false);
  const [hoveredItem, setHoveredItem] = useState<MenuItem | null>(null);
  const [activeSector, setActiveSector] = useState<number | null>(null);
  const [isMenuVisible, setIsMenuVisible] = useState(false);
  
  const containerRef = useRef<HTMLDivElement>(null);
  const observerRef = useRef<IntersectionObserver | null>(null);

  const menuItems: MenuItem[] = [
    {
      id: 1,
      icon: Home,
      title: 'Главная',
      description: 'Добро пожаловать на главную страницу. Здесь вы найдете обзор всех ключевых функций и последние обновления.',
      color: 'from-blue-500 to-cyan-500',
      angle: 0
    },
    {
      id: 2,
      icon: User,
      title: 'Профиль',
      description: 'Управляйте своим профилем, настройте аватар и персональную информацию для лучшего опыта.',
      color: 'from-purple-500 to-pink-500',
      angle: 45,
    },
    {
      id: 3,
      icon: Settings,
      title: 'Настройки',
      description: 'Настройте приложение под себя: темы, уведомления, конфиденциальность и многое другое.',
      color: 'from-orange-500 to-red-500',
      angle: 90,
    },
    {
      id: 4,
      icon: Mail,
      title: 'Сообщения',
      description: 'Проверьте свои сообщения, отправьте письмо или начните новый чат с друзьями.',
      color: 'from-red-500 to-rose-500',
      angle: 135
    },
    {
      id: 5,
      icon: Image,
      title: 'Галерея',
      description: 'Просматривайте, загружайте и организуйте свои фотографии и изображения в одном месте.',
      color: 'from-pink-500 to-rose-500',
      angle: 180
    },
    {
      id: 6,
      icon: Music,
      title: 'Музыка',
      description: 'Слушайте любимые треки, создавайте плейлисты и открывайте новую музыку каждый день.',
      color: 'from-yellow-500 to-amber-500',
      angle: 225
    },
    {
      id: 7,
      icon: Heart,
      title: 'Избранное',
      description: 'Все ваши любимые элементы собраны здесь. Быстрый доступ к тому, что вам нравится больше всего.',
      color: 'from-indigo-500 to-purple-500',
      angle: 270
    },
    {
      id: 8,
      icon: Star,
      title: 'Премиум',
      description: 'Откройте эксклюзивные функции и возможности с премиум-подпиской. Попробуйте бесплатно!',
      color: 'from-green-500 to-emerald-500',
      angle: 315
    }
  ];

  // Intersection Observer для анимации при скролле
  useEffect(() => {
    if (!containerRef.current) return;

    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsMenuVisible(true);
            observerRef.current?.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.3,
        rootMargin: '0px 0px -100px 0px'
      }
    );

    observerRef.current.observe(containerRef.current);

    return () => {
      if (observerRef.current) {
        observerRef.current.disconnect();
      }
    };
  }, []);

  const handleItemHover = (item: MenuItem) => {
    setHoveredItem(item);
    setActiveSector(item.id);
  };

  const handleItemLeave = () => {
    setHoveredItem(null);
    setActiveSector(null);
  };

  const handleItemClick = (item: MenuItem) => {
    setSelectedItem(item);
    setIsCardVisible(true);
  };

  const closeCard = () => {
    setIsCardVisible(false);
    setTimeout(() => setSelectedItem(null), 500);
  };

  const createSectorPath = (index: number, total: number) => {
    const startAngle = (index * 360 / total) - 90;
    const endAngle = ((index + 1) * 360 / total) - 90;
    const outerRadius = 192;
    const innerRadius = 96;

    const startOuter = {
      x: 192 + outerRadius * Math.cos(startAngle * Math.PI / 180),
      y: 192 + outerRadius * Math.sin(startAngle * Math.PI / 180)
    };
    const endOuter = {
      x: 192 + outerRadius * Math.cos(endAngle * Math.PI / 180),
      y: 192 + outerRadius * Math.sin(endAngle * Math.PI / 180)
    };
    const startInner = {
      x: 192 + innerRadius * Math.cos(endAngle * Math.PI / 180),
      y: 192 + innerRadius * Math.sin(endAngle * Math.PI / 180)
    };
    const endInner = {
      x: 192 + innerRadius * Math.cos(startAngle * Math.PI / 180),
      y: 192 + innerRadius * Math.sin(startAngle * Math.PI / 180)
    };

    return `M ${startOuter.x} ${startOuter.y} 
            A ${outerRadius} ${outerRadius} 0 0 1 ${endOuter.x} ${endOuter.y}
            L ${startInner.x} ${startInner.y}
            A ${innerRadius} ${innerRadius} 0 0 0 ${endInner.x} ${endInner.y}
            Z`;
  };

  const getIconPosition = (angle: number) => {
    const radius = 144;
    const angleOffset = 360 / menuItems.length / 2;
    const radian = (angle + angleOffset - 90) * (Math.PI / 180);
    return {
      x: 192 + Math.cos(radian) * radius,
      y: 192 + Math.sin(radian) * radius,
    };
  };

  // Функция для расчета задержки анимации для каждого элемента
  const getItemDelay = (index: number) => {
    return index * 0.1;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 flex items-center justify-center p-4 overflow-hidden">
      {/* Фоновая анимация */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute w-96 h-96 bg-blue-500/10 rounded-full blur-3xl -top-48 -left-48 animate-pulse"></div>
        <div className="absolute w-96 h-96 bg-purple-500/10 rounded-full blur-3xl -bottom-48 -right-48 animate-pulse" style={{animationDelay: '1s'}}></div>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-transparent via-black/50 to-black"></div>
      </div>

      <div className="relative flex items-center justify-center gap-12">
        {/* Круговое меню */}
        <div className="relative w-[400px] h-[400px]" ref={containerRef}>
          {/* SVG с секторами */}
          <svg className="absolute inset-2 w-96 h-96" viewBox="0 0 384 384">
            {menuItems.map((item, index) => (
              <path
                key={item.id}
                d={createSectorPath(index, menuItems.length)}
                fill={activeSector === item.id ? 'rgba(0, 0, 0, 0.5)' : 'rgba(13, 20, 33, 0.85)'}
                stroke="rgba(51, 65, 85, 0.6)"
                strokeWidth="1"
                className="cursor-pointer transition-all duration-200"
                onMouseEnter={() => handleItemHover(item)}
                onMouseLeave={handleItemLeave}
                onClick={() => handleItemClick(item)}
              />
            ))}
          </svg>

          {/* Центральный круг */}
          <div
            className={`absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-48 h-48 rounded-full bg-slate-950/90 border-2 border-blue-500/40 flex items-center justify-center z-20 transition-all duration-1000 ${
              isMenuVisible
                ? 'opacity-100 scale-100 rotate-0'
                : 'opacity-0 scale-0 rotate-180'
            }`}
            style={{
              transitionDelay: isMenuVisible ? '0.8s' : '0s'
            }}
          >
            <span className="text-white text-xl font-bold tracking-wider">CHATWHEEL 1</span>
          </div>

          {/* Иконки меню */}
          {menuItems.map((item, index) => {
            const pos = getIconPosition(item.angle);
            const Icon = item.icon;

            return (
              <button
                key={item.id}
                onClick={() => handleItemClick(item)}
                onMouseEnter={() => handleItemHover(item)}
                onMouseLeave={handleItemLeave}
                className="absolute group z-20"
                style={{
                  left: `${pos.x}px`,
                  top: `${pos.y}px`,
                  transform: 'translate(-50%, -50%)',
                }}
              >
                <div className={`flex flex-col items-center gap-2 transition-all duration-500 ${
                  isMenuVisible
                    ? 'opacity-100 scale-100 translate-y-0'
                    : 'opacity-0 scale-50 translate-y-10'
                }`}
                style={{
                  transitionDelay: isMenuVisible ? `${getItemDelay(index) + 0.3}s` : '0s'
                }}
                >
                  {/* Иконка без свечения */}
                  <div className="relative">
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center transition-all duration-200 ${
                      activeSector === item.id 
                        ? 'scale-110 bg-white/10 shadow-lg' 
                        : 'bg-transparent'
                    } ${
                      isMenuVisible ? 'rotate-0' : 'rotate-180'
                    }`}
                    style={{
                      transitionDelay: isMenuVisible ? `${getItemDelay(index) + 0.5}s` : '0s'
                    }}
                    >
                      <Icon className={`w-6 h-6 transition-all duration-200 ${
                        activeSector === item.id 
                          ? 'text-white scale-110' 
                          : 'text-white/80'
                      }`} />
                    </div>
                  </div>
                  
                  {/* Текст */}
                  <span className={`text-xs font-medium whitespace-nowrap transition-all duration-200 ${
                    activeSector === item.id 
                      ? 'text-white scale-110 font-semibold' 
                      : 'text-white/70'
                  } ${
                    isMenuVisible ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
                  }`}
                  style={{
                    transitionDelay: isMenuVisible ? `${getItemDelay(index) + 0.7}s` : '0s'
                  }}
                  >
                    {item.title}
                  </span>
                </div>
              </button>
            );
          })}

          {/* Анимированное внешнее свечение */}
          <div className={`absolute -inset-4 rounded-full bg-blue-500/5 blur-xl pointer-events-none transition-all duration-1000 ${
            isMenuVisible 
              ? 'opacity-100 scale-100' 
              : 'opacity-0 scale-50'
          }`}
          style={{
            animation: 'pulse-slow 3s ease-in-out infinite',
            animationDelay: isMenuVisible ? '1.5s' : '0s'
          }}></div>
        </div>

        {/* Область для карточки */}
        <div className="w-96 h-96 flex items-center justify-center">
          <div className={`w-full transition-all duration-700 ${
            hoveredItem ? 'opacity-100 scale-100' : 'opacity-30 scale-95'
          } ${
            isMenuVisible 
              ? 'translate-x-0 opacity-100' 
              : 'translate-x-20 opacity-0'
          }`}
          style={{
            transitionDelay: isMenuVisible ? '1s' : '0s'
          }}
          >
            <div className="bg-gradient-to-br from-gray-900 to-black rounded-3xl p-8 shadow-2xl border border-gray-800/50 backdrop-blur-xl min-h-[320px] flex flex-col justify-center relative overflow-hidden">
              {/* Фоновая текстура карточки */}
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.03)_0%,transparent_50%)]"></div>
              
              {hoveredItem ? (
                <>
                  <div className="flex items-center gap-4 mb-6 relative z-10">
                    <div className={`w-16 h-16 bg-gradient-to-br ${hoveredItem.color} rounded-2xl flex items-center justify-center shadow-2xl border border-white/10 transition-all duration-500 ${
                      isMenuVisible ? 'rotate-0 scale-100' : 'rotate-180 scale-0'
                    }`}>
                      {React.createElement(hoveredItem.icon, { className: "w-8 h-8 text-white" })}
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-white mb-2 bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
                        {hoveredItem.title}
                      </h3>
                      <div className="w-16 h-1 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full shadow-lg"></div>
                    </div>
                  </div>
                  
                  <div className="mb-6 relative z-10">
                    <p className="text-gray-300 leading-relaxed text-base font-light">
                      {hoveredItem.description}
                    </p>
                  </div>

                  <div className="w-full h-px bg-gradient-to-r from-transparent via-gray-600/30 to-transparent mb-6"></div>

                  <div className="flex gap-3 relative z-10">
                    <button className={`flex-1 bg-gradient-to-r ${hoveredItem.color} text-white font-semibold py-4 px-6 rounded-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-500 flex items-center justify-center gap-3 border border-white/10`}>
                      <span>Использовать</span>
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                      </svg>
                    </button>
                    <button className="w-14 h-14 bg-gray-800/50 hover:bg-gray-700/50 rounded-xl flex items-center justify-center transition-all duration-500 border border-gray-600/30 hover:border-gray-400/30 backdrop-blur-sm">
                      <svg className="w-6 h-6 text-gray-400 hover:text-white transition-colors duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h.01M12 12h.01M19 12h.01M6 12a1 1 0 11-2 0 1 1 0 012 0zm7 0a1 1 0 11-2 0 1 1 0 012 0zm7 0a1 1 0 11-2 0 1 1 0 012 0z" />
                      </svg>
                    </button>
                  </div>
                </>
              ) : (
                <div className="text-center text-gray-400 relative z-10">
                  <div className={`w-24 h-24 bg-gray-800/30 rounded-2xl flex items-center justify-center mx-auto mb-6 border-2 border-dashed border-gray-600/30 backdrop-blur-sm transition-all duration-700 ${
                    isMenuVisible ? 'scale-100 rotate-0' : 'scale-0 rotate-180'
                  }`}
                  style={{
                    transitionDelay: isMenuVisible ? '1.2s' : '0s'
                  }}
                  >
                    <svg className="w-10 h-10 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-semibold text-white mb-3 bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
                    Выберите команду
                  </h3>
                  <p className="text-sm text-gray-400 font-light">Наведите курсор на элемент меню, чтобы увидеть описание</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Модальная карточка при клике */}
      {selectedItem && (
        <div
          className={`fixed inset-0 bg-black/60 backdrop-blur-xl flex items-center justify-center z-50 transition-all duration-700 ${
            isCardVisible ? 'opacity-100' : 'opacity-0 pointer-events-none'
          }`}
          onClick={closeCard}
        >
          <div
            className={`bg-gradient-to-br from-gray-900 to-black rounded-3xl p-8 max-w-md w-full mx-4 shadow-2xl border border-gray-800/50 backdrop-blur-xl transform transition-all duration-700 ${
              isCardVisible ? 'scale-100 translate-y-0 opacity-100' : 'scale-50 translate-y-20 opacity-0'
            }`}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-4 mb-6">
              <div className={`w-16 h-16 bg-gradient-to-br ${selectedItem.color} rounded-2xl flex items-center justify-center shadow-2xl border border-white/10 transform transition-all duration-700 ${
                isCardVisible ? 'rotate-0 scale-100' : 'rotate-180 scale-0'
              }`}>
                {React.createElement(selectedItem.icon, { className: "w-8 h-8 text-white" })}
              </div>
              <div>
                <h2 className="text-2xl font-bold text-white mb-2 bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
                  {selectedItem.title}
                </h2>
                <div className="w-16 h-1 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full shadow-lg"></div>
              </div>
            </div>
            
            <div className="mb-6">
              <p className="text-gray-300 leading-relaxed text-base font-light">
                {selectedItem.description}
              </p>
            </div>

            <div className="w-full h-px bg-gradient-to-r from-transparent via-gray-600/30 to-transparent mb-6"></div>

            <div className="flex gap-3">
              <button className={`flex-1 bg-gradient-to-r ${selectedItem.color} text-white font-semibold py-4 px-6 rounded-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-500 flex items-center justify-center gap-3 border border-white/10`}>
                <span>Использовать</span>
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </button>
              <button 
                onClick={closeCard}
                className="w-14 h-14 bg-gray-800/50 hover:bg-gray-700/50 rounded-xl flex items-center justify-center transition-all duration-500 border border-gray-600/30 hover:border-gray-400/30 backdrop-blur-sm"
              >
                <svg className="w-6 h-6 text-gray-400 hover:text-white transition-colors duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Добавляем кастомные анимации в style */}
      <style jsx>{`
        @keyframes pulse-slow {
          0%, 100% { opacity: 0.3; }
          50% { opacity: 0.1; }
        }
        .animate-pulse-slow {
          animation: pulse-slow 3s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
};

export default CircularMenu;