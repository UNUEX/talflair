'use client';

import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';

export default function EcosystemSection() {
  const { t } = useTranslation('common');

  return (
    <motion.section
      className="py-32 px-4 relative bg-gradient-to-br from-gray-950 to-gray-900"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
    >
      <div className="max-w-7xl mx-auto">
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-6xl md:text-7xl font-bold text-white mb-6">
            {t('sections.ecosystem.title')}
            <span className="block text-blue-400">TalFlair</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            {t('sections.ecosystem.description')}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            {
              category: t('common.ecosystem.education'),
              items: [
                {
                  title: "AI Рекомендации",
                  description: "Персональный подбор университетов и программ",
                  icon: "🤖",
                  color: "blue"
                },
                {
                  title: "Онлайн Курсы",
                  description: "1000+ курсов от ведущих преподавателей",
                  icon: "🎓",
                  color: "purple"
                }
              ]
            },
            {
              category: t('common.ecosystem.career'), 
              items: [
                {
                  title: "Вакансии",
                  description: "5000+ позиций от компаний-партнеров",
                  icon: "💼",
                  color: "green"
                },
                {
                  title: "Стажировки",
                  description: "Практический опыт в реальных проектах",
                  icon: "🚀",
                  color: "orange"
                }
              ]
            },
            {
              category: t('common.ecosystem.community'),
              items: [
                {
                  title: "Менторство",
                  description: "Поддержка опытных профессионалов",
                  icon: "👥",
                  color: "pink"
                },
                {
                  title: "Форум",
                  description: "Общение с единомышленниками",
                  icon: "💬",
                  color: "cyan"
                }
              ]
            }
          ].map((section, sectionIndex) => (
            <motion.div
              key={sectionIndex}
              className="bg-gray-800/30 rounded-2xl p-8 backdrop-blur-sm border border-gray-700/50"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: sectionIndex * 0.1 }}
              viewport={{ once: true }}
            >
              <h3 className="text-2xl font-bold text-white mb-8 pb-4 border-b border-gray-700">
                {section.category}
              </h3>
              
              <div className="space-y-6">
                {section.items.map((item, itemIndex) => (
                  <motion.div
                    key={itemIndex}
                    className="group cursor-pointer"
                    whileHover={{ x: 10 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="flex items-start gap-4">
                      <div className={`text-2xl p-3 rounded-xl bg-${item.color}-500/10 border border-${item.color}-500/20 group-hover:scale-110 transition-transform duration-300`}>
                        {item.icon}
                      </div>
                      <div className="flex-1">
                        <h4 className="text-lg font-semibold text-white mb-2 group-hover:text-blue-400 transition-colors">
                          {item.title}
                        </h4>
                        <p className="text-gray-400 text-sm leading-relaxed">
                          {item.description}
                        </p>
                      </div>
                      <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <div className="w-2 h-2 bg-blue-400 rounded-full" />
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  );
}