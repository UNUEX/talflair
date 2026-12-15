"use client";
import { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { 
  FiUser, FiMail, FiFileText, FiSend, FiArrowLeft,
  FiBriefcase, FiDollarSign, FiMapPin, FiTag, 
  FiAward, FiClock, FiLayers, FiGlobe
} from 'react-icons/fi';
import { RiSuitcaseLine, RiTeamLine } from 'react-icons/ri';

type Vacancy = {
  _id: string;
  title: string;
  company: string;
  salary: string;
  location: string;
  description: string;
  type: string;
  industry: string;
  level: string;
  profession: string;
  tags: string[];
  posted?: string;
};

export default function ApplyPage() {
  const router = useRouter();
  const { id } = useParams();
  const [vacancy, setVacancy] = useState<Vacancy | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showApplicationForm, setShowApplicationForm] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    resume: '',
    coverLetter: '',
  });

  // Параллакс эффекты
  const { scrollYProgress } = useScroll();
  const y1 = useTransform(scrollYProgress, [0, 1], ['0%', '50%']);
  const y2 = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);

  // Fetch vacancy details
  useEffect(() => {
    if (id) {
      const fetchVacancy = async () => {
        try {
          const response = await fetch(`http://localhost:5000/api/vacancies/${id}`);
          if (response.ok) {
            const data = await response.json();
            setVacancy(data);
          } else {
            throw new Error('Vacancy not found');
          }
        } catch (error) {
          console.error('Error fetching vacancy:', error);
        } finally {
          setIsLoading(false);
        }
      };
      fetchVacancy();
    }
  }, [id]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const response = await fetch('http://localhost:5000/api/applications', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          vacancyId: id,
          ...formData,
        }),
      });

      if (response.ok) {
        router.push('/');
      } else {
        throw new Error('Failed to submit application');
      }
    } catch (error) {
      console.error('Error submitting application:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 to-gray-800">
        <motion.div
          animate={{ 
            rotate: 360,
            scale: [1, 1.2, 1.2, 1, 1]
          }}
          transition={{
            duration: 2,
            ease: "easeInOut",
            times: [0, 0.2, 0.5, 0.8, 1],
            repeat: Infinity,
            repeatDelay: 1
          }}
          className="h-24 w-24 rounded-full border-8 border-opacity-20 border-t-emerald-400 border-l-emerald-400 border-r-emerald-600 border-b-emerald-600"
        />
      </div>
    );
  }

  if (!vacancy) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 to-gray-800 p-6">
        <div className="text-center max-w-2xl">
          <motion.h2 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl font-bold text-white mb-6 bg-clip-text text-transparent bg-gradient-to-r from-emerald-400 to-cyan-400"
          >
            Вакансия не найдена
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-gray-300 mb-8"
          >
            Возможно, вакансия была удалена или перемещена
          </motion.p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => router.push('/')}
            className="px-8 py-4 bg-gradient-to-r from-emerald-500 to-cyan-500 text-white font-bold rounded-xl shadow-lg shadow-emerald-500/20 hover:shadow-emerald-500/40 transition-all"
          >
            Вернуться к вакансиям
          </motion.button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-gray-800 overflow-hidden">
      {/* Фоновые элементы с параллаксом */}
      <motion.div 
        style={{ y: y1 }}
        className="fixed inset-0 pointer-events-none"
      >
        <div className="absolute top-1/4 left-1/4 w-64 h-64 rounded-full bg-emerald-500/10 blur-3xl"></div>
        <div className="absolute bottom-1/3 right-1/4 w-96 h-96 rounded-full bg-cyan-500/10 blur-3xl"></div>
      </motion.div>

      <div className="relative z-10">
        {/* Хедер */}
        <motion.header
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="sticky top-0 z-50 backdrop-blur-md bg-gray-900/80 border-b border-gray-800"
        >
          <div className="container mx-auto px-6 py-4 flex justify-between items-center">
            <button 
              onClick={() => showApplicationForm ? setShowApplicationForm(false) : router.back()}
              className="flex items-center text-gray-300 hover:text-white transition-colors"
            >
              <FiArrowLeft className="mr-2" />
              <span>Назад</span>
            </button>
            
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              transition={{ 
                delay: 0.3,
                type: "spring",
                stiffness: 300,
                damping: 20
              }}
              className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-emerald-400 to-cyan-400"
            >
              {showApplicationForm ? 'Отклик на вакансию' : vacancy.company}
            </motion.div>
            
            <div className="w-8"></div> {/* Для выравнивания */}
          </div>
        </motion.header>

        <AnimatePresence mode="wait">
          {!showApplicationForm ? (
            <motion.main
              key="vacancy-details"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
              className="container mx-auto px-6 py-12"
            >
              {/* Герой секция */}
              <div className="relative overflow-hidden rounded-3xl mb-16">
                <motion.div
                  style={{ y: y2 }}
                  className="absolute inset-0 bg-gradient-to-r from-emerald-500/20 to-cyan-500/20"
                />
                
                <div className="relative z-10 p-12 backdrop-blur-sm">
                  <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="text-5xl md:text-7xl font-bold text-white mb-6 max-w-3xl"
                  >
                    {vacancy.title}
                  </motion.h1>
                  
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.4 }}
                    className="flex flex-wrap gap-4 mb-8"
                  >
                    <span className="px-4 py-2 bg-emerald-500/10 text-emerald-400 rounded-full flex items-center">
                      <FiMapPin className="mr-2" /> {vacancy.location}
                    </span>
                    <span className="px-4 py-2 bg-cyan-500/10 text-cyan-400 rounded-full flex items-center">
                      <FiDollarSign className="mr-2" /> {vacancy.salary}
                    </span>
                    <span className="px-4 py-2 bg-purple-500/10 text-purple-400 rounded-full flex items-center">
                      <RiSuitcaseLine className="mr-2" /> {vacancy.type}
                    </span>
                  </motion.div>
                  
                  <motion.button
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6 }}
                    onClick={() => setShowApplicationForm(true)}
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    className="px-8 py-4 bg-gradient-to-r from-emerald-500 to-cyan-500 text-white font-bold rounded-xl shadow-lg shadow-emerald-500/20 hover:shadow-emerald-500/40 transition-all"
                  >
                    Откликнуться на вакансию
                  </motion.button>
                </div>
              </div>

              {/* Детали вакансии */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-20">
                {/* Основная информация */}
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 }}
                  className="lg:col-span-2"
                >
                  <div className="bg-gray-800/50 backdrop-blur-lg rounded-3xl p-8 border border-gray-700/50 shadow-xl">
                    <h2 className="text-3xl font-bold text-white mb-6 flex items-center">
                      <RiTeamLine className="mr-3 text-emerald-400" />
                      <span>О вакансии</span>
                    </h2>
                    
                    <div className="prose prose-invert max-w-none">
                      <p className="text-gray-300 text-lg leading-relaxed whitespace-pre-line">
                        {vacancy.description}
                      </p>
                    </div>
                  </div>
                </motion.div>

                {/* Детали */}
                <div className="space-y-8">
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                    className="bg-gray-800/50 backdrop-blur-lg rounded-3xl p-8 border border-gray-700/50 shadow-xl"
                  >
                    <h3 className="text-2xl font-bold text-white mb-6 flex items-center">
                      <FiBriefcase className="mr-3 text-cyan-400" />
                      <span>Детали</span>
                    </h3>
                    
                    <div className="space-y-6">
                      <div>
                        <h4 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-2">Компания</h4>
                        <p className="text-xl text-white">{vacancy.company}</p>
                      </div>
                      
                      <div>
                        <h4 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-2">Отрасль</h4>
                        <p className="text-xl text-white">{vacancy.industry}</p>
                      </div>
                      
                      <div>
                        <h4 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-2">Уровень</h4>
                        <p className="text-xl text-white">{vacancy.level}</p>
                      </div>
                      
                      {vacancy.posted && (
                        <div>
                          <h4 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-2">Опубликовано</h4>
                          <p className="text-xl text-white">{vacancy.posted.replace('назад', '').trim()}</p>
                        </div>
                      )}
                    </div>
                  </motion.div>

                  {/* Навыки */}
                  {vacancy.tags && vacancy.tags.length > 0 && (
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.5 }}
                      className="bg-gray-800/50 backdrop-blur-lg rounded-3xl p-8 border border-gray-700/50 shadow-xl"
                    >
                      <h3 className="text-2xl font-bold text-white mb-6 flex items-center">
                        <FiLayers className="mr-3 text-purple-400" />
                        <span>Требуемые навыки</span>
                      </h3>
                      
                      <div className="flex flex-wrap gap-3">
                        {vacancy.tags.map((tag, index) => (
                          <motion.span
                            key={index}
                            initial={{ scale: 0.8, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            transition={{ delay: 0.1 * index }}
                            className="px-4 py-2 bg-gradient-to-r from-gray-700 to-gray-800 text-gray-200 rounded-full text-sm font-medium shadow-md"
                          >
                            {tag}
                          </motion.span>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </div>
              </div>

              {/* CTA секция */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                viewport={{ once: true, margin: "-100px" }}
                className="bg-gradient-to-r from-emerald-500/10 to-cyan-500/10 rounded-3xl p-12 border border-emerald-500/20 mb-20 backdrop-blur-sm"
              >
                <div className="max-w-4xl mx-auto text-center">
                  <h2 className="text-4xl font-bold text-white mb-6">Готовы присоединиться к нашей команде?</h2>
                  <p className="text-xl text-gray-300 mb-8">
                    Отправьте свое резюме и станьте частью {vacancy.company} уже сегодня!
                  </p>
                  <motion.button
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => setShowApplicationForm(true)}
                    className="px-10 py-5 bg-gradient-to-r from-emerald-500 to-cyan-500 text-white font-bold rounded-xl shadow-lg shadow-emerald-500/30 hover:shadow-emerald-500/50 transition-all text-lg"
                  >
                    Подать заявку сейчас
                  </motion.button>
                </div>
              </motion.div>
            </motion.main>
          ) : (
            <motion.main
              key="application-form"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
              className="container mx-auto px-6 py-12"
            >
              <div className="max-w-3xl mx-auto">
                <div className="bg-gray-800/50 backdrop-blur-lg rounded-3xl p-8 border border-gray-700/50 shadow-xl mb-12">
                  <motion.h2
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-4xl font-bold text-white mb-2"
                  >
                    Отклик на вакансию
                  </motion.h2>
                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.2 }}
                    className="text-xl text-emerald-400 mb-8"
                  >
                    {vacancy.title} в {vacancy.company}
                  </motion.p>
                  
                  <form onSubmit={handleSubmit} className="space-y-8">
                    <motion.div
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.3 }}
                      className="space-y-3"
                    >
                      <label htmlFor="name" className="block text-sm font-medium text-gray-300 flex items-center">
                        <FiUser className="mr-2 text-emerald-400" />
                        Полное имя *
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        className="block w-full px-6 py-5 bg-gray-700/50 border border-gray-600 rounded-2xl text-white placeholder-gray-400 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-all duration-300 shadow-sm hover:shadow-md focus:shadow-lg focus:shadow-emerald-500/20"
                        placeholder="Иван Иванов"
                      />
                    </motion.div>

                    <motion.div
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.4 }}
                      className="space-y-3"
                    >
                      <label htmlFor="email" className="block text-sm font-medium text-gray-300 flex items-center">
                        <FiMail className="mr-2 text-cyan-400" />
                        Email *
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        className="block w-full px-6 py-5 bg-gray-700/50 border border-gray-600 rounded-2xl text-white placeholder-gray-400 focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition-all duration-300 shadow-sm hover:shadow-md focus:shadow-lg focus:shadow-cyan-500/20"
                        placeholder="example@mail.com"
                      />
                    </motion.div>

                    <motion.div
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.5 }}
                      className="space-y-3"
                    >
                      <label htmlFor="resume" className="block text-sm font-medium text-gray-300 flex items-center">
                        <FiFileText className="mr-2 text-purple-400" />
                        Ссылка на резюме *
                      </label>
                      <input
                        type="text"
                        id="resume"
                        name="resume"
                        required
                        value={formData.resume}
                        onChange={handleChange}
                        className="block w-full px-6 py-5 bg-gray-700/50 border border-gray-600 rounded-2xl text-white placeholder-gray-400 focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all duration-300 shadow-sm hover:shadow-md focus:shadow-lg focus:shadow-purple-500/20"
                        placeholder="https://linkedin.com/in/yourprofile"
                      />
                    </motion.div>

                    <motion.div
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.6 }}
                      className="space-y-3"
                    >
                      <label htmlFor="coverLetter" className="block text-sm font-medium text-gray-300 flex items-center">
                        <FiFileText className="mr-2 text-blue-400" />
                        Сопроводительное письмо
                      </label>
                      <textarea
                        id="coverLetter"
                        name="coverLetter"
                        rows={6}
                        value={formData.coverLetter}
                        onChange={handleChange}
                        className="block w-full px-6 py-5 bg-gray-700/50 border border-gray-600 rounded-2xl text-white placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-300 shadow-sm hover:shadow-md focus:shadow-lg focus:shadow-blue-500/20"
                        placeholder="Почему вы подходите на эту позицию?"
                      />
                    </motion.div>

                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.7 }}
                      className="pt-6"
                    >
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="relative w-full py-6 px-8 bg-gradient-to-r from-emerald-500 to-cyan-500 text-white font-bold rounded-2xl shadow-xl hover:shadow-emerald-500/30 transition-all overflow-hidden group"
                      >
                        <span className="relative z-10 flex items-center justify-center text-lg">
                          {isSubmitting ? (
                            <>
                              <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                              </svg>
                              Отправка...
                            </>
                          ) : (
                            <>
                              Отправить заявку
                              <svg className="ml-3 w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path>
                              </svg>
                            </>
                          )}
                        </span>
                        <span className="absolute inset-0 bg-gradient-to-r from-emerald-600 to-cyan-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
                      </button>
                    </motion.div>
                  </form>
                </div>
              </div>
            </motion.main>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}