'use client';

import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';

export default function VideoHeroSection() {
  const { t } = useTranslation('common');

  return (
    <motion.section
      className="py-20 px-4 relative z-40 overflow-hidden"
      style={{
        borderRadius: "60px 60px 0 0",
        boxShadow: "0 -10px 50px rgba(0, 0, 0, 0.3)",
        marginTop: "0px",
        position: "relative",
      }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
    >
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
        
        <div 
          className="absolute inset-0"
          style={{
            background: "linear-gradient(to bottom, rgba(177, 177, 177, 0.4) 0%, rgba(0, 0, 0, 0.6) 100%)"
          }}
        />
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div
          className="text-center max-w-4xl mx-auto mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <motion.h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
            {t('header.description')}
          </motion.h2>
          <motion.p 
            className="text-xl text-gray-200 mt-4"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true }}
          >
            {t('common.hero.tagline')}
          </motion.p>
        </motion.div>

        <motion.div 
          className="flex flex-col sm:flex-row justify-center items-center gap-6 max-w-2xl mx-auto"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.6 }}
          viewport={{ once: true }}
        >
          <motion.input
            type="email"
            placeholder={t('common.emailPlaceholder')}
            className="px-6 py-3 w-full rounded-lg bg-gray-800/80 backdrop-blur-sm text-gray-200 placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 border border-gray-600"
            initial={{ scaleX: 0.8, opacity: 0 }}
            whileInView={{ scaleX: 1, opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.8 }}
            viewport={{ once: true }}
          />
          <motion.button 
            className="bg-gradient-to-r from-green-500 to-teal-600 hover:from-green-600 hover:to-teal-700 text-white font-semibold px-6 py-3 rounded-lg transition-all shadow-lg hover:shadow-green-500/20"
            initial={{ scale: 0.9, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.5, delay: 1 }}
            viewport={{ once: true }}
          >
            {t('buttons.join')}
          </motion.button>
          <motion.button 
            className="border border-gray-400 text-gray-200 font-semibold px-6 py-3 rounded-lg hover:bg-gray-700/50 transition-all backdrop-blur-sm"
            initial={{ scale: 0.9, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.5, delay: 1.2 }}
            viewport={{ once: true }}
          >
            {t('buttons.learnMore')}
          </motion.button>
        </motion.div>
      </div>
    </motion.section>
  );
}