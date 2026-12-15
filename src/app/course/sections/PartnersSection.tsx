//sections/PartnersSection.tsx
"use client";
import React, { useState } from "react";
import { motion } from "framer-motion";

const PartnersSection = () => {
  const [isAnimationPaused, setIsAnimationPaused] = useState(false);

  return (
    <section className="relative">
      <div className="p-6 overflow-hidden relative">
        <div className="relative pb-6">
          {/* Кнопка паузы */}
          <div className="absolute top-0 right-2 z-20">
            <motion.button
              onClick={(e) => {
                e.stopPropagation();
                setIsAnimationPaused(!isAnimationPaused);
              }}
              className="w-8 h-8 rounded-full bg-gray-700/30 border border-gray-500/30 flex items-center justify-center hover:bg-gray-600/50 transition-colors"
              title={isAnimationPaused ? 'Возобновить анимацию' : 'Приостановить анимацию'}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              {isAnimationPaused ? (
                <div className="flex items-center justify-center">
                  <div className="w-0 h-0 border-t-[6px] border-t-transparent border-l-[8px] border-l-gray-300 border-b-[6px] border-b-transparent ml-0.5" />
                </div>
              ) : (
                <div className="flex items-center justify-center space-x-0.5">
                  <div className="w-1.5 h-3 bg-gray-300 rounded-sm" />
                  <div className="w-1.5 h-3 bg-gray-300 rounded-sm" />
                </div>
              )}
            </motion.button>
          </div>

          {/* Бегущая строка */}
          <motion.div
            className="flex items-center space-x-20 py-3"
            variants={{
              running: {
                x: [0, -1560],
                transition: {
                  x: { repeat: Infinity, repeatType: 'loop', duration: 35, ease: 'linear' },
                },
              },
              paused: { x: '0%', transition: { duration: 0.3 } },
            }}
            animate={isAnimationPaused ? 'paused' : 'running'}
          >
            {[...Array(2)].map((_, setIndex) =>
              [
                { name: 'IILIPS', color: 'text-gray-200' },
                { name: '525', color: 'text-gray-200' },
                { name: 'Spotify', color: 'text-gray-300' },
                { name: 'Vodafone', color: 'text-gray-200' },
                { name: 'American Airlines', color: 'text-gray-300' },
                { name: 'SAMSUNG', color: 'text-gray-200' },
                { name: 'Microsoft', color: 'text-gray-300' },
                { name: 'Google', color: 'text-gray-200' },
              ].map((partner, index) => (
                <motion.span
                  key={`partner-${setIndex}-${index}`}
                  className={`font-semibold tracking-wide ${partner.color} text-2xl md:text-3xl whitespace-nowrap transition-transform duration-300 hover:scale-110`}
                  whileHover={{ y: -2 }}
                >
                  {partner.name}
                </motion.span>
              ))
            )}
          </motion.div>

          {/* Линия под бегущей строкой */}
          <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-gray-600/50 to-transparent" />
        </div>
      </div>

      {/* Краевые затемнения */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-[#05060a]/50 to-transparent z-10" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-[#05060a]/50 to-transparent z-10" />
    </section>
  );
};

export default PartnersSection;