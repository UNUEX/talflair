'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { useTranslation } from 'react-i18next';
import { MdChevronLeft, MdChevronRight } from 'react-icons/md';

const universities = [
  { name: 'Nazarbayev University', image: "/img/nu.jpg" },
  { name: 'KSTU', image: "/img/kstu.png" },
  { name: 'KIMEP University', image: "/img/kimep.png" },
];

interface UniversitiesSectionProps {
  isMounted: boolean;
}

export default function UniversitiesSection({ isMounted }: UniversitiesSectionProps) {
  const [universityIndex, setUniversityIndex] = useState(0);
  const { t } = useTranslation('common');

  const nextUniversitySlide = () => {
    setUniversityIndex((prev) => (prev === universities.length - 1 ? 0 : prev + 1));
  };

  const prevUniversitySlide = () => {
    setUniversityIndex((prev) => (prev === 0 ? universities.length - 1 : prev - 1));
  };

  useEffect(() => {
    if (!isMounted) return;

    const interval = setInterval(() => {
      setUniversityIndex(prev => (prev === universities.length - 1 ? 0 : prev + 1));
    }, 5000);
    
    return () => clearInterval(interval);
  }, [isMounted]);

  return (
    <section className="min-h-screen py-20 px-4 relative bg-gradient-to-br from-slate-900 via-gray-900 to-zinc-900 overflow-hidden">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute inset-0 bg-black/40"></div>
        <div className="absolute top-20 left-20 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl"></div>
      </div>

      <motion.div 
        className="text-center mb-16 relative z-10"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true, margin: "-50px" }}
      >
        <motion.h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
          {t('sections.partners.title')}
        </motion.h2>
        <motion.p className="text-xl text-gray-300 mt-4 max-w-2xl mx-auto">
          {t('sections.partners.description')}
        </motion.p>
      </motion.div>
      
      <div className="relative w-full h-[70vh] overflow-hidden rounded-3xl mx-auto max-w-6xl">
        <AnimatePresence mode="wait">
          <motion.div
            key={universityIndex}
            className="absolute w-full h-full flex items-end justify-start p-8 md:p-12"
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            transition={{ 
              duration: 0.5,
              ease: "easeOut"
            }}
          >
            <img
              src={universities[universityIndex].image}
              alt={universities[universityIndex].name}
              className="w-full h-full object-cover absolute top-0 left-0"
            />
            
            <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent" />

            <motion.div 
              className="relative text-white max-w-md p-6 md:p-8 mb-8 md:mb-12 ml-4 md:ml-8 bg-gray-900/90 backdrop-blur-sm rounded-2xl border border-white/20"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.2 }}
            >
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                {universities[universityIndex].name}
              </h2>
              <p className="text-gray-300 mb-6 text-base md:text-lg">
                {t('common.universityInfo')}
              </p>
              <Link
                href="/university"
                className="inline-flex items-center gap-2 bg-gradient-to-r from-gray-900 via-purple-900 to-pink-900 hover:from-gray-950 hover:via-purple-950 hover:to-pink-950 px-6 py-3 rounded-xl transition-all duration-300 text-white font-semibold shadow-2xl hover:shadow-pink-900/25 border border-purple-800/30"
              >
                {t('common.universityCTA')}
                <span>→</span>
              </Link>
            </motion.div>
          </motion.div>
        </AnimatePresence>
        
        <button 
          onClick={prevUniversitySlide} 
          className="absolute top-1/2 left-4 md:left-8 transform -translate-y-1/2 bg-white/20 backdrop-blur-sm p-4 md:p-6 rounded-full border border-white/30 hover:bg-white/30 transition-colors text-white"
        >
          <MdChevronLeft size={40} />
        </button>
        
        <button 
          onClick={nextUniversitySlide} 
          className="absolute top-1/2 right-4 md:right-8 transform -translate-y-1/2 bg-white/20 backdrop-blur-sm p-4 md:p-6 rounded-full border border-white/30 hover:bg-white/30 transition-colors text-white"
        >
          <MdChevronRight size={40} />
        </button>

        <motion.div 
          className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex space-x-3 bg-gray-900/80 backdrop-blur-sm rounded-2xl p-3 border border-purple-800/30 shadow-2xl shadow-purple-900/20"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 1.2 }}
        >
          {universities.map((university, i) => (
            <motion.button
              key={i}
              className={`relative overflow-hidden rounded-lg transition-all duration-300 ${
                i === universityIndex 
                  ? 'ring-2 ring-pink-400 ring-offset-2 ring-offset-gray-900 scale-110 shadow-lg shadow-pink-500/30' 
                  : 'opacity-60 hover:opacity-100 hover:ring-1 hover:ring-purple-500/30'
              }`}
              onClick={() => setUniversityIndex(i)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <img
                src={university.image}
                alt={university.name}
                className="w-16 h-12 md:w-20 md:h-14 object-cover"
              />
              {i === universityIndex && (
                <motion.div
                  className="absolute inset-0 bg-gradient-to-br from-purple-500/30 to-pink-500/20"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.3 }}
                />
              )}
            </motion.button>
          ))}
        </motion.div>

        <motion.div 
          className="absolute bottom-0 left-0 w-full h-1 bg-gray-800/50"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4 }}
        >
          <motion.div
            className="h-full bg-gradient-to-r from-purple-500 via-pink-500 to-gray-400"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ 
              duration: 5, 
              ease: "linear",
              repeat: Infinity 
            }}
            key={universityIndex}
          />
        </motion.div>

        <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex space-x-3 bg-black/30 backdrop-blur-sm rounded-2xl p-3">
          {universities.map((_, i) => (
            <button
              key={i}
              className={`w-3 h-3 rounded-full transition-colors ${
                i === universityIndex ? 'bg-white' : 'bg-white/50'
              }`}
              onClick={() => setUniversityIndex(i)}
            />
          ))}
        </div>
      </div>

      <motion.div
        className="mt-16 text-center relative z-10"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 1.2 }}
        viewport={{ once: true, amount: 0.3 }}
      >
        <motion.p 
          className="text-gray-300 text-lg max-w-3xl mx-auto leading-relaxed"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 1.4 }}
          viewport={{ once: true, amount: 0.3 }}
        >
          {t('sections.partners.additionalInfo')}
        </motion.p>
        
        <motion.div
          className="mt-8 flex flex-wrap justify-center gap-4"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.6 }}
          viewport={{ once: true, amount: 0.3 }}
        >
          {["Международные программы", "Исследовательские гранты", "Карьерные возможности", "Стажировки"].map((item, index) => (
            <motion.span
              key={index}
              className="px-4 py-2 bg-gray-900/80 backdrop-blur-sm rounded-full text-purple-200 text-sm border border-purple-500/30 hover:border-pink-500/40 hover:text-pink-200 transition-all duration-300"
              whileHover={{ 
                scale: 1.05, 
                backgroundColor: "rgba(34, 211, 238, 0.1)",
                transition: { duration: 0.2 }
              }}
            >
              {item}
            </motion.span>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}