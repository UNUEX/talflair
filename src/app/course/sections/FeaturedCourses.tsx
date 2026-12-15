// sections/FeaturedCourses.tsx
"use client";
import React, { useCallback, useState } from "react";
import { motion, AnimatePresence, Variants } from "framer-motion";
import { FaStar, FaClock, FaUserGraduate, FaPlay } from "react-icons/fa";
import { useRouter } from "next/navigation";
import Glass from "./ui/Glass"; // Предполагаем, что этот компонент поддерживает className

// --- Types ---
interface FeaturedCoursesProps {
  courses: any[];
  loading: boolean;
  activeCourseIndex: number;
  setActiveCourseIndex: React.Dispatch<React.SetStateAction<number>>;
  filteredCourses: any[];
}

// --- Animation Variants (Cinematic Physics) ---
const sceneVariants: Variants = {
  enter: (direction: number) => ({
    x: direction > 0 ? 100 : -100,
    opacity: 0,
    scale: 0.95,
    filter: "blur(12px)",
  }),
  center: {
    zIndex: 1,
    x: 0,
    opacity: 1,
    scale: 1,
    filter: "blur(0px)",
    transition: {
      duration: 0.6,
      ease: [0.22, 1, 0.36, 1], // Custom cubic-bezier for "heavy" cinematic feel
    },
  },
  exit: (direction: number) => ({
    zIndex: 0,
    x: direction < 0 ? 100 : -100,
    opacity: 0,
    scale: 0.95,
    filter: "blur(12px)",
    transition: {
      duration: 0.5,
      ease: "easeInOut",
    },
  }),
};

const contentStaggerVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: 0.3 + i * 0.1, // Start after image settles
      duration: 0.5,
      ease: "easeOut",
    },
  }),
};

const imageZoomVariants: Variants = {
  initial: { scale: 1.15 },
  animate: { 
    scale: 1,
    transition: { duration: 1.2, ease: "easeOut" } 
  }
};

const FeaturedCourses: React.FC<FeaturedCoursesProps> = ({
  courses = [],
  loading = false,
  activeCourseIndex = 0,
  setActiveCourseIndex,
  filteredCourses = [],
}) => {
  const router = useRouter();
  const [direction, setDirection] = useState(0);

  const handleCourseChange = useCallback(
    (newDirection: "next" | "prev") => {
      setDirection(newDirection === "next" ? 1 : -1);
      setActiveCourseIndex((prev: number) => {
        if (newDirection === "next") {
          return prev === filteredCourses.length - 1 ? 0 : prev + 1;
        } else {
          return prev === 0 ? filteredCourses.length - 1 : prev - 1;
        }
      });
    },
    [filteredCourses.length, setActiveCourseIndex]
  );

  const activeCourse = filteredCourses[activeCourseIndex];

  // Helper to format image URL
  const getImageUrl = (imagePath?: string) => {
    if (!imagePath) return '/images/course-placeholder.jpg';
    if (imagePath.startsWith('/uploads/')) {
      return `http://localhost:5000${imagePath}`;
    }
    return imagePath;
  };

  return (
    <section id="featured-courses" className="relative py-12 overflow-hidden">
      {/* Ambient Background Glow - Dynamic "Stage Light" */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[60%] bg-blue-900/20 blur-[120px] rounded-full pointer-events-none" />

      {/* Header Section */}
      <div className="relative z-10 flex items-center justify-between mb-8 px-2">
        <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
        >
          <h2 className="text-4xl font-bold tracking-tight text-white drop-shadow-lg">
            Выбор редакции <span className="text-blue-500">.</span>
          </h2>
          <p className="text-gray-400 text-sm mt-1 uppercase tracking-widest font-medium">
            Топ курсов этой недели
          </p>
        </motion.div>

        {/* Navigation Controls */}
        <div className="flex gap-3">
          {["prev", "next"].map((dir) => (
            <button
              key={dir}
              onClick={() => handleCourseChange(dir as "next" | "prev")}
              disabled={filteredCourses.length <= 1}
              className={`
                group flex items-center justify-center w-12 h-12 rounded-full 
                bg-white/5 border border-white/10 backdrop-blur-md
                hover:bg-white/10 hover:border-white/20 hover:scale-105 hover:shadow-[0_0_15px_rgba(59,130,246,0.3)]
                transition-all duration-300 disabled:opacity-30 disabled:cursor-not-allowed
              `}
            >
              <span className="text-white/80 group-hover:text-white text-sm">
                {dir === "prev" ? "◀" : "▶"}
              </span>
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <Glass className="h-[500px] flex flex-col items-center justify-center border-white/5 bg-black/40">
           <div className="relative w-16 h-16">
             <div className="absolute inset-0 border-t-2 border-blue-500 rounded-full animate-spin"></div>
             <div className="absolute inset-2 border-t-2 border-fuchsia-500 rounded-full animate-spin opacity-70" style={{ animationDirection: 'reverse' }}></div>
           </div>
           <p className="mt-6 text-gray-400 text-sm tracking-widest uppercase animate-pulse">Загрузка сцены...</p>
        </Glass>
      ) : filteredCourses.length > 0 ? (
        <div className="relative min-h-[550px] w-full">
          <AnimatePresence initial={false} mode="popLayout" custom={direction}>
            <motion.div
              key={activeCourse?._id || activeCourseIndex}
              custom={direction}
              variants={sceneVariants}
              initial="enter"
              animate="center"
              exit="exit"
              className="w-full"
            >
              <Glass className="overflow-hidden border-0 bg-black/40 backdrop-blur-2xl ring-1 ring-white/10 shadow-2xl">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-0">
                  
                  {/* --- Left: Cinematic Image Area (5/12) --- */}
                  <div className="lg:col-span-5 relative h-[300px] lg:h-[550px] overflow-hidden group">
                    <motion.div 
                        variants={imageZoomVariants}
                        initial="initial"
                        animate="animate"
                        className="w-full h-full"
                    >
                        <img
                        src={getImageUrl(activeCourse?.image)}
                        alt={activeCourse?.title}
                        className="w-full h-full object-cover"
                        onError={(e) => {
                            e.currentTarget.src = '/images/course-placeholder.jpg';
                        }}
                        />
                    </motion.div>
                    
                    {/* Overlays */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent lg:bg-gradient-to-r lg:from-transparent lg:via-black/10 lg:to-black/80" />
                    <div className="absolute inset-0 ring-1 ring-inset ring-white/10" />
                    
                    {/* Badge */}
                    <motion.div 
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.5 }}
                        className="absolute top-6 left-6"
                    >
                      <span className="px-4 py-1.5 rounded text-xs font-bold tracking-wider uppercase bg-white/10 border border-white/20 backdrop-blur-md text-white shadow-lg">
                        {activeCourse?.level || 'Original Series'}
                      </span>
                    </motion.div>
                  </div>

                  {/* --- Right: Content Area (7/12) --- */}
                  <div className="lg:col-span-7 p-8 lg:p-12 flex flex-col justify-center relative">
                    {/* Background Texture for Text Area */}
                    <div className="absolute inset-0 bg-gradient-to-br from-transparent to-blue-900/10 pointer-events-none" />

                    {/* Metadata Line */}
                    <motion.div 
                        custom={0} variants={contentStaggerVariants} initial="hidden" animate="visible"
                        className="flex flex-wrap items-center gap-4 mb-4 text-sm"
                    >
                        <div className="flex items-center text-yellow-400 gap-1.5 bg-yellow-400/10 px-3 py-1 rounded-full border border-yellow-400/20">
                            <FaStar className="w-3.5 h-3.5" />
                            <span className="font-bold">{activeCourse?.rating || 4.5}</span>
                        </div>
                        <span className="text-gray-400 flex items-center gap-2">
                            <span className="w-1 h-1 rounded-full bg-gray-500" />
                            {activeCourse?.instructor || 'Неизвестный автор'}
                        </span>
                    </motion.div>

                    {/* Title */}
                    <motion.h3 
                        custom={1} variants={contentStaggerVariants} initial="hidden" animate="visible"
                        className="text-3xl lg:text-5xl font-bold text-white mb-6 leading-tight"
                    >
                      {activeCourse?.title || 'Без названия'}
                    </motion.h3>

                    {/* Description */}
                    <motion.p 
                        custom={2} variants={contentStaggerVariants} initial="hidden" animate="visible"
                        className="text-gray-300 text-lg leading-relaxed mb-8 max-w-2xl font-light"
                    >
                      {typeof activeCourse?.description === 'string' 
                        ? activeCourse.description.substring(0, 180) + (activeCourse.description.length > 180 ? '...' : '')
                        : 'Погрузитесь в изучение нового материала с профессионалами.'
                      }
                    </motion.p>

                    {/* Stats Grid */}
                    <motion.div 
                        custom={3} variants={contentStaggerVariants} initial="hidden" animate="visible"
                        className="grid grid-cols-2 gap-6 mb-10 border-t border-white/5 pt-6"
                    >
                        <div className="flex items-center gap-3">
                            <div className="p-2 rounded-lg bg-blue-500/10 text-blue-400">
                                <FaClock />
                            </div>
                            <div>
                                <p className="text-xs text-gray-500 uppercase tracking-wider">Длительность</p>
                                <p className="text-white font-medium">{activeCourse?.duration || 'Гибкий график'}</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-3">
                            <div className="p-2 rounded-lg bg-fuchsia-500/10 text-fuchsia-400">
                                <FaUserGraduate />
                            </div>
                            <div>
                                <p className="text-xs text-gray-500 uppercase tracking-wider">Студентов</p>
                                <p className="text-white font-medium">{(activeCourse?.students || 0).toLocaleString()}</p>
                            </div>
                        </div>
                    </motion.div>

                    {/* Actions & Price */}
                    <motion.div 
                        custom={4} variants={contentStaggerVariants} initial="hidden" animate="visible"
                        className="flex flex-wrap items-center justify-between gap-6"
                    >
                        <div className="flex flex-col">
                            <span className="text-sm text-gray-400 line-through decoration-gray-600/50">
                                {activeCourse?.price > 0 ? `${(activeCourse.price * 1.2).toLocaleString()}₸` : ''}
                            </span>
                            <span className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-200 to-white">
                                {activeCourse?.price === 0 ? "Бесплатно" : `${(activeCourse?.price || 0).toLocaleString()}₸`}
                            </span>
                        </div>

                        <div className="flex gap-4">
                             <button
                                onClick={() => router.push(`/course/platform/${activeCourse?.slug || activeCourse?._id}`)}
                                className="px-6 py-3 rounded-xl font-semibold text-gray-300 hover:text-white border border-white/10 hover:bg-white/5 transition-all duration-300"
                            >
                                Подробнее
                            </button>
                            <button
                                onClick={() => router.push(`/course/platform/${activeCourse?.slug || activeCourse?._id}`)}
                                className="relative group px-8 py-3 rounded-xl font-bold text-white overflow-hidden"
                            >
                                <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-fuchsia-600 transition-transform duration-300 group-hover:scale-105" />
                                <div className="absolute inset-0 bg-white/20 blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                                <span className="relative flex items-center gap-2">
                                    <FaPlay className="text-xs" /> Начать просмотр
                                </span>
                            </button>
                        </div>
                    </motion.div>
                  </div>
                </div>
              </Glass>
            </motion.div>
          </AnimatePresence>
        </div>
      ) : (
        <Glass className="p-20 text-center border-white/5 bg-black/40">
          <p className="text-gray-500 text-xl font-light">В данный момент премьеры отсутствуют</p>
        </Glass>
      )}
    </section>
  );
};

export default FeaturedCourses;