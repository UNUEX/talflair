'use client';

import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';

export default function PathSection() {
  const { t } = useTranslation('common');

  return (
    <motion.section
      className="py-32 px-4 relative bg-gray-900"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
    >
      <div className="max-w-6xl mx-auto">
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <div className="inline-block mb-4">
            <span className="text-blue-400 font-mono text-sm tracking-widest">{t('sections.path.subtitle')}</span>
          </div>
          <h2 className="text-6xl md:text-7xl font-bold text-white mb-6">
            {t('sections.path.title')}
          </h2>
          <div className="h-1 w-20 bg-gradient-to-r from-blue-400 to-purple-500 mx-auto mb-6" />
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            {t('sections.path.description')}
          </p>
        </motion.div>

        <div className="relative">
          <div className="absolute left-0 right-0 top-1/2 h-0.5 bg-gray-700 transform -translate-y-1/2" />
          <motion.div 
            className="absolute left-0 top-1/2 h-0.5 bg-gradient-to-r from-blue-400 to-purple-500 transform -translate-y-1/2"
            initial={{ width: 0 }}
            whileInView={{ width: "100%" }}
            transition={{ duration: 2, ease: "easeOut" }}
            viewport={{ once: true }}
          />

          <div className="relative grid grid-cols-4 gap-8">
            {[
              {
                step: "01",
                title: "Обнаружение",
                description: "AI анализирует ваши интересы и подбирает идеальные университеты",
                icon: "🎯"
              },
              {
                step: "02",
                title: "Развитие",
                description: "Персонализированное обучение с адаптивной программой",
                icon: "📚"
              },
              {
                step: "03",
                title: "Наставничество",
                description: "Поддержка экспертов индустрии на каждом этапе",
                icon: "👥"
              },
              {
                step: "04",
                title: "Карьера",
                description: "Трудоустройство в ведущие компании по вашему профилю",
                icon: "💼"
              }
            ].map((item, index) => (
              <motion.div
                key={index}
                className="text-center relative group"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
              >
                <div className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 w-6 h-6 bg-gray-900 rounded-full border-4 border-gray-700 group-hover:border-blue-400 transition-colors duration-300 z-10" />
                
                <div className="pt-16 pb-8">
                  <div className="text-4xl mb-4 transform group-hover:scale-110 transition-transform duration-300">
                    {item.icon}
                  </div>
                  <div className="text-blue-400 font-mono text-sm mb-2">{item.step}</div>
                  <h3 className="text-xl font-bold text-white mb-3">{item.title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </motion.section>
  );
}