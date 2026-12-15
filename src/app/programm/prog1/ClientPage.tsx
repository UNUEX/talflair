//programm/prog1/clientpage.tsx
"use client";
import React, { useState, useEffect } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { FaSearch, FaBuilding, FaMapMarkerAlt, FaMoneyBillWave, FaClock, FaExternalLinkAlt } from "react-icons/fa";
import { motion, AnimatePresence } from 'framer-motion';


type JobItem = {
  _id: string;
  title: string;
  company: string;
  salary: string;
  location: string;
  description: string;
  type: string;
  tags: string[];
  posted: string;
  img: string;
  level?: string;
};

export default function ProgramPage() {
  const searchParams = useSearchParams();
  const filter = searchParams.get('filter') || 'Все';
  const [jobs, setJobs] = useState<JobItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const router = useRouter();

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const response = await fetch('http://localhost:5000/api/vacancies');
        const data = await response.json();
        
        let filteredData = data;
        if (filter !== 'Все') {
          filteredData = data.filter((job: JobItem) => 
            job.type === filter || 
            job.tags.includes(filter)
          );
        }
        
        setJobs(filteredData);
      } catch (error) {
        console.error('Ошибка при загрузке вакансий:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchJobs();
  }, [filter]);

  const filteredJobs = jobs
    .filter(job =>
      job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      job.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
      job.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()))
    )
    .sort((a: JobItem, b: JobItem) => {
      const dateA = new Date(a.posted).getTime();
      const dateB = new Date(b.posted).getTime();
      return dateB - dateA;
    });

  const handleDetailsClick = (jobId: string) => {
    console.log(`Details button or card clicked for job ID: ${jobId}`);
    router.push(`/jobs/${jobId}`);
  };

  const handleApplyClick = (jobId: string) => {
    console.log(`Apply button clicked for job ID: ${jobId}`);
    router.push(`/jobs/${jobId}?showForm=true`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-12 text-center"
        >
          <h1 className="text-5xl font-bold text-gray-900 mb-4 bg-clip-text text-transparent bg-gradient-to-r from-emerald-500 to-teal-600">
            {filter === 'Все' ? 'Найдите свою идеальную работу' : `Вакансии: ${filter}`}
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            {filter === 'Все' ? 
              'Исследуйте тысячи вакансий от ведущих компаний' : 
              `Специализированные предложения в области ${filter}`}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="mb-12 max-w-2xl mx-auto"
        >
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <FaSearch className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="text"
              className="block w-full pl-10 pr-3 py-4 border-0 bg-white/80 backdrop-blur-sm rounded-xl shadow-sm ring-1 ring-gray-200 focus:ring-2 focus:ring-emerald-500 text-gray-900 placeholder-gray-400 transition-all duration-200"
              placeholder="Поиск вакансий, компаний или навыков..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.5 }}
          className="flex flex-col sm:flex-row justify-between items-center mb-8 gap-4"
        >
          <div className="text-sm text-gray-500 bg-white/50 backdrop-blur-sm px-4 py-2 rounded-full shadow-sm">
            Найдено <span className="font-medium text-emerald-600">{filteredJobs.length}</span> вакансий
          </div>
          <div className="flex space-x-2 overflow-x-auto pb-2 w-full sm:w-auto">
            {['Все', 'Frontend', 'Backend', 'Fullstack', 'DevOps', 'Дизайн', 'Менеджмент'].map((item) => (
              <button
                key={item}
                onClick={() => router.push(`/programm/prog1?filter=${item}`)}
                className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all ${filter === item ? 'bg-emerald-500 text-white shadow-emerald-200 shadow-md' : 'bg-white/80 text-gray-700 hover:bg-gray-100'}`}
              >
                {item}
              </button>
            ))}
          </div>
        </motion.div>

        {isLoading && (
          <div className="flex justify-center items-center h-64">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
              className="rounded-full h-12 w-12 border-t-2 border-b-2 border-emerald-500"
            ></motion.div>
          </div>
        )}

        <AnimatePresence>
          {!isLoading && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {filteredJobs.map((job) => (
                <motion.div
                  key={job._id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                  whileHover={{ y: -5 }}
                  className="bg-white/80 backdrop-blur-sm rounded-2xl overflow-hidden border border-white/20 shadow-lg hover:shadow-xl transition-all duration-300"
                  onClick={() => handleDetailsClick(job._id)}
                >
                  <div className="p-6 relative">
                    <div className="flex items-start mb-4">
                      <div className="bg-gradient-to-br from-emerald-100 to-teal-100 p-3 rounded-xl mr-4">
                        <FaBuilding className="text-emerald-600 text-xl" />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-gray-900">{job.title}</h3>
                        <p className="text-gray-600 font-medium">{job.company}</p>
                      </div>
                    </div>
                    
                    <div className="space-y-3 mb-4">
                      <div className="flex items-center text-sm text-gray-600">
                        <FaMapMarkerAlt className="mr-2 text-emerald-500" />
                        <span>{job.location}</span>
                      </div>
                      <div className="flex items-center text-sm text-gray-600">
                        <FaMoneyBillWave className="mr-2 text-emerald-500" />
                        <span className="font-medium text-gray-800">{job.salary}</span>
                      </div>
                      <div className="flex items-center text-sm text-gray-600">
                        <FaBuilding className="mr-2 text-emerald-500" />
                        <span>{job.type}</span>
                      </div>
                      <div className="flex items-center text-sm text-gray-500">
                        <FaClock className="mr-2 text-emerald-500" />
                        <span>{job.posted}</span>
                      </div>
                    </div>
                    
                    <p className="text-sm text-gray-600 mb-4 line-clamp-3">{job.description}</p>
                    
                    <div className="flex flex-wrap gap-2 mb-6">
                      {job.tags.map(tag => (
                        <span 
                          key={tag} 
                          className="text-xs bg-gradient-to-r from-emerald-50 to-teal-50 text-emerald-800 px-3 py-1 rounded-full border border-emerald-100"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    
                    <div className="flex justify-between items-center relative z-10">
                      <button 
                        className="text-emerald-600 hover:text-emerald-700 text-sm font-medium flex items-center group cursor-pointer"
                        onClick={() => handleDetailsClick(job._id)}
                      >
                        Подробнее
                        <FaExternalLinkAlt className="ml-1 opacity-0 group-hover:opacity-100 transition-all" size={12} />
                      </button>
                      <motion.button 
                        whileTap={{ scale: 0.95 }}
                        onClick={(e) => { e.stopPropagation(); handleApplyClick(job._id); }}
                        className="bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white px-5 py-2 rounded-xl text-sm font-medium transition-all shadow-md shadow-emerald-100 cursor-pointer"
                      >
                        Откликнуться
                      </motion.button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        {!isLoading && filteredJobs.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-16 bg-white/50 backdrop-blur-sm rounded-2xl shadow-sm"
          >
            <div className="mx-auto h-24 w-24 bg-gradient-to-r from-emerald-100 to-teal-100 rounded-full flex items-center justify-center mb-4">
              <FaSearch className="text-emerald-500 text-3xl" />
            </div>
            <h3 className="text-2xl font-medium text-gray-700 mb-2">
              Вакансии не найдены
            </h3>
            <p className="text-gray-500 max-w-md mx-auto">
              {searchQuery ? 
                `По запросу "${searchQuery}" ничего не найдено. Попробуйте изменить параметры поиска.` : 
                'В этой категории пока нет вакансий. Проверьте другие категории или зайдите позже.'}
            </p>
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="mt-4 px-4 py-2 bg-white text-emerald-600 rounded-lg border border-gray-200 hover:bg-gray-50 transition"
              >
                Сбросить поиск
              </button>
            )}
          </motion.div>
        )}
      </div>
      <style jsx>{`
        button {
          pointer-events: auto !important;
        }
        .cursor-pointer {
          cursor: pointer;
        }
      `}</style>
    </div>
  );
}