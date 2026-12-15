'use client';

import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';

export default function ModulesSection() {
  const { t } = useTranslation('common');

  const modules = [
    {
      module: "Base",
      title: "Образовательный хаб",
      description: "AI-рекомендации университетов, онлайн-курсы, прогресс-трекер",
      status: "Включено",
      color: "blue"
    },
    {
      module: "Career", 
      title: "Карьерный центр",
      description: "Вакансии, стажировки, подготовка к собеседованиям",
      status: "Популярное",
      color: "green"
    },
    {
      module: "Network",
      title: "Профессиональная сеть",
      description: "Менторство, сообщества, нетворкинг события",
      status: "Доступно",
      color: "purple"
    },
    {
      module: "Pro",
      title: "Премиум возможности",
      description: "Персональный коучинг, доступ к эксклюзивным вакансиям",
      status: "Premium",
      color: "orange"
    }
  ];

  return (
    <motion.section
      className="py-32 px-4 relative bg-gray-900"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <div className="sticky top-20">
              <div className="text-blue-400 font-mono text-sm mb-4">МОДУЛЬНАЯ СИСТЕМА</div>
              <h2 className="text-6xl md:text-7xl font-bold text-white mb-6 leading-tight">
                {t('sections.modules.title')}
              </h2>
              <p className="text-xl text-gray-400 mb-8 leading-relaxed">
                {t('sections.modules.description')}
              </p>
              <div className="flex items-center gap-4 text-sm text-gray-500">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-400 rounded-full" />
                  {t('sections.modules.features.online')}
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-blue-400 rounded-full" />
                  {t('sections.modules.features.ai')}
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-purple-400 rounded-full" />
                  {t('sections.modules.features.mobile')}
                </div>
              </div>
            </div>
          </motion.div>

          <div className="space-y-6">
            {modules.map((item, index) => (
              <motion.div
                key={index}
                className="bg-gray-800/50 rounded-2xl p-8 border-l-4 border-blue-400 hover:border-l-8 transition-all duration-300 group cursor-pointer"
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ 
                  scale: 1.02,
                  backgroundColor: "rgba(255,255,255,0.05)"
                }}
              >
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <div className="text-blue-400 font-mono text-sm mb-2">{item.module}</div>
                    <h3 className="text-2xl font-bold text-white group-hover:text-blue-400 transition-colors">
                      {item.title}
                    </h3>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    item.status === "Premium" 
                      ? "bg-orange-500/20 text-orange-400 border border-orange-500/30"
                      : item.status === "Популярное"
                      ? "bg-green-500/20 text-green-400 border border-green-500/30"
                      : "bg-blue-500/20 text-blue-400 border border-blue-500/30"
                  }`}>
                    {item.status}
                  </span>
                </div>
                <p className="text-gray-400 leading-relaxed mb-4">
                  {item.description}
                </p>
                <div className="flex items-center justify-between">
                  <div className="text-sm text-gray-500">
                    {index === 0 ? "Бесплатно" : "От $9/мес"}
                  </div>
                  <motion.div
                    className="w-8 h-8 rounded-full border border-gray-600 flex items-center justify-center group-hover:border-blue-400 group-hover:bg-blue-400/10 transition-all"
                    whileHover={{ rotate: 45 }}
                  >
                    <span className="text-gray-400 group-hover:text-blue-400">{t('buttons.addModule')}</span>
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </motion.section>
  );
}