//components/directions-section.tsx
'use client';

import { useState, useRef } from 'react'; // Добавьте useRef здесь
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { FaRobot, FaCogs, FaGlobe, FaLightbulb } from 'react-icons/fa';

interface DirectionsSectionProps {
  isMounted: boolean; // Уберите contentState, если не используется
}

export default function DirectionsSection({ isMounted }: DirectionsSectionProps) {
  const [activeTab, setActiveTab] = useState('machine-learning');
  const { t } = useTranslation('common');

  // Создаем ref внутри компонента
  const sectionRef = useRef<HTMLDivElement>(null);
  
  // Используем useScroll с локальным ref
  const { scrollYProgress } = useScroll({
    target: isMounted ? sectionRef : undefined,
    offset: ["start start", "end start"]
  });

  const tabs = [
    { 
      id: 'machine-learning', 
      label: t('tabs.machineLearning.title'), 
      icon: <FaRobot className="text-blue-400" />,
      description: t('tabs.machineLearning.description')
    },
    { 
      id: 'neural-networks', 
      label: t('tabs.neuralNetworks.title'), 
      icon: <FaCogs className="text-purple-400" />,
      description: t('tabs.neuralNetworks.description')
    },
    { 
      id: 'computer-vision', 
      label: t('tabs.computerVision.title'), 
      icon: <FaGlobe className="text-green-400" />,
      description: t('tabs.computerVision.description')
    },
    { 
      id: 'nlp', 
      label: t('tabs.nlp.title'), 
      icon: <FaLightbulb className="text-yellow-400" />,
      description: t('tabs.nlp.description')
    }
  ];

  return (
    <motion.section 
      ref={sectionRef}
      className="min-h-screen py-20 px-4 relative bg-gradient-to-br from-gray-900 via-blue-900/20 to-purple-900/20 overflow-hidden"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
    >
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl animate-pulse-slow"></div>
        <div className="absolute bottom-1/3 right-1/4 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '2s' }}></div>
        <div className="absolute top-1/2 left-1/2 w-48 h-48 bg-cyan-500/5 rounded-full blur-2xl animate-pulse-slow" style={{ animationDelay: '4s' }}></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
        >
          <motion.h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
            {t('sections.directions.title')}
          </motion.h2>
          <motion.p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            {t('sections.directions.description')}
          </motion.p>
        </motion.div>

        <div className="flex flex-col lg:flex-row gap-8 items-start">
          <motion.div
            className="lg:w-1/3 space-y-4"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
          >
            {tabs.map((tab, index) => (
              <motion.button
                key={tab.id}
                className={`w-full p-6 rounded-2xl text-left transition-all duration-500 group ${
                  activeTab === tab.id
                    ? 'bg-gradient-to-r from-blue-600/20 to-purple-600/20 border-2 border-blue-500/50 shadow-lg shadow-blue-500/20'
                    : 'bg-gray-800/50 backdrop-blur-sm border-2 border-gray-700 hover:border-blue-400/30 hover:bg-gray-700/50'
                }`}
                onClick={() => setActiveTab(tab.id)}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
                viewport={{ once: true }}
              >
                <div className="flex items-center gap-4">
                  <div className={`p-3 rounded-xl transition-colors ${
                    activeTab === tab.id 
                      ? 'bg-blue-500/20' 
                      : 'bg-gray-700 group-hover:bg-blue-500/10'
                  }`}>
                    {tab.icon}
                  </div>
                  <div className="flex-1">
                    <h3 className={`text-lg font-semibold transition-colors ${
                      activeTab === tab.id ? 'text-white' : 'text-gray-300 group-hover:text-white'
                    }`}>
                      {tab.label}
                    </h3>
                    <p className={`text-sm transition-colors ${
                      activeTab === tab.id ? 'text-blue-200' : 'text-gray-500 group-hover:text-gray-300'
                    }`}>
                      {tab.description}
                    </p>
                  </div>
                  <motion.div
                    className={`w-2 h-2 rounded-full ${
                      activeTab === tab.id ? 'bg-blue-400' : 'bg-gray-600'
                    }`}
                    animate={{ 
                      scale: activeTab === tab.id ? [1, 1.5, 1] : 1,
                      opacity: activeTab === tab.id ? [1, 0.7, 1] : 1
                    }}
                    transition={{ duration: 2, repeat: activeTab === tab.id ? Infinity : 0 }}
                  />
                </div>
              </motion.button>
            ))}
          </motion.div>

          <motion.div
            className="lg:w-2/3"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            viewport={{ once: true }}
          >
            <div className="bg-gray-800/50 backdrop-blur-sm rounded-3xl p-8 border border-gray-700 shadow-2xl min-h-[500px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab}
                  initial={{ opacity: 0, y: 20, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -20, scale: 0.95 }}
                  transition={{ duration: 0.5 }}
                  className="h-full"
                >
                  {activeTab === 'machine-learning' && (
                    <div className="space-y-6">
                      <div className="flex items-center gap-4 mb-6">
                        <div className="p-3 bg-blue-500/20 rounded-xl">
                          <FaRobot size={32} className="text-blue-400" />
                        </div>
                        <div>
                          <h3 className="text-3xl font-bold text-white">{t('tabs.machineLearning.title')}</h3>
                          <p className="text-blue-300">{t('tabs.machineLearning.description')}</p>
                        </div>
                      </div>
                      
                      <div className="grid md:grid-cols-2 gap-6">
                        <div className="space-y-4">
                          <h4 className="text-xl font-semibold text-gray-200">{t('common.aiTabs.machineLearning.concepts')}</h4>
                          <ul className="space-y-3 text-gray-300">
                            <li className="flex items-center gap-3">
                              <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
                              Обучение с учителем (Supervised Learning)
                            </li>
                            <li className="flex items-center gap-3">
                              <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
                              Обучение без учителя (Unsupervised)
                            </li>
                            <li className="flex items-center gap-3">
                              <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
                              Обучение с подкреплением (Reinforcement)
                            </li>
                          </ul>
                        </div>
                        
                        <div className="space-y-4">
                          <h4 className="text-xl font-semibold text-gray-200">{t('common.aiTabs.machineLearning.applications')}</h4>
                          <ul className="space-y-3 text-gray-300">
                            <li className="flex items-center gap-3">
                              <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                              Персональные рекомендации вузов
                            </li>
                            <li className="flex items-center gap-3">
                              <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                              Анализ успеваемости студентов
                            </li>
                            <li className="flex items-center gap-3">
                              <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                              Прогнозирование карьерного роста
                            </li>
                          </ul>
                        </div>
                      </div>
                      
                      <div className="bg-gradient-to-r from-blue-500/10 to-purple-500/10 rounded-2xl p-6 border border-blue-500/20">
                        <h4 className="text-lg font-semibold text-white mb-3">Статистика эффективности</h4>
                        <div className="flex gap-6 text-center">
                          <div>
                            <div className="text-2xl font-bold text-blue-400">94%</div>
                            <div className="text-sm text-gray-400">Точность рекомендаций</div>
                          </div>
                          <div>
                            <div className="text-2xl font-bold text-green-400">87%</div>
                            <div className="text-sm text-gray-400">Успех поступления</div>
                          </div>
                          <div>
                            <div className="text-2xl font-bold text-purple-400">3.2x</div>
                            <div className="text-sm text-gray-400">Эффективность поиска</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {activeTab === 'neural-networks' && (
                    <div className="space-y-6">
                      <div className="flex items-center gap-4 mb-6">
                        <div className="p-3 bg-purple-500/20 rounded-xl">
                          <FaCogs size={32} className="text-purple-400" />
                        </div>
                        <div>
                          <h3 className="text-3xl font-bold text-white">{t('tabs.neuralNetworks.title')}</h3>
                          <p className="text-purple-300">{t('tabs.neuralNetworks.description')}</p>
                        </div>
                      </div>
                      
                      <div className="bg-gradient-to-r from-purple-500/10 to-pink-500/10 rounded-2xl p-6 border border-purple-500/20 mb-6">
                        <p className="text-gray-200 leading-relaxed">
                          Глубокие нейронные сети имитируют работу человеческого мозга, 
                          позволяя решать задачи невероятной сложности — от распознавания речи 
                          до генерации образовательного контента.
                        </p>
                      </div>
                      
                      <div className="grid md:grid-cols-2 gap-6">
                        <div>
                          <h4 className="text-xl font-semibold text-gray-200 mb-4">Архитектуры</h4>
                          <div className="space-y-3">
                            {['CNN - Сверточные сети', 'RNN - Рекуррентные сети', 'Transformer', 'GAN - Генеративные сети'].map((arch, idx) => (
                              <motion.div
                                key={arch}
                                className="flex items-center gap-3 p-3 bg-gray-700/50 rounded-lg hover:bg-gray-700 transition-colors"
                                whileHover={{ x: 5 }}
                              >
                                <div className="w-2 h-2 bg-purple-400 rounded-full"></div>
                                <span className="text-gray-300">{arch}</span>
                              </motion.div>
                            ))}
                          </div>
                        </div>
                        
                        <div>
                          <h4 className="text-xl font-semibold text-gray-200 mb-4">В образовании</h4>
                          <div className="space-y-3">
                            {['Адаптивное обучение', 'Генерация тестов', 'Проверка работ', 'Виртуальные ассистенты'].map((app, idx) => (
                              <motion.div
                                key={app}
                                className="flex items-center gap-3 p-3 bg-gray-700/50 rounded-lg hover:bg-gray-700 transition-colors"
                                whileHover={{ x: 5 }}
                              >
                                <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                                <span className="text-gray-300">{app}</span>
                              </motion.div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {activeTab === 'computer-vision' && (
                    <div className="space-y-6">
                      <div className="flex items-center gap-4 mb-6">
                        <div className="p-3 bg-green-500/20 rounded-xl">
                          <FaGlobe size={32} className="text-green-400" />
                        </div>
                        <div>
                          <h3 className="text-3xl font-bold text-white">{t('tabs.computerVision.title')}</h3>
                          <p className="text-green-300">{t('tabs.computerVision.description')}</p>
                        </div>
                      </div>
                      
                      <div className="grid lg:grid-cols-2 gap-8">
                        <div className="space-y-4">
                          <h4 className="text-xl font-semibold text-gray-200">Возможности</h4>
                          <div className="space-y-3">
                            {[
                              'Распознавание объектов и лиц',
                              'Анализ образовательного контента',
                              'Автоматическая проверка заданий',
                              'AR/VR в образовании'
                            ].map((feature, idx) => (
                              <motion.div
                                key={feature}
                                className="flex items-center gap-3"
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: idx * 0.1 }}
                              >
                                <div className="w-2 h-2 bg-green-400 rounded-full flex-shrink-0"></div>
                                <span className="text-gray-300">{feature}</span>
                              </motion.div>
                            ))}
                          </div>
                        </div>
                        
                        <div className="bg-gradient-to-br from-green-500/10 to-blue-500/10 rounded-2xl p-6 border border-green-500/20">
                          <h4 className="text-lg font-semibold text-white mb-3">Пример использования</h4>
                          <p className="text-gray-300 text-sm leading-relaxed">
                            Система автоматически анализирует handwritten работы студентов, 
                            распознает почерк и проверяет решения математических задач с 
                            точностью 96%.
                          </p>
                        </div>
                      </div>
                    </div>
                  )}

                  {activeTab === 'nlp' && (
                    <div className="space-y-6">
                      <div className="flex items-center gap-4 mb-6">
                        <div className="p-3 bg-yellow-500/20 rounded-xl">
                          <FaLightbulb size={32} className="text-yellow-400" />
                        </div>
                        <div>
                          <h3 className="text-3xl font-bold text-white">{t('tabs.nlp.title')}</h3>
                          <p className="text-yellow-300">{t('tabs.nlp.description')}</p>
                        </div>
                      </div>
                      
                      <div className="grid md:grid-cols-2 gap-8">
                        <div className="space-y-6">
                          <div>
                            <h4 className="text-xl font-semibold text-gray-200 mb-4">Технологии</h4>
                            <div className="space-y-3">
                              {['Токенизация текста', 'Извлечение сущностей', 'Анализ тональности', 'Машинный перевод'].map((tech, idx) => (
                                <motion.div
                                  key={tech}
                                  className="flex items-center gap-3 p-3 bg-gray-700/50 rounded-lg"
                                  whileHover={{ scale: 1.02 }}
                                >
                                  <div className="w-2 h-2 bg-yellow-400 rounded-full"></div>
                                  <span className="text-gray-300">{tech}</span>
                                </motion.div>
                              ))}
                            </div>
                          </div>
                        </div>
                        
                        <div className="space-y-6">
                          <div>
                            <h4 className="text-xl font-semibold text-gray-200 mb-4">В Talflair</h4>
                            <div className="space-y-3">
                              {['Чат-бот поддержки', 'Анализ эссе', 'Автоматическое реферирование', 'Языковой перевод'].map((feature, idx) => (
                                <motion.div
                                  key={feature}
                                  className="flex items-center gap-3 p-3 bg-gray-700/50 rounded-lg"
                                  whileHover={{ scale: 1.02 }}
                                >
                                  <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
                                  <span className="text-gray-300">{feature}</span>
                                </motion.div>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
}