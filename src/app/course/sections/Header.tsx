import React, { useEffect, useState, useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion, AnimatePresence } from "framer-motion";

// ============================================================================
// TYPES
// ============================================================================

interface HeaderProps {
  coursesCount?: number;
  onStartLearning?: () => void;
  onWatchDemo?: () => void;
}

interface VideoScene {
  id: number;
  src: string;
  title: string;
  subtitle: string;
}

// ============================================================================
// VIDEO SCENES DATA
// ============================================================================

const videoScenes: VideoScene[] = [
  {
    id: 1,
    src: "/img/hero.mp4",
    title: "Учись в новой реальности",
    subtitle: "Революционная платформа с технологиями Unreal Engine 5"
  },
  {
    id: 2,
    src: "/img/0_E.mp4",
    title: "Погрузись в обучение",
    subtitle: "Фотореалистичная графика создаёт полное присутствие"
  },
  {
    id: 3,
    src: "/img/brown.mp4",
    title: "Освой будущее",
    subtitle: "Практические навыки в интерактивной среде"
  },
  {
    id: 4,
    src: "/img/line.mp4",
    title: "Начни сейчас",
    subtitle: "Присоединяйся к тысячам успешных студентов"
  }
];

// ============================================================================
// ANIMATION VARIANTS
// ============================================================================

const titleVariants = {
  hidden: { 
    opacity: 0, 
    y: 60,
    scale: 0.95
  },
  visible: { 
    opacity: 1, 
    y: 0,
    scale: 1,
    transition: {
      duration: 1.2,                 
      ease: [0.25, 0.1, 0.25, 1] as const,
      opacity: { duration: 0.8 }
    }
  },
  exit: {
    opacity: 0,
    y: -30,
    scale: 0.95,
    transition: {
      transition: { duration: 0.6 },   
      ease: [0.4, 0, 0.2, 1] as const
    }
  }
};

const ctaVariants = {
  hidden: { 
    opacity: 0, 
    y: 30,
    scale: 0.95
  },
  visible: { 
    opacity: 1, 
    y: 0,
    scale: 1,
    transition: {
      duration: 0.8,
      delay: 0.6,
      ease: [0.25, 0.1, 0.25, 1] as const
    }
  }
};

const scrollIndicatorVariants = {
  hidden: { 
    opacity: 0,
    y: -20
  },
  visible: { 
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      delay: 1.4,
      ease: "easeOut" as const
    }
  }
};

// ============================================================================
// PRIMARY CTA BUTTON
// ============================================================================

const PrimaryCTA: React.FC<{
  onClick: () => void;
  children: React.ReactNode;
}> = ({ onClick, children }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.button
      onClick={onClick}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.98 }}
      className="group relative px-10 py-5 rounded-2xl font-semibold text-lg overflow-hidden"
      style={{
        background: "linear-gradient(135deg, #3B82F6 0%, #06B6D4 100%)"
      }}
    >
      <motion.div
        className="absolute inset-0 bg-gradient-to-r from-blue-400 to-cyan-300"
        initial={{ opacity: 0 }}
        animate={{ opacity: isHovered ? 0.3 : 0 }}
        transition={{ duration: 0.3 }}
      />

      <motion.div
        className="absolute inset-0 blur-2xl"
        style={{
          background: "linear-gradient(135deg, #3B82F6 0%, #06B6D4 100%)"
        }}
        animate={{
          opacity: isHovered ? 0.6 : 0.3,
          scale: isHovered ? 1.1 : 1
        }}
        transition={{ duration: 0.4 }}
      />

      {isHovered && (
        <motion.div
          className="absolute inset-0 -translate-x-full"
          style={{
            background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent)"
          }}
          animate={{ translateX: ["0%", "200%"] }}
          transition={{ duration: 0.8, ease: "easeInOut" as const }}
        />
      )}

      <span className="relative flex items-center justify-center gap-3 text-white drop-shadow-lg">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
          <path d="M8 5v14l11-7z"/>
        </svg>
        {children}
      </span>
    </motion.button>
  );
};

// ============================================================================
// SECONDARY CTA BUTTON
// ============================================================================

const SecondaryCTA: React.FC<{
  onClick: () => void;
  children: React.ReactNode;
}> = ({ onClick, children }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.button
      onClick={onClick}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.98 }}
      className="relative px-10 py-5 rounded-2xl font-semibold text-lg text-white overflow-hidden"
    >
      <motion.div
        className="absolute inset-0 backdrop-blur-xl bg-white/5 border-2 border-white/20"
        style={{ borderRadius: "1rem" }}
        animate={{
          backgroundColor: isHovered ? "rgba(255,255,255,0.1)" : "rgba(255,255,255,0.05)",
          borderColor: isHovered ? "rgba(255,255,255,0.3)" : "rgba(255,255,255,0.2)"
        }}
        transition={{ duration: 0.3 }}
      />

      <motion.div
        className="absolute inset-0 bg-white/10 blur-xl"
        animate={{
          opacity: isHovered ? 0.5 : 0
        }}
        transition={{ duration: 0.4 }}
      />

      <span className="relative drop-shadow-lg">
        {children}
      </span>
    </motion.button>
  );
};

// ============================================================================
// SCROLL INDICATOR
// ============================================================================

const ScrollIndicator: React.FC<{ currentScene: number; totalScenes: number }> = ({ 
  currentScene, 
  totalScenes 
}) => {
  return (
    <motion.div
      variants={scrollIndicatorVariants}
      initial="hidden"
      animate="visible"
      className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4"
    >
      {/* Scene indicators */}
      <div className="flex gap-2">
        {Array.from({ length: totalScenes }).map((_, idx) => (
          <motion.div
            key={idx}
            className="w-2 h-2 rounded-full"
            animate={{
              backgroundColor: idx === currentScene 
                ? "rgba(255, 255, 255, 0.9)" 
                : "rgba(255, 255, 255, 0.3)",
              scale: idx === currentScene ? 1.2 : 1
            }}
            transition={{ duration: 0.3 }}
          />
        ))}
      </div>

      {/* Scroll hint */}
      <motion.div
        animate={{ y: [0, 16, 0] }}
        transition={{ 
          duration: 2.5, 
          repeat: Infinity, 
          ease: "easeInOut" as const,
          repeatType: "loop" as const
        }}
        className="flex flex-col items-center gap-3"
      >
        <span className="text-sm font-medium tracking-widest text-white/60 uppercase">
          {currentScene < totalScenes - 1 ? "Scroll" : "Продолжить"}
        </span>

        <div className="relative">
          <motion.div
            className="absolute inset-0 blur-lg bg-white/30"
            animate={{ opacity: [0.3, 0.6, 0.3] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
          <svg 
            width="24" 
            height="24" 
            viewBox="0 0 24 24" 
            fill="none"
            className="relative text-white/70"
          >
            <path 
              d="M6 9L12 15L18 9" 
              stroke="currentColor" 
              strokeWidth="2" 
              strokeLinecap="round" 
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </motion.div>
    </motion.div>
  );
};

// ============================================================================
// GRADIENT TEXT
// ============================================================================

const GradientText: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <motion.span
      className="bg-gradient-to-r from-blue-400 via-cyan-400 to-purple-500 bg-clip-text text-transparent"
      animate={{
        backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"]
      }}
      transition={{
        duration: 8,
        repeat: Infinity,
        ease: "linear" as const
      }}
      style={{
        backgroundSize: "200% 200%"
      }}
    >
      {children}
    </motion.span>
  );
};

// ============================================================================
// MAIN HEADER COMPONENT
// ============================================================================

const Header: React.FC<HeaderProps> = ({ 
  coursesCount = 0,
  onStartLearning,
  onWatchDemo 
}) => {
  const [currentScene, setCurrentScene] = useState(0);
  const [canScrollPast, setCanScrollPast] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const totalScenes = videoScenes.length;
  const isLastScene = currentScene === totalScenes - 1;

  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (!ticking && containerRef.current) {
        window.requestAnimationFrame(() => {
          const scrollY = window.scrollY;
          const viewportHeight = window.innerHeight;
          
          // Calculate scene based on scroll position
          // Each scene requires scrolling ~70vh
          const sceneThreshold = viewportHeight * 0.7;

// Для первых 3 сцен — считаем как раньше
          // На 4-й сцене — больше не ограничиваем сцену, просто фиксируем как последнюю
          let newScene = Math.floor(scrollY / sceneThreshold);
          if (newScene >= totalScenes - 1) {
            newScene = totalScenes - 1;
            setCanScrollPast(true); // Разрешаем скролл дальше сразу при достижении 4-й сцены
          } else {
            setCanScrollPast(false);
          }

          if (newScene !== currentScene) {
            setCurrentScene(newScene);
          }

          ticking = false;
        });

        ticking = true;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [currentScene, totalScenes]);

  const handleStartLearning = () => {
    if (onStartLearning) {
      onStartLearning();
    } else {
      window.location.href = "/subscription";
    }
  };

  const handleWatchDemo = () => {
    if (onWatchDemo) {
      onWatchDemo();
    } else {
      // Scroll past the header to the next section
      const totalHeight = window.innerHeight * 0.7 * totalScenes;
      window.scrollTo({ top: totalHeight + 100, behavior: "smooth" });
    }
  };

  const currentSceneData = videoScenes[currentScene];

  return (
    <div ref={containerRef}>
{/* Убираем огромный spacer для последних сцен */}
      {/* Оставляем spacer только для первых 3 переходов (3 × 70vh) */}
      <div style={{ height: `${Math.min(currentScene + 1, totalScenes - 1) * 70}vh` }} />
      
{/* Header теперь НЕ всегда fixed */}
      <header 
        className={`left-0 right-0 w-full overflow-hidden bg-black z-40 transition-all duration-1000 ${
          isLastScene && canScrollPast 
            ? 'relative h-screen'  // На последней сцене — обычный блок, не фиксированный
            : 'fixed top-0 h-screen' // Первые 3 сцены — фиксированный
        }`}
        style={{
          pointerEvents: (isLastScene && canScrollPast) ? "auto" : (canScrollPast ? "none" : "auto")
        }}
      >
        {/* Video Background Layer */}
        <div className="absolute inset-0 w-full h-full">
          {/* Gradient overlays */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/40 to-black/90 z-10" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/50 via-transparent to-black/50 z-10" />

          {/* Videos - crossfade between scenes */}
          <AnimatePresence mode="wait">
            <motion.video
              key={currentSceneData.id}
              autoPlay
              loop
              muted
              playsInline
              className="absolute inset-0 w-full h-full object-cover"
              initial={{ opacity: 0, scale: 1.05 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 1.2, ease: [0.4, 0, 0.2, 1] as const }}
            >
              <source src={currentSceneData.src} type="video/mp4" />
            </motion.video>
          </AnimatePresence>

          {/* Vignette */}
          <div className="absolute inset-0 bg-radial-gradient from-transparent via-transparent to-black/60 z-10" />
        </div>

        {/* Light rays */}
        <div className="absolute inset-0 z-10 pointer-events-none opacity-20">
          <div className="absolute top-0 left-1/4 w-1 h-full bg-gradient-to-b from-blue-400/50 via-transparent to-transparent blur-xl transform -skew-x-12" />
          <div className="absolute top-0 right-1/4 w-1 h-full bg-gradient-to-b from-purple-400/50 via-transparent to-transparent blur-xl transform skew-x-12" />
        </div>

        {/* Main Content */}
        <div 
          className="relative z-20 h-full flex flex-col items-center justify-center px-6"
          style={{ pointerEvents: "auto" }}
        >
          <div className="max-w-6xl mx-auto text-center">
            {/* Dynamic Title */}
            <AnimatePresence mode="wait">
              <motion.h1
                key={currentSceneData.id}
                variants={shouldReduceMotion ? {} : titleVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-white mb-8 leading-[1.1] tracking-tight"
              >
                {currentScene === 0 ? (
                  <>
                    Учись в
                    <br />
                    <GradientText>новой реальности</GradientText>
                  </>
                ) : (
                  <GradientText>{currentSceneData.title}</GradientText>
                )}
              </motion.h1>
            </AnimatePresence>

            {/* Dynamic Description */}
            <AnimatePresence mode="wait">
              <motion.p
                key={`desc-${currentSceneData.id}`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="text-lg sm:text-xl md:text-2xl text-gray-200 max-w-3xl mx-auto mb-12 leading-relaxed font-light"
              >
                {currentSceneData.subtitle}
              </motion.p>
            </AnimatePresence>

            {/* CTA Buttons - show only on first and last scene */}
            {(currentScene === 0 || currentScene === totalScenes - 1) && (
              <motion.div
                key={`cta-${currentScene}`}
                variants={shouldReduceMotion ? {} : ctaVariants}
                initial="hidden"
                animate="visible"
                className="flex flex-col sm:flex-row justify-center items-center gap-5"
              >
                <PrimaryCTA onClick={handleStartLearning}>
                  Начать обучение бесплатно
                </PrimaryCTA>
                
                <SecondaryCTA onClick={handleWatchDemo}>
                  {currentScene === totalScenes - 1 ? "Смотреть курсы" : "Смотреть демо"}
                </SecondaryCTA>
              </motion.div>
            )}

            {/* Stats badge */}
            {coursesCount > 0 && currentScene === 0 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1, duration: 0.8 }}
                className="mt-12 inline-flex items-center gap-2 px-6 py-3 rounded-full backdrop-blur-xl bg-white/5 border border-white/10"
              >
                <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                <span className="text-sm text-gray-300">
                  <strong className="text-white font-semibold">{coursesCount}+</strong> активных курсов
                </span>
              </motion.div>
            )}
          </div>

{/* ScrollIndicator показываем только если не на последней сцене или ещё не прошли */}
            {!shouldReduceMotion && !isLastScene && (
              <ScrollIndicator currentScene={currentScene} totalScenes={totalScenes} />
            )}
        </div>

        {/* Bottom fade */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black to-transparent z-20 pointer-events-none" />
      </header>
    </div>
  );
};

export default Header;