'use client';

import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';

export default function FutureSection() {
  const { t } = useTranslation('common');

  return (
    <section className="py-20 px-4 bg-gradient-to-r from-[#0a0a0f] via-[#141420] to-[#1f1f2e] text-white">
      <div className="max-w-4xl mx-auto text-center">
        <motion.h2
          className="text-3xl font-bold mb-6"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          {t('sections.future.title')}
        </motion.h2>
        <motion.p
          className="text-xl opacity-90 mb-8"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          viewport={{ once: true }}
        >
          {t('sections.future.description')}
        </motion.p>
        <motion.button
          className="bg-white text-blue-600 font-semibold py-3 px-8 rounded-lg transition duration-500 ease-out transform hover:scale-105"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
        >
          {t('sections.future.cta')}
        </motion.button>
      </div>
    </section>
  );
}