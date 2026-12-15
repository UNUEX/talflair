// components/Hero.tsx - Минималистичный профессиональный дизайн
'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useRouter } from "next/navigation";
import { FiArrowRight, FiPlay, FiPause } from "react-icons/fi";

const valuePropositions = [
  "AI-powered educational intelligence",
  "Seamless university collaboration", 
  "Global talent connectivity",
];

const features = [
  { 
    id: 1, 
    title: "AI Planning", 
    stat: "95%", 
    color: "#3B82F6",
    description: "95% accuracy rate",
    gradient: "from-blue-50 to-cyan-50",
    image: "/img/aut.png"
  },
  { 
    id: 2, 
    title: "Collaboration", 
    stat: "50K+", 
    color: "#8B5CF6",
    description: "50K+ active users",
    gradient: "from-purple-50 to-pink-50",
    image: "/img/aut4.png"
  },
  { 
    id: 3, 
    title: "Automation", 
    stat: "80%", 
    color: "#10B981",
    description: "80% time saved",
    gradient: "from-emerald-50 to-green-50",
    image: "/img/aut2.png"
  },
  { 
    id: 4, 
    title: "Security", 
    stat: "99.9%", 
    color: "#F59E0B",
    description: "99.9% uptime",
    gradient: "from-amber-50 to-orange-50",
    image: "/img/aut3.png"
  },
];

export default function Hero() {
  const [valuePropIndex, setValuePropIndex] = useState(0);
  const [activeFeature, setActiveFeature] = useState(features[0]);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const router = useRouter();

  // Автопрокрутка текстов
  useEffect(() => {
    if (!isAutoPlaying) return;
    
    const interval = setInterval(() => {
      setValuePropIndex(prev => (prev + 1) % valuePropositions.length);
    }, 4000);
    
    return () => clearInterval(interval);
  }, [isAutoPlaying]);

  // Автопрокрутка карточек
  useEffect(() => {
    if (!isAutoPlaying) return;
    
    const cardInterval = setInterval(() => {
      setActiveFeature(prev => {
        const currentIndex = features.findIndex(f => f.id === prev.id);
        const nextIndex = (currentIndex + 1) % features.length;
        return features[nextIndex];
      });
    }, 5000);
    
    return () => clearInterval(cardInterval);
  }, [isAutoPlaying]);

  const handleFeatureClick = (feature: typeof features[0]) => {
    setActiveFeature(feature);
    setIsAutoPlaying(false);
    setTimeout(() => setIsAutoPlaying(true), 10000);
  };

  return (
    <section className="min-h-screen flex items-center px-6 md:px-12 relative bg-white">
      {/* Минималистичный фон */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50/20 via-white to-purple-50/10" />
        <div className="absolute top-1/4 -right-24 w-96 h-96 bg-blue-100/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 -left-16 w-72 h-72 bg-purple-100/10 rounded-full blur-3xl" />

       {/* Анимированные геометрические фигуры на фоне */}
  <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
    {/* Вращающийся квадрат - темный вариант */}
    <motion.div
      className="absolute top-1/4 right-1/4 w-64 h-64"
      animate={{
        rotateX: [0, 360],
        rotateY: [0, 180],
      }}
      transition={{
        duration: 20,
        repeat: Infinity,
        ease: "linear",
      }}
    >
      <div className="w-full h-full border-2 border-gray-900/30 rounded-3xl transform rotate-45" />
    </motion.div>

    {/* Вращающийся круг - темный вариант */}
    <motion.div
      className="absolute bottom-1/3 left-1/4 w78 h-58"
      animate={{
        rotateX: [180, 0],
        rotateY: [90, 270],
      }}
      transition={{
        duration: 15,
        repeat: Infinity,
        ease: "linear",
      }}
    >
      <div className="w-full h-full border-2 border-gray-800/40 rounded-full" />
    </motion.div>

{/* Темные сферы с градиентом */}
<motion.div
  className="absolute top-20 left-20 w-96 h-96 bg-gradient-to-br from-blue-400 to-red-200 rounded-full blur-3xl"
  animate={{
    scale: [1, 3.2, 3.2, 1], // Добавлен 4-й кадр для плавного возврата
    borderRadius: ["50%", "40% 60% 70% 30%", "30% 70% 50% 60%", "50%"], // Плавный переход туда и обратно
  }}
  transition={{
    duration: 8, // длительность для более плавного перехода
    repeat: Infinity,
    ease: "easeInOut", // Плавная функция easing
    times: [0, 0.3, 0.7, 1], // Временные точки для каждого кадра (30%, 70%, 100%)
  }}
/>

    <motion.div
      className="absolute bottom-20 right-20 w-80 h-80 bg-gradient-to-tr from-black/15 to-gray-800/10 rounded-full blur-3xl"
      animate={{
        scale: [1.2, 1, 1.2],
        borderRadius: ["40% 60% 70% 30%", "50%", "30% 70% 50% 60%"],
      }}
      transition={{
        duration: 10,
        repeat: Infinity,
      }}
    />

    {/* Дополнительные темные элементы */}
    <motion.div
      className="absolute top-1/2 left-1/3 w-32 h-32"
      animate={{
        rotate: [0, 360],
      }}
      transition={{
        duration: 25,
        repeat: Infinity,
        ease: "linear",
      }}
    >
      <div className="w-full h-full border border-gray-800/30 rounded-lg" />
    </motion.div>

    {/* Темные частицы */}
    {[...Array(15)].map((_, i) => (
      <motion.div
        key={i}
        className="absolute w-1.5 h-1.5 bg-gray-800/40 rounded-full"
        style={{
          left: `${Math.random() * 100}%`,
          top: `${Math.random() * 100}%`,
        }}
        animate={{
          y: [0, -20, 0],
          x: [0, Math.random() * 10 - 5, 0],
          opacity: [0.2, 0.6, 0.2],
        }}
        transition={{
          duration: Math.random() * 3 + 2,
          repeat: Infinity,
          delay: Math.random() * 5,
        }}
      />
    ))}
  </div>
        
        {/* Точки */}
        {[...Array(8)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 rounded-full bg-blue-200/40"
            style={{
              left: `${10 + (i * 10)}%`,
              top: `${20 + (i * 8) % 70}%`,
            }}
          />
        ))}
      </div>

      {/* Основной контент */}
      <div className="w-full max-w-6xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Левая часть */}
          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-6">
              <div className="flex items-center gap-3">
                <div className="w-6 h-px bg-gray-800" />
                <span className="text-xs text-gray-600 tracking-widest uppercase">
                  Talflair PLATFORM
                </span>
              </div>
              
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-light text-gray-900 leading-tight">
              Talflair
                <br />
                <span className="font-normal"> Intelligent Platform</span>
              </h1>
              
              {/* Сменяющийся текст с контролами */}
              <div className="space-y-4">
                <div className="h-16">
                  <motion.p
                    key={valuePropIndex}
                    className="text-lg text-gray-600 font-light max-w-xl"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.4 }}
                  >
                    {valuePropositions[valuePropIndex]}
                  </motion.p>
                </div>
                
                {/* Контролы */}
                <div className="flex items-center gap-4">
                  <div className="flex gap-1">
                    {valuePropositions.map((_, i) => (
                      <button
                        key={i}
                        className={`w-1.5 h-1.5 rounded-full transition-colors ${
                          i === valuePropIndex ? 'bg-gray-900' : 'bg-gray-300'
                        }`}
                        onClick={() => {
                          setValuePropIndex(i);
                          setIsAutoPlaying(false);
                          setTimeout(() => setIsAutoPlaying(true), 5000);
                        }}
                      />
                    ))}
                  </div>
                  
                  <button
                    className="flex items-center gap-2 text-sm text-gray-600 hover:text-gray-900 transition-colors"
                    onClick={() => setIsAutoPlaying(!isAutoPlaying)}
                  >
                    {isAutoPlaying ? <FiPause size={12} /> : <FiPlay size={12} />}
                    <span>{isAutoPlaying ? "Pause" : "Play"}</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Кнопки */}
            <div className="flex flex-col sm:flex-row gap-3 pt-6">
              <motion.button
                className="group relative px-6 py-3 bg-gray-900 text-white 
                         flex items-center justify-center gap-2 text-sm font-medium rounded-lg overflow-hidden"
                onClick={() => router.push("/auth")}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.95 }}
                initial={false}
                animate={{ 
                  scale: [1, 0.98, 1],
                  transition: { duration: 0.2 }
                }}
              >
                <span className="relative z-10">Get Started</span>
                <FiArrowRight className="relative z-10 transition-transform group-hover:translate-x-1" />
                <motion.div 
                  className="absolute inset-0 bg-gradient-to-r from-gray-800 to-gray-900"
                  initial={{ x: "-100%" }}
                  whileHover={{ x: 0 }}
                  transition={{ duration: 0.3 }}
                />
              </motion.button>
              
              <button
                className="px-6 py-3 border border-gray-300 text-gray-700 text-sm font-medium rounded-lg bg-white/50 backdrop-blur-sm hover:bg-gray-50 transition-colors"
                onClick={() => router.push("/demo")}
              >
                View Demo
              </button>
            </div>
          </div>

          {/* Правая часть - Карточки фич (оригинальный дизайн) */}
          <div className="lg:col-span-5">
            <div className="space-y-6">
              {/* Навигация по фичам - оригинальный стиль */}
              <div className="mb-4">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <h3 className="text-sm font-medium text-gray-900">Features</h3>
                    <div className="w-2 h-2 bg-gray-900 rounded-full animate-pulse" />
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-2">
                  {features.map((feature) => (
                    <motion.button
                      key={feature.id}
                      className={`p-3 rounded-lg text-left transition-all duration-300 relative overflow-hidden group ${
                        activeFeature.id === feature.id 
                          ? 'bg-gray-900 text-white' 
                          : 'bg-white/50 backdrop-blur-sm border border-gray-100'
                      }`}
                      onClick={() => handleFeatureClick(feature)}
                      whileHover={{ y: -2 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      {/* Активная индикация */}
                      {activeFeature.id === feature.id && (
                        <>
                          <motion.div 
                            className="absolute inset-0 bg-gradient-to-r from-gray-900 to-gray-800"
                            layoutId="activeFeatureBackground"
                          />
                          <motion.div 
                            className="absolute left-0 top-0 bottom-0 w-1 bg-white"
                            layoutId="activeFeatureIndicator"
                          />
                        </>
                      )}
                      
                      <div className="relative z-10 flex items-center justify-between">
                        <div>
                          <div className={`text-sm font-medium ${
                            activeFeature.id === feature.id ? 'text-white' : 'text-gray-900'
                          }`}>
                            {feature.title}
                          </div>
                          <div className={`text-xs mt-0.5 ${
                            activeFeature.id === feature.id ? 'text-gray-300' : 'text-gray-500'
                          }`}>
                            {feature.description}
                          </div>
                        </div>
                        <div className={`text-sm font-medium px-2 py-1 rounded ${
                          activeFeature.id === feature.id 
                            ? 'bg-white/20 text-white' 
                            : 'bg-gray-100 text-gray-700'
                        }`}>
                          {feature.stat}
                        </div>
                      </div>
                    </motion.button>
                  ))}
                </div>
              </div>

              {/* Карточка превью (оригинальный дизайн) */}
              <motion.div
                key={activeFeature.id}
                className="rounded-xl overflow-hidden border border-gray-200 bg-white/50 backdrop-blur-sm group cursor-pointer"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3 }}
                whileHover={{ y: -4 }}
                onClick={() => router.push(`/feature/${activeFeature.id}`)}
              >
                {/* Пастельный градиентный фон карточки */}
                <div className={`absolute inset-0 bg-gradient-to-br ${activeFeature.gradient} opacity-10`} />
                
                {/* Минималистичный заголовок */}
                <div className="relative p-4 border-b border-gray-100/50">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div 
                        className="w-8 h-8 rounded-lg flex items-center justify-center text-white text-sm font-medium"
                        style={{ backgroundColor: activeFeature.color }}
                      >
                        {activeFeature.id}
                      </div>
                      <div>
                        <h4 className="text-sm font-medium text-gray-900">{activeFeature.title}</h4>
                        <p className="text-xs text-gray-500 mt-0.5">Platform feature preview</p>
                      </div>
                    </div>
                    <div className="text-xs text-gray-400 font-mono opacity-0 group-hover:opacity-100 transition-opacity">
                      ↗
                    </div>
                  </div>
                </div>

                {/* Интерактивное изображение */}
                <div className="relative h-48 bg-gray-100 overflow-hidden">
                  <motion.div 
                    className="absolute inset-0"
                    style={{
                      backgroundImage: `url(${activeFeature.image})`,
                      backgroundSize: 'cover',
                      backgroundPosition: 'center',
                      scale: 1.1,
                    }}
                    animate={{
                      scale: [1, 1.05, 1],
                    }}
                    transition={{
                      duration: 20,
                      repeat: Infinity,
                      repeatType: "reverse",
                    }}
                  />
                  <div 
                    className="absolute inset-0"
                    style={{ backgroundColor: `${activeFeature.color}20` }}
                  />
                  
                  {/* Интерактивные индикаторы */}
                  <div className="absolute bottom-4 left-4">
                    <div className="flex gap-1">
                      {features.map((feature) => (
                        <div
                          key={feature.id}
                          className={`w-8 h-0.5 rounded-full ${
                            activeFeature.id === feature.id 
                              ? 'bg-white' 
                              : 'bg-white/40'
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                </div>

                {/* Минималистичные действия */}
                <div className="relative p-4">
                  <div className="flex items-center justify-between">
                    <motion.div 
                      className="text-xs text-gray-500 flex items-center gap-2"
                      animate={{ x: [0, 2, 0] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    >
                      <span>↻</span>
                      <span>Auto-rotating</span>
                    </motion.div>
                    <motion.button
                      className="px-3 py-1.5 bg-gray-900 text-white text-xs font-medium rounded-md hover:bg-gray-800 flex items-center gap-1.5"
                      whileHover={{ scale: 1.05, backgroundColor: activeFeature.color }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <span>Explore</span>
                      <FiArrowRight size={10} />
                    </motion.button>
                  </div>
                </div>
              </motion.div>

              {/* Интерактивные подсказки */}
              <motion.div 
                className="flex items-center justify-between text-xs text-gray-400"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
              >
                <div className="flex items-center gap-2 cursor-help">
                  <span className="w-2 h-2 border border-gray-400 rounded-full" />
                  <span>Click features to preview</span>
                </div>
                <div className="flex items-center gap-1 bg-white/50 px-2 py-1 rounded-full">
                  <span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse" />
                  <span className="text-gray-600">Live</span>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>

      {/* Индикатор скролла */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 cursor-pointer"
        onClick={() => window.scrollBy({ top: window.innerHeight * 0.8, behavior: 'smooth' })}
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <div className="flex flex-col items-center gap-2">
          <div className="w-6 h-10 border border-gray-300 rounded-full flex justify-center pt-2">
            <div className="w-0.5 h-2 bg-gray-400 rounded-full" />
          </div>
          <span className="text-xs text-gray-500">Scroll to explore</span>
        </div>
      </motion.div>
    </section>
  );
}