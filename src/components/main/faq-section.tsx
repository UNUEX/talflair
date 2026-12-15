'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { FaPlus } from 'react-icons/fa';

interface FAQSectionProps {
  openFaq: number | null;
  setOpenFaq: (index: number | null) => void;
}

interface FAQItem {
  question: string;
  answer: string;
}

export default function FAQSection({ openFaq, setOpenFaq }: FAQSectionProps) {
  const { t } = useTranslation('common');
  
  // Явно указываем тип и проверяем структуру
  const faqs = t('faqs', { returnObjects: true });
  
  // Функция для проверки, является ли объект FAQItem
  const isFAQItem = (item: any): item is FAQItem => {
    return (
      item && 
      typeof item === 'object' && 
      'question' in item && 
      'answer' in item &&
      typeof item.question === 'string' &&
      typeof item.answer === 'string'
    );
  };

  // Функция для безопасного получения FAQ
  const getFAQs = (): FAQItem[] => {
    if (!faqs) return [];
    
    if (Array.isArray(faqs)) {
      // Фильтруем только валидные FAQ объекты
      return faqs.filter(isFAQItem);
    }
    
    return [];
  };

  const validFAQs = getFAQs();

  return (
    <motion.section
      className="py-20 px-4 bg-gradient-to-br from-gray-950 via-gray-900 to-black relative overflow-hidden"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.7 }}
      viewport={{ once: true }}
    >
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-blue-500/5 rounded-full blur-xl"></div>
        <div className="absolute bottom-1/3 right-1/4 w-40 h-40 bg-purple-500/5 rounded-full blur-xl"></div>
        <div className="absolute top-1/2 left-1/2 w-24 h-24 bg-cyan-500/3 rounded-full blur-lg"></div>
      </div>

      <div className="max-w-2xl mx-auto relative z-10">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          viewport={{ once: true }}
        >
          <div className="inline-flex items-center gap-3 text-blue-400/80 text-sm font-mono tracking-widest mb-4 px-4 py-2 rounded-full bg-blue-500/5 border border-blue-500/10">
            <div className="w-1.5 h-1.5 bg-blue-400 rounded-full animate-pulse"></div>
            FAQ
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            {t('sections.faq.title')}
          </h2>
          <p className="text-gray-400 text-lg max-w-md mx-auto">
            {t('sections.faq.description')}
          </p>
        </motion.div>

        <div className="space-y-4">
          {validFAQs.map((faq: FAQItem, i: number) => (
            <motion.div
              key={i}
              className="group"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              viewport={{ once: true }}
            >
              <button
                className="w-full flex justify-between items-center p-6 text-left bg-gray-900/80 backdrop-blur-lg rounded-2xl border border-gray-800 hover:border-blue-500/30 hover:bg-gray-800/50 transition-all duration-500 group-hover:scale-[1.02]"
                onClick={() => setOpenFaq(openFaq === i ? null : i)}
              >
                <div className="flex items-start gap-4 flex-1">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-blue-500/10 border border-blue-500/20 flex items-center justify-center mt-0.5">
                    <span className="text-blue-400 text-xs font-bold">{i + 1}</span>
                  </div>
                  <span className="text-gray-100 font-medium text-left text-base leading-relaxed">
                    {faq.question}
                  </span>
                </div>
                <motion.div
                  className="flex-shrink-0 ml-4 p-2 bg-gray-800 rounded-lg group-hover:bg-blue-500/10 transition-colors duration-300"
                  animate={{ 
                    rotate: openFaq === i ? 45 : 0,
                    scale: openFaq === i ? 1.1 : 1
                  }}
                  transition={{ duration: 0.3, type: "spring" }}
                >
                  <FaPlus 
                    size={18} 
                    className={`transition-colors duration-300 ${
                      openFaq === i ? 'text-blue-400' : 'text-gray-400 group-hover:text-blue-400'
                    }`} 
                  />
                </motion.div>
              </button>
              
              <AnimatePresence>
                {openFaq === i && (
                  <motion.div
                    initial={{ opacity: 0, height: 0, marginTop: 0 }}
                    animate={{ 
                      opacity: 1, 
                      height: "auto",
                      marginTop: 8
                    }}
                    exit={{ 
                      opacity: 0, 
                      height: 0,
                      marginTop: 0
                    }}
                    transition={{ 
                      duration: 0.4,
                      ease: [0.4, 0, 0.2, 1]
                    }}
                    className="overflow-hidden"
                  >
                    <div className="p-6 bg-gray-900/60 backdrop-blur-md rounded-2xl border border-gray-800/50">
                      <div className="flex items-start gap-3">
                        <div className="flex-shrink-0 w-2 h-2 bg-cyan-400 rounded-full mt-2"></div>
                        <p className="text-gray-300 leading-relaxed text-base">
                          {faq.answer}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="text-center mt-12 pt-8 border-t border-gray-800/50"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
        >
          <p className="text-gray-400 text-sm mb-6 font-light">{t('sections.faq.notFound')}</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <motion.button 
              className="group relative px-8 py-4 bg-gradient-to-r from-blue-600 to-cyan-600 rounded-2xl font-medium transition-all duration-500 text-white text-base hover:shadow-2xl hover:shadow-blue-500/20 overflow-hidden"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-cyan-500 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <span className="relative z-10 flex items-center gap-3">
                {t('sections.faq.cta.support')}
                <motion.span
                  animate={{ x: [0, 4, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                >
                  →
                </motion.span>
              </span>
            </motion.button>
            
            <motion.button 
              className="px-6 py-4 bg-transparent border border-gray-700 text-gray-300 rounded-2xl font-medium transition-all duration-300 hover:border-gray-500 hover:bg-gray-800/30 text-base"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              {t('sections.faq.cta.docs')}
            </motion.button>
          </div>
          
          <motion.p 
            className="text-gray-500 text-xs mt-6 font-light"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            viewport={{ once: true }}
          >
            {t('sections.faq.responseTime')} <span className="text-cyan-400">15 минут</span>
          </motion.p>
        </motion.div>
      </div>
    </motion.section>
  );
}