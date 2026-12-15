import React, { useState, useCallback, useMemo } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";

// ============================================================================
// TYPES
// ============================================================================

interface FAQItem {
  question: string;
  answer: string;
  category: string;
  tags?: string[];
}

interface Category {
  key: string;
  label: string;
}

interface FAQProps {
  faqs?: FAQItem[];
}

// ============================================================================
// HOOKS
// ============================================================================

const useFilteredFAQs = (faqs: FAQItem[], activeCategory: string) => {
  return useMemo(() => {
    return activeCategory === "all" 
      ? faqs 
      : faqs.filter(faq => faq.category === activeCategory);
  }, [faqs, activeCategory]);
};

// ============================================================================
// ANIMATION VARIANTS
// ============================================================================

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.1
    }
  }
};

const itemVariants = {
  hidden: { 
    opacity: 0, 
    y: 20,
    scale: 0.95
  },
  visible: { 
    opacity: 1, 
    y: 0,
    scale: 1,
    transition: {
      type: "spring" as const,
      stiffness: 100,
      damping: 15
    }
  }
};

const answerVariants = {
  collapsed: { 
    opacity: 0, 
    height: 0,
    marginTop: 0,
    transition: {
      height: { duration: 0.4, ease: [0.4, 0, 0.2, 1] as const },
      opacity: { duration: 0.25, ease: "easeOut" as const }
    }
  },
  expanded: { 
    opacity: 1, 
    height: "auto",
    marginTop: 16,
    transition: {
      height: { duration: 0.5, ease: [0.4, 0, 0.2, 1] as const },
      opacity: { duration: 0.3, delay: 0.15, ease: "easeIn" as const }
    }
  }
};

// ============================================================================
// GLASS COMPONENT
// ============================================================================

const Glass: React.FC<{ 
  children: React.ReactNode; 
  className?: string;
  isActive?: boolean;
}> = ({ children, className = "", isActive = false }) => {
  return (
    <motion.div
      className={`relative rounded-2xl backdrop-blur-xl bg-white/[0.03] border border-white/[0.08] ${className}`}
      whileHover={{ 
        scale: 1.01,
        borderColor: "rgba(255, 255, 255, 0.12)",
        boxShadow: "0 8px 32px rgba(0, 0, 0, 0.2)",
        transition: { duration: 0.3, ease: "easeOut" }
      }}
      animate={{
        borderColor: isActive ? "rgba(255, 255, 255, 0.15)" : "rgba(255, 255, 255, 0.08)",
        boxShadow: isActive 
          ? "0 8px 40px rgba(255, 255, 255, 0.08), inset 0 1px 1px rgba(255, 255, 255, 0.1)" 
          : "0 4px 16px rgba(0, 0, 0, 0.1)"
      }}
      transition={{ duration: 0.4 }}
    >
      {isActive && (
        <motion.div
          className="absolute inset-0 rounded-2xl bg-gradient-to-br from-white/[0.06] to-transparent pointer-events-none"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
        />
      )}
      {children}
    </motion.div>
  );
};

// ============================================================================
// CATEGORY BUTTON
// ============================================================================

const CategoryButton: React.FC<{
  category: Category;
  isActive: boolean;
  onClick: () => void;
}> = ({ category, isActive, onClick }) => {
  return (
    <motion.button
      onClick={onClick}
      className={`relative px-5 py-2 rounded-xl text-sm font-medium transition-colors overflow-hidden ${
        isActive
          ? "text-gray-900"
          : "text-gray-400 hover:text-white"
      }`}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.97 }}
    >
      {isActive && (
        <motion.div
          layoutId="activeCategory"
          className="absolute inset-0 bg-white rounded-xl"
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
        />
      )}
      {!isActive && (
        <div className="absolute inset-0 bg-white/5 rounded-xl" />
      )}
      <span className="relative z-10">{category.label}</span>
    </motion.button>
  );
};

// ============================================================================
// FAQ ITEM
// ============================================================================

const FAQItemComponent: React.FC<{
  faq: FAQItem;
  index: number;
  isExpanded: boolean;
  onToggle: () => void;
}> = ({ faq, index, isExpanded, onToggle }) => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      variants={shouldReduceMotion ? {} : itemVariants}
      layout
    >
      <Glass isActive={isExpanded}>
        <button
          onClick={onToggle}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              onToggle();
            }
          }}
          className="flex items-start justify-between w-full text-left p-6 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/20 focus-visible:ring-offset-2 focus-visible:ring-offset-transparent rounded-2xl group"
          aria-expanded={isExpanded}
          aria-controls={`faq-answer-${index}`}
        >
          <h3 className="font-medium text-white text-base leading-relaxed pr-6 group-hover:text-gray-100 transition-colors">
            {faq.question}
          </h3>
          <motion.div
            animate={{ rotate: isExpanded ? 180 : 0 }}
            transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
            className="flex-shrink-0 mt-1"
          >
            <svg 
              width="16" 
              height="16" 
              viewBox="0 0 16 16" 
              fill="none"
              className="text-gray-400 group-hover:text-gray-300 transition-colors"
            >
              <path 
                d="M4 6L8 10L12 6" 
                stroke="currentColor" 
                strokeWidth="1.5" 
                strokeLinecap="round" 
                strokeLinejoin="round"
              />
            </svg>
          </motion.div>
        </button>
        
        <AnimatePresence initial={false}>
          {isExpanded && (
            <motion.div
              id={`faq-answer-${index}`}
              variants={shouldReduceMotion ? {} : answerVariants}
              initial="collapsed"
              animate="expanded"
              exit="collapsed"
              className="overflow-hidden px-6"
            >
              <div className="pb-6 border-t border-white/[0.06] pt-4">
                <p className="text-gray-300 text-[15px] leading-relaxed">
                  {faq.answer}
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </Glass>
    </motion.div>
  );
};

// ============================================================================
// MAIN COMPONENT
// ============================================================================

const FAQ: React.FC<FAQProps> = ({ faqs = [] }) => {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const shouldReduceMotion = useReducedMotion();

  const categories: Category[] = [
    { key: "all", label: "Все вопросы" },
    { key: "general", label: "Общие" },
    { key: "courses", label: "Курсы" },
    { key: "pricing", label: "Оплата" },
  ];

  const filteredFaqs = useFilteredFAQs(faqs, activeCategory);

  const handleToggle = useCallback((index: number) => {
    setExpandedIndex(prev => prev === index ? null : index);
  }, []);

  const handleCategoryChange = useCallback((categoryKey: string) => {
    setActiveCategory(categoryKey);
    setExpandedIndex(null); // Reset expanded on category change
  }, []);

  // Sample data for demo
  const demoFaqs: FAQItem[] = faqs.length > 0 ? faqs : [
    {
      question: "Как начать обучение на платформе?",
      answer: "Зарегистрируйтесь, выберите интересующий курс и начните первый урок. Все материалы доступны сразу после оплаты.",
      category: "general"
    },
    {
      question: "Какие форматы обучения доступны?",
      answer: "Мы предлагаем видео-уроки, интерактивные задания, live-сессии с менторами и практические проекты.",
      category: "courses"
    },
    {
      question: "Можно ли оплатить курс частями?",
      answer: "Да, доступна рассрочка на 3, 6 или 12 месяцев без переплат. Оформить можно при выборе курса.",
      category: "pricing"
    },
    {
      question: "Выдаётся ли сертификат после завершения?",
      answer: "После успешного завершения курса вы получаете сертификат, который можно добавить в портфолио или LinkedIn.",
      category: "courses"
    },
    {
      question: "Есть ли пробный период?",
      answer: "Первые 7 дней — бесплатно. Если курс не подойдёт, вернём полную стоимость без вопросов.",
      category: "pricing"
    }
  ];

  return (
    <section className="py-20 px-4">
      <motion.div 
        className="text-center mb-16"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 tracking-tight">
          Частые вопросы
        </h2>
        <p className="text-gray-400 text-lg">
          Ответы на всё, что вас интересует
        </p>
      </motion.div>

      <motion.div 
        className="flex flex-wrap gap-3 justify-center mb-12"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.6 }}
      >
        {categories.map((cat) => (
          <CategoryButton
            key={cat.key}
            category={cat}
            isActive={activeCategory === cat.key}
            onClick={() => handleCategoryChange(cat.key)}
          />
        ))}
      </motion.div>

      <motion.div 
        className="space-y-4 max-w-3xl mx-auto"
        variants={shouldReduceMotion ? {} : containerVariants}
        initial="hidden"
        animate="visible"
      >
        <AnimatePresence mode="popLayout">
          {filteredFaqs.map((faq, idx) => (
            <FAQItemComponent
              key={`${activeCategory}-${idx}`}
              faq={faq}
              index={idx}
              isExpanded={expandedIndex === idx}
              onToggle={() => handleToggle(idx)}
            />
          ))}
        </AnimatePresence>
      </motion.div>

      {filteredFaqs.length === 0 && (
        <motion.div
          className="text-center py-16"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <p className="text-gray-500 text-lg">
            Вопросы не найдены в этой категории
          </p>
        </motion.div>
      )}
    </section>
  );
};

export default FAQ;