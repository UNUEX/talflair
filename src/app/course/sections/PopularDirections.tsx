// sections/PopularDirections.tsx
"use client";
import React from "react";
import { motion, Variants } from "framer-motion";
import Glass from "./ui/Glass";

// --- Types ---
interface Direction {
  title: string;
  count: number;
  icon: string;
  category: string;
  students?: number;
}

interface PopularDirectionsProps {
  popularDirections: Direction[];
}

// --- Animation Variants ---
const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08, // Быстрый, ритмичный каскад
      delayChildren: 0.2,
    },
  },
};

const cardVariants: Variants = {
  hidden: { 
    opacity: 0, 
    y: 20, 
    scale: 0.95,
    filter: "blur(5px)" 
  },
  visible: { 
    opacity: 1, 
    y: 0, 
    scale: 1,
    filter: "blur(0px)",
    transition: {
      type: "spring",
      stiffness: 100,
      damping: 20,
    }
  },
};

const progressVariants: Variants = {
  hidden: { width: 0, opacity: 0 },
  visible: (progress: number) => ({
    width: `${progress}%`,
    opacity: 1,
    transition: { 
      duration: 1.5, 
      ease: [0.22, 1, 0.36, 1], // Cinematic easing
      delay: 0.5 
    }
  })
};

const PopularDirections: React.FC<PopularDirectionsProps> = ({ popularDirections = [] }) => {
  const maxCount = Math.max(...popularDirections.map((dir) => dir.count));

  return (
    <section className="relative py-12 z-0">
      {/* Cinematic Atmosphere (Background Echo) */}
      <div className="absolute top-0 right-0 w-full h-full overflow-hidden pointer-events-none -z-10">
         <div className="absolute top-[-20%] right-[-10%] w-[500px] h-[500px] bg-purple-900/10 blur-[100px] rounded-full" />
         <div className="absolute bottom-[-10%] left-[10%] w-[400px] h-[400px] bg-blue-900/10 blur-[80px] rounded-full" />
      </div>

      <div className="container mx-auto px-4">
        {/* Header Section */}
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="mb-10 flex flex-col md:flex-row md:items-end md:justify-between gap-4 border-b border-white/5 pb-6"
        >
          <div>
            <h2 className="text-3xl font-bold text-white tracking-tight">
              Карта направлений
            </h2>
            <p className="text-gray-400 mt-2 text-sm max-w-md leading-relaxed font-light">
              Исследуйте ландшафт знаний. Самые востребованные навыки и технологии, формирующие индустрию прямо сейчас.
            </p>
          </div>
          <div className="text-right hidden md:block">
            <span className="text-xs text-gray-500 uppercase tracking-[0.2em]">Сигналы рынка</span>
          </div>
        </motion.div>

        {/* Grid System */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5"
        >
          {popularDirections.map((dir) => {
            const progress = maxCount > 0 ? (dir.count / maxCount) * 100 : 0;

            return (
              <motion.div
                key={dir.title}
                variants={cardVariants}
                className="h-full"
              >
                <Glass className="h-full p-5 group relative overflow-hidden transition-all duration-500 hover:bg-white/[0.07] border-white/5 hover:border-white/20">
                  
                  {/* Hover Glow Gradient */}
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  
                  {/* Content Layout */}
                  <div className="relative z-10 flex flex-col h-full justify-between gap-6">
                    
                    {/* Top Row: Icon & Category */}
                    <div className="flex justify-between items-start">
                      <div className="flex flex-col">
                        <span className="text-[10px] uppercase tracking-widest text-gray-500 mb-1 group-hover:text-blue-400 transition-colors">
                          {dir.category}
                        </span>
                        <h3 className="font-semibold text-white text-lg leading-tight group-hover:text-blue-100 transition-colors">
                          {dir.title}
                        </h3>
                      </div>
                      
                      <div className="w-10 h-10 flex items-center justify-center rounded-full bg-white/5 border border-white/10 group-hover:scale-110 group-hover:border-white/20 transition-all duration-300 shadow-[0_0_15px_rgba(0,0,0,0.3)]">
                        <span className="text-xl filter drop-shadow-lg">{dir.icon}</span>
                      </div>
                    </div>

                    {/* Bottom Row: Metrics & Line */}
                    <div className="space-y-3">
                      <div className="flex justify-between items-end text-xs">
                        <span className="text-gray-400 font-mono">
                          <span className="text-white font-bold text-sm">{dir.count}</span> курсов
                        </span>
                        <span className="text-gray-500 font-mono">
                          {(dir.students || dir.count * 124).toLocaleString()} чел.
                        </span>
                      </div>

                      {/* Energy Bar */}
                      <div className="h-[2px] w-full bg-white/5 rounded-full overflow-hidden relative">
                         {/* Background glow line */}
                         <div className="absolute inset-0 bg-white/5" />
                         
                         <motion.div
                          custom={progress}
                          variants={progressVariants}
                          className="h-full bg-gradient-to-r from-blue-400 via-indigo-500 to-purple-500 relative"
                         >
                            {/* "Head" of the beam for motion effect */}
                            <div className="absolute right-0 top-0 bottom-0 w-[10px] bg-white blur-[2px]" />
                         </motion.div>
                      </div>
                    </div>
                  </div>
                </Glass>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default PopularDirections;