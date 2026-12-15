'use client';

import React, { useState, useEffect } from 'react';

const Page = () => {
  const [activeCard, setActiveCard] = useState(0);
  const [buttonHover, setButtonHover] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const [showFirstBlock, setShowFirstBlock] = useState(true);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      setScrollY(currentScrollY);
      
      // Скрываем блок 1, когда проскролили больше высоты экрана
      if (currentScrollY > window.innerHeight * 0.8) {
        setShowFirstBlock(false);
      } else {
        setShowFirstBlock(true);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const cards = [
    {
      title: 'Премиум',
      price: '2990 ₽',
      features: ['Все функции', 'Поддержка 24/7', 'Безлимитное использование']
    },
    {
      title: 'Стандарт',
      price: '1990 ₽',
      features: ['Основные функции', 'Поддержка в часы работы', 'До 100 пользователей']
    },
    {
      title: 'Базовый',
      price: '990 ₽',
      features: ['Ограниченный функционал', 'Email поддержка', 'До 10 пользователей']
    }
  ];

  // Рассчитываем смещение только для контента
  const contentOffset = showFirstBlock ? Math.max(0, -scrollY * 0.5) : -window.innerHeight;

  // Обработчики для кнопок с правильной типизацией
  const handlePrimaryButtonHover = (e: React.MouseEvent<HTMLButtonElement>) => {
    const target = e.currentTarget;
    target.style.transform = 'scale(1.05)';
    target.style.boxShadow = '0 20px 40px rgba(59, 130, 246, 0.4)';
  };

  const handlePrimaryButtonLeave = (e: React.MouseEvent<HTMLButtonElement>) => {
    const target = e.currentTarget;
    target.style.transform = 'scale(1)';
    target.style.boxShadow = '0 4px 6px rgba(0, 0, 0, 0.1)';
  };

  const handleSecondaryButtonHover = (e: React.MouseEvent<HTMLButtonElement>) => {
    const target = e.currentTarget;
    target.style.transform = 'scale(1.05)';
    target.style.borderColor = 'rgb(34, 211, 238)';
  };

  const handleSecondaryButtonLeave = (e: React.MouseEvent<HTMLButtonElement>) => {
    const target = e.currentTarget;
    target.style.transform = 'scale(1)';
    target.style.borderColor = 'rgba(96, 165, 250, 0.5)';
  };

  const handleCardHover = (e: React.MouseEvent<HTMLButtonElement>) => {
    const target = e.currentTarget;
    target.style.transform = 'translateY(-5px)';
  };

  const handleCardLeave = (e: React.MouseEvent<HTMLButtonElement>) => {
    const target = e.currentTarget;
    target.style.transform = 'translateY(0)';
  };

  const handleImageHover = (e: React.MouseEvent<HTMLImageElement>) => {
    const target = e.currentTarget;
    target.style.transform = 'scale(1.05)';
  };

  const handleImageLeave = (e: React.MouseEvent<HTMLImageElement>) => {
    const target = e.currentTarget;
    target.style.transform = 'scale(1)';
  };

  const handlePlusButtonHover = (e: React.MouseEvent<HTMLButtonElement>) => {
    const target = e.currentTarget;
    target.style.transform = 'scale(1.1) rotate(90deg)';
  };

  const handlePlusButtonLeave = (e: React.MouseEvent<HTMLButtonElement>) => {
    const target = e.currentTarget;
    target.style.transform = 'scale(1) rotate(0deg)';
  };

  return (
    <div style={{
      minHeight: '200vh',
      backgroundColor: 'transparent', // ИЗМЕНЕНИЕ: убрали черный фон
      fontFamily: 'Arial, sans-serif',
      position: 'relative'
    }}>
      {/* Блок 1 - фон стоит на месте */}
      <div style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100vh',
        background: "linear-gradient(135deg, rgba(3, 7, 18, 1) 0%, rgba(70, 88, 231, 1) 50%, rgba(3, 7, 18, 1) 100%)",
        zIndex: 5,
        display: showFirstBlock ? 'block' : 'none'
      }}>
        {/* Контент блока 1 - прокручивается поверх фона */}
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          transform: `translateY(${contentOffset}px)`,
          transition: 'transform 0.1s ease-out',
          zIndex: 6
        }}>
          {/* Ваш герой блок */}
          <div className="motion-smooth min-h-screen flex flex-col lg:flex-row justify-center items-center py-24 relative px-4 z-30 overflow-hidden">
            {/* Градиентный фон */}
            <div className="absolute inset-0 -z-10 overflow-hidden">
              <div 
                className="absolute inset-0"
                style={{
                  background: "linear-gradient(135deg, rgba(3, 7, 18, 1) 0%, rgba(70, 88, 231, 1) 50%, rgba(3, 7, 18, 1) 100%)"
                }}
              ></div>
              <div 
                className="absolute inset-0"
                style={{
                  background: "radial-gradient(ellipse at center, rgba(255, 255, 255, 0) 0%, rgba(0, 0, 0, 0.4) 40%, rgba(0, 0, 0, 0.8) 100%)"
                }}
              ></div>
            </div>

            {/* Левая часть - основной контент */}
            <div className="flex-1 flex flex-col items-center lg:items-start text-center lg:text-left lg:pr-12 max-w-2xl lg:ml-32">
              <div className="relative">
                <h1 className="text-5xl md:text-7xl lg:text-8xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-blue-100 via-blue-300 to-blue-400 relative tracking-tight drop-shadow-2xl">
                  Júz
                </h1>
                <div className="mt-2">
                  <span className="text-sm md:text-base bg-gradient-to-r from-sky-300 to-blue-400 bg-clip-text text-transparent font-semibold drop-shadow">
                    Educational Platform
                  </span>
                </div>
              </div>

              <p className="mt-8 text-xl md:text-2xl text-blue-100 max-w-3xl mx-auto lg:mx-0 leading-relaxed font-medium drop-shadow">
                AI-driven university recommendations for students
              </p>

              <div className="mt-6 text-lg bg-gradient-to-r from-sky-200 to-blue-300 bg-clip-text text-transparent max-w-2xl mx-auto lg:mx-0 italic font-medium">
                "Júz helped me find my dream university!" — Aizhan, Student
              </div>

              {/* Улучшенные кнопки призыва к действию */}
              <div className="mt-12 flex flex-col sm:flex-row gap-6 items-center">
                <button
                  className="px-10 py-5 bg-gradient-to-r from-blue-600 via-blue-500 to-cyan-600 rounded-2xl shadow-2xl hover:shadow-blue-500/30 transition-all relative overflow-hidden group text-white font-bold text-lg min-w-[200px]"
                  style={{
                    transition: 'all 0.3s ease'
                  }}
                  onMouseEnter={handlePrimaryButtonHover}
                  onMouseLeave={handlePrimaryButtonLeave}
                >
                  <span className="relative z-10 text-white flex items-center justify-center gap-3">
                    Начать путешествие
                  </span>
                </button>
                
                <button
                  className="px-10 py-5 bg-transparent border-2 border-blue-400/50 rounded-2xl hover:border-cyan-400 hover:bg-gradient-to-r hover:from-blue-500/10 hover:to-cyan-500/10 transition-all text-blue-200 backdrop-blur-sm font-semibold text-lg min-w-[180px] group"
                  style={{
                    transition: 'all 0.3s ease'
                  }}
                  onMouseEnter={handleSecondaryButtonHover}
                  onMouseLeave={handleSecondaryButtonLeave}
                >
                  <span className="bg-gradient-to-r from-blue-200 to-cyan-200 bg-clip-text text-transparent flex items-center justify-center gap-3 group-hover:from-white group-hover:to-white transition-all">
                    Узнать больше
                  </span>
                </button>
              </div>

              <div className="mt-16">
                <p className="mt-2 text-blue-200/80 text-sm font-medium">Листайте вниз</p>
              </div>
            </div>

            {/* Правая часть - понятный и красивый дизайн */}
            <div className="flex-1 flex justify-center lg:justify-start lg:pl-12 mt-12 lg:mt-0 max-w-2xl">
              <div className="flex flex-col items-start space-y-8 w-full max-w-lg">
                {/* Горизонтальные карточки функций */}
                <div className="grid grid-cols-2 gap-4 w-full">
                  {[
                    { 
                      label: "Plan", 
                      description: "AI планирование",
                    },
                    { 
                      label: "Collaborate", 
                      description: "Совместная работа",
                    },
                    { 
                      label: "Automate", 
                      description: "Автоматизация", 
                    },
                    { 
                      label: "Secure", 
                      description: "Безопасность",
                    }
                  ].map((item, index) => (
                    <button
                      key={index}
                      className="p-4 rounded-2xl border-2 backdrop-blur-sm transition-all duration-300 text-left group bg-gray-800/50 border-gray-600/30 hover:border-gray-500/50 hover:bg-gray-700/50"
                      style={{
                        transition: 'all 0.3s ease'
                      }}
                      onMouseEnter={handleCardHover}
                      onMouseLeave={handleCardLeave}
                    >
                      <div className="flex items-center gap-3">
                        <div className="p-3 rounded-xl bg-blue-500/10 border border-blue-500/20 group-hover:scale-110 transition-transform">
                          <span className="text-xl"></span>
                        </div>
                        <div className="flex-1">
                          <h3 className="font-semibold text-sm text-gray-300">
                            {item.label}
                          </h3>
                          <p className="text-xs text-gray-500">
                            {item.description}
                          </p>
                        </div>
                      </div>
                    </button>
                  ))}
                </div>

                {/* Большой превью-контейнер */}
                <div className="w-full h-80 rounded-3xl overflow-hidden relative group">
                  <div className="relative w-full h-full">
                    <img
                      src="/img/palet2.png"
                      alt="Feature preview"
                      className="w-full h-full object-cover"
                      style={{
                        transition: 'transform 0.3s ease'
                      }}
                      onMouseEnter={handleImageHover}
                      onMouseLeave={handleImageLeave}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 via-gray-900/30 to-transparent" />
                  </div>

                  <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-gray-900 to-transparent">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="text-white font-bold text-lg mb-1">
                          Plan
                        </h3>
                        <p className="text-gray-300 text-sm">
                          Интеллектуальное планирование пути
                        </p>
                      </div>
                      
                      <button 
                        className="bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/20 text-white p-3 rounded-xl transition-all"
                        style={{
                          transition: 'all 0.3s ease'
                        }}
                        onMouseEnter={handlePlusButtonHover}
                        onMouseLeave={handlePlusButtonLeave}
                      >
                        +
                      </button>
                    </div>
                  </div>

                  <div className="absolute top-4 right-4 bg-green-500/20 backdrop-blur-sm text-green-400 text-xs px-3 py-1 rounded-full border border-green-500/30">
                    ● Активно
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute bottom-0 left-0 w-full h-40 bg-gradient-to-t from-gray-900 via-gray-900/70 to-transparent pointer-events-none" />
          </div>
        </div>
      </div>

      {/* Блок 2 - Заменен на ваш дизайн */}
      <section
        className="py-20 px-4 relative z-40 overflow-hidden"
        style={{
          borderRadius: "60px 60px 0 0",
          boxShadow: "0 -10px 50px rgba(0,0,0,0.3)",
          marginTop: "-60px",
          position: 'relative',
          top: '100vh',
          left: 0,
          width: '100%',
          minHeight: '100vh',
          backgroundColor: '#1a1a1a',
          color: 'white',
          padding: '80px 20px',
          display: 'flex',
          alignItems: 'center',
          zIndex: 10
        }}
      >
        {/* Видео фон */}
        <div className="absolute inset-0 z-0">
          <video
            autoPlay
            muted
            loop
            playsInline
            className="w-full h-full object-cover"
          >
            <source src="/img/book.mp4" type="video/mp4" />
          </video>
          
          {/* Затемняющий оверлей */}
          <div 
            className="absolute inset-0"
            style={{
              background: "linear-gradient(to bottom, rgba(0, 0, 0, 0.4) 0%, rgba(0, 0, 0, 0.6) 100%)"
            }}
          />
        </div>

        <div className="max-w-6xl mx-auto relative z-10">
          <div
            className="text-center max-w-4xl mx-auto mb-16"
          >
            <h2
              className="text-4xl md:text-6xl font-bold text-white mb-6"
            >
              От старта до успеха <br />
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-500">
                один путь, одна система
              </span>
            </h2>
            <p className="text-xl text-gray-200 mt-4">
              «Учись. Расти. Достигай.»
            </p>
          </div>

          <div className="flex flex-col sm:flex-row justify-center items-center gap-6 max-w-2xl mx-auto">
            <input
              type="email"
              placeholder="Введите ваш email"
              className="px-6 py-3 w-full rounded-lg bg-gray-800/80 backdrop-blur-sm text-gray-200 placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 border border-gray-600"
            />
            <button className="bg-gradient-to-r from-green-500 to-teal-600 hover:from-green-600 hover:to-teal-700 text-white font-semibold px-6 py-3 rounded-lg transition-all shadow-lg hover:shadow-green-500/20">
              Присоединиться
            </button>
            <button className="border border-gray-400 text-gray-200 font-semibold px-6 py-3 rounded-lg hover:bg-gray-700/50 transition-all backdrop-blur-sm">
              Узнать больше
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Page;