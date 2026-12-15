// sections/TopInstructors.tsx
"use client";
import React, { useState, useRef } from "react";
import { 
  motion, 
  AnimatePresence, 
  Variants, 
  useMotionValue, 
  useTransform, 
  useSpring 
} from "framer-motion";
import { FaTrophy, FaMedal, FaCrown } from "react-icons/fa";
import Glass from "./ui/Glass";
import Stars from "./ui/Stars";

// --- Types ---
interface Instructor {
  name: string;
  role: string;
  avatar: string;
  rating: number;
  courses: number;
  students: number;
  weeklyRank?: number;
  monthlyRank?: number;
  yearlyRank?: number;
}

interface TopInstructorsProps {
  instructors: Instructor[];
}

// --- Animation Variants ---
const sectionVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.4,
    },
  },
};

const instructorVariants: Variants = {
  hidden: { 
    opacity: 0, 
    y: 15,
    filter: "brightness(0.5) blur(4px)" 
  },
  visible: { 
    opacity: 1, 
    y: 0, 
    filter: "brightness(1) blur(0px)",
    transition: {
      duration: 0.8,
      ease: [0.2, 0, 0.2, 1],
    }
  },
};

const filterTransition = {
  type: "spring",
  stiffness: 300,
  damping: 30
} as const;

// --- Sub-component for Parallax Item ---
const InstructorCard = ({ inst, idx, getRankIcon }: { inst: Instructor, idx: number, getRankIcon: any }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  
  // Motion values for mouse position
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  // Smooth springs for fluid motion
  const mouseX = useSpring(x, { stiffness: 150, damping: 20 });
  const mouseY = useSpring(y, { stiffness: 150, damping: 20 });

  // Parallax transforms: Avatar moves less, Ring moves more, Badge moves opposite
  const avatarX = useTransform(mouseX, [-100, 100], [-8, 8]);
  const avatarY = useTransform(mouseY, [-100, 100], [-8, 8]);
  
  const glowX = useTransform(mouseX, [-100, 100], [-15, 15]);
  const glowY = useTransform(mouseY, [-100, 100], [-15, 15]);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    x.set(e.clientX - centerX);
    y.set(e.clientY - centerY);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={cardRef}
      layout
      variants={instructorVariants}
      exit={{ opacity: 0, scale: 0.9, filter: "blur(10px)" }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="group"
    >
      <Glass className="p-0 border-white/5 bg-transparent overflow-hidden hover:bg-white/[0.02] transition-colors duration-700">
        <div className="p-6 flex flex-col items-center text-center">
          
          {/* Portrait Area with Parallax */}
          <div className="relative mb-6">
            {/* Ring Glow (Moves more for depth) */}
            <motion.div 
              style={{ x: glowX, y: glowY }}
              className="absolute inset-0 rounded-full bg-gradient-to-tr from-blue-500/20 to-fuchsia-500/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-1000" 
            />
            
            <motion.div 
              style={{ x: avatarX, y: avatarY }}
              className="relative w-28 h-28 rounded-full p-1 bg-gradient-to-b from-white/10 to-transparent shadow-2xl"
            >
              <div className="w-full h-full rounded-full overflow-hidden ring-1 ring-white/20">
                <motion.img
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 1.5 }}
                  src={inst.avatar}
                  alt={inst.name}
                  className="w-full h-full object-cover grayscale-[0.3] group-hover:grayscale-0 transition-all duration-700"
                />
              </div>
              
              {/* Rank Badge (Floating effect) */}
              <AnimatePresence>
                {(inst.weeklyRank || inst.monthlyRank || inst.yearlyRank) && (
                  <motion.div 
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    style={{ x: avatarX, y: avatarY }} // Pin to avatar but with additional offset via absolute positioning
                    transition={{ delay: 0.6 + idx * 0.1 }}
                    className="absolute -top-1 -right-1 w-8 h-8 rounded-full bg-black/80 backdrop-blur-md border border-white/10 flex items-center justify-center shadow-[0_0_20px_rgba(0,0,0,0.5)] z-20"
                  >
                    {getRankIcon(inst.weeklyRank || inst.monthlyRank || inst.yearlyRank)}
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </div>
          
          {/* Identity */}
          <div className="space-y-1">
            <h3 className="text-lg font-semibold text-white tracking-wide group-hover:text-blue-200 transition-colors">
              {inst.name}
            </h3>
            <p className="text-xs text-gray-500 uppercase tracking-widest font-medium">
              {inst.role}
            </p>
          </div>

          {/* Star Rating */}
          <div className="mt-4 opacity-80 group-hover:opacity-100 transition-opacity duration-500">
            <div className="flex flex-col items-center gap-1">
               <Stars rating={inst.rating} />
               <span className="text-[10px] text-gray-500 font-mono tracking-tighter">SCORE: {inst.rating}</span>
            </div>
          </div>
          
          {/* Metrics */}
          <div className="w-full mt-8 pt-6 border-t border-white/5 flex items-center justify-between">
            <div className="text-center">
              <p className="text-white text-sm font-semibold">{inst.courses}</p>
              <p className="text-[10px] text-gray-600 uppercase tracking-tighter">Курсов</p>
            </div>
            <div className="h-8 w-px bg-white/5" />
            <div className="text-center">
              <p className="text-white text-sm font-semibold">
                {inst.students > 999 ? `${(inst.students/1000).toFixed(1)}k` : inst.students}
              </p>
              <p className="text-[10px] text-gray-600 uppercase tracking-tighter">Учеников</p>
            </div>
          </div>
        </div>
      </Glass>
    </motion.div>
  );
};

const TopInstructors: React.FC<TopInstructorsProps> = ({ instructors = [] }) => {
  const [activeFilter, setActiveFilter] = useState<'all' | 'week' | 'month' | 'year'>('all');

  const filteredInstructors = activeFilter === 'all' 
    ? instructors 
    : instructors.filter(inst => 
        activeFilter === 'week' ? inst.weeklyRank :
        activeFilter === 'month' ? inst.monthlyRank :
        inst.yearlyRank
      ).slice(0, 4);

  const getRankIcon = (rank?: number) => {
    if (!rank) return null;
    const icons = {
      1: <FaCrown className="text-yellow-500/90 drop-shadow-[0_0_8px_rgba(234,179,8,0.5)]" />,
      2: <FaMedal className="text-slate-300/90 drop-shadow-[0_0_8px_rgba(203,213,225,0.5)]" />,
      3: <FaMedal className="text-amber-600/90 drop-shadow-[0_0_8px_rgba(180,83,9,0.5)]" />
    };
    return icons[rank as keyof typeof icons] || <FaTrophy className="text-blue-400/80" />;
  };

  return (
    <section className="relative py-20">
      <div className="flex flex-col md:flex-row items-center justify-between mb-16 px-4">
        <motion.div
          initial={{ opacity: 0, x: -10 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
        >
          <h2 className="text-3xl font-light tracking-tight text-white mb-2">
            Мастера <span className="font-bold text-blue-500">Наставничества</span>
          </h2>
          <p className="text-gray-500 text-sm tracking-wide">
            Те, кто превращает теорию в мастерство
          </p>
        </motion.div>
        
        <div className="mt-8 md:mt-0 flex p-1 bg-white/5 backdrop-blur-xl rounded-full border border-white/5 relative">
          {['all', 'week', 'month', 'year'].map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter as any)}
              className={`relative px-5 py-2 rounded-full text-xs tracking-widest uppercase transition-colors duration-500 z-10 ${
                activeFilter === filter ? 'text-black font-bold' : 'text-gray-400 hover:text-white'
              }`}
            >
              {activeFilter === filter && (
                <motion.div
                  layoutId="filter-pill"
                  className="absolute inset-0 bg-white rounded-full"
                  transition={filterTransition}
                />
              )}
              <span className="relative z-20">
                {filter === 'all' ? 'Все' : 
                 filter === 'week' ? 'Неделя' :
                 filter === 'month' ? 'Месяц' : 'Год'}
              </span>
            </button>
          ))}
        </div>
      </div>

      <motion.div 
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
      >
        <AnimatePresence mode="popLayout">
          {filteredInstructors.map((inst, idx) => (
            <InstructorCard 
              key={inst.name} 
              inst={inst} 
              idx={idx} 
              getRankIcon={getRankIcon} 
            />
          ))}
        </AnimatePresence>
      </motion.div>

      <motion.p 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        className="text-center mt-12 text-gray-600 text-xs tracking-[0.3em] uppercase"
      >
        Нажмите на профиль, чтобы узнать историю успеха
      </motion.p>
    </section>
  );
};

export default TopInstructors;