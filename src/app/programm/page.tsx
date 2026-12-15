"use client";
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  FaSearch, FaChevronDown, FaChevronUp, FaPlus, 
  FaBuilding, FaMapMarkerAlt, FaClock, FaChevronRight, 
  FaMoneyBillWave, FaRegBookmark, FaBookmark, FaFire, FaGlobeAmericas, FaMagic
} from "react-icons/fa";
import { useRouter } from "next/navigation";
import Link from "next/link";
import AIAssistant from "@/components/ai-assistant";
import Sidebar from "@/components/sidebar";

// --- Types ---
type FeaturedItem = {
  title: string;
  company: string;
  location: string;
  type: string;
  salary: string;
  description: string;
};

type JobItem = {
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
  posted: string;
  img: string;
};

type MarketPulse = {
  trendOfWeek: string;
  avgSalary: string;
  hotSkills: string[];
  mostFrequentSalary: string;
};

type ProfessionItem = {
  title: string;
  salary: string;
  description: string;
};

// --- Dummy Data (Preserved) ---
const featured: FeaturedItem[] = [
  {
    title: "Frontend Intern",
    company: "TechCorp",
    location: "Алматы",
    type: "IT",
    salary: "150 000 ₸",
    description: "Стажировка для начинающих фронтенд-разработчиков с обучением React и TypeScript",
  },
  {
    title: "Data Analyst Intern",
    company: "DataWorks",
    location: "Нур-Султан",
    type: "Аналитика",
    salary: "180 000 ₸",
    description: "Анализ данных и построение отчетов в Power BI и Tableau",
  },
  {
    title: "UX/UI Designer",
    company: "CreativeLab",
    location: "Шымкент",
    type: "Дизайн",
    salary: "200 000 ₸",
    description: "Создание пользовательских интерфейсов для мобильных и веб-приложений",
  },
];

const events = [
  { date: "10 мая", event: "Ярмарка вакансий TechFair" },
  { date: "20 июня", event: "Вебинар по soft skills" },
  { date: "5 июля", event: "Хакатон EdTech Challenge" },
];

const professions: ProfessionItem[] = [
  { title: "Frontend Developer", salary: "от 300 000 ₸", description: "Создание интерфейсов и клиентской логики." },
  { title: "Data Scientist", salary: "от 400 000 ₸", description: "Анализ данных и машинное обучение." },
  { title: "Project Manager", salary: "от 350 000 ₸", description: "Управление IT-проектами и командами." },
  { title: "QA Engineer", salary: "от 280 000 ₸", description: "Тестирование и автоматизация процессов." },
];

const visibleIndustries = ['IT', 'Инженерия', 'Наука', 'Образование', 'Медицина', 'Логистика'];
const allIndustries = ['IT', 'Инженерия', 'Наука', 'Образование', 'Медицина', 'Логистика', 'Финансы', 'Искусство', 'Медиа', 'Юриспруденция'];
const visibleCities = ['Алматы', 'Астана', 'Шымкент'];
const allCities = ['Алматы', 'Астана', 'Шымкент', 'Актобе', 'Караганда', 'Тараз', 'Усть-Каменогорск'];
const visibleProfessions = ['Программист', 'Дизайнер', 'Аналитик', 'Маркетолог', 'HR'];
const allProfessions = ['Программист', 'Дизайнер', 'Аналитик', 'Маркетолог', 'HR', 'Инженер', 'Врач', 'Учитель'];

// --- Components ---

// 1. Skeleton Loader (UX: снижает ощущение ожидания)
const JobSkeleton = () => (
  <div className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm animate-pulse">
    <div className="flex justify-between items-start mb-4">
      <div className="flex gap-4 w-full">
        <div className="w-12 h-12 bg-gray-200 rounded-lg shrink-0" />
        <div className="space-y-2 w-full">
          <div className="h-5 bg-gray-200 rounded w-1/3" />
          <div className="h-4 bg-gray-200 rounded w-1/4" />
        </div>
      </div>
      <div className="h-6 bg-gray-200 rounded w-20" />
    </div>
    <div className="space-y-2 mt-4">
      <div className="h-3 bg-gray-200 rounded w-full" />
      <div className="h-3 bg-gray-200 rounded w-2/3" />
    </div>
  </div>
);

// 2. Main Page Component
export default function CareerPage() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("Все");
  const [selectedTab, setSelectedTab] = useState<string>("Все вакансии");
  const [jobs, setJobs] = useState<JobItem[]>([]);
  const [filteredJobs, setFilteredJobs] = useState<JobItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();

  // Toggles for filters
  const [showAllIndustries, setShowAllIndustries] = useState(false);
  const [showAllCities, setShowAllCities] = useState(false);
  const [showAllProfessions, setShowAllProfessions] = useState(false);

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const [jobsPerPage] = useState(5);

  // Filters State
  const [selectedLocations, setSelectedLocations] = useState<string[]>([]);
  const [selectedLevels, setSelectedLevels] = useState<string[]>([]);
  const [selectedIndustries, setSelectedIndustries] = useState<string[]>([]);
  const [selectedProfessions, setSelectedProfessions] = useState<string[]>([]);
  const [salaryRange, setSalaryRange] = useState<{ min: number | null; max: number | null }>({ min: null, max: null });

  // Mock Market Pulse Data
  const [marketPulse, setMarketPulse] = useState<MarketPulse>({
    trendOfWeek: 'Frontend React',
    avgSalary: '320 000 ₸',
    hotSkills: ['React', 'TypeScript', 'Figma', 'Python'],
    mostFrequentSalary: '250 000 ₸',
  });

  // Filter Handlers
  const toggleSelection = (item: string, setFn: React.Dispatch<React.SetStateAction<string[]>>) => {
    setFn((prev) => prev.includes(item) ? prev.filter((i) => i !== item) : [...prev, item]);
  };

  // Fetch Logic
  useEffect(() => {
    const fetchJobs = async () => {
      setIsLoading(true);
      try {
        const jobsResponse = await fetch('http://localhost:5000/api/vacancies');
        const jobsData = await jobsResponse.json();
        setJobs(Array.isArray(jobsData) ? jobsData : []);
        setFilteredJobs(Array.isArray(jobsData) ? jobsData : []);
      } catch (error) {
        console.error('Fetch error:', error);
        // Fallback dummy data for demo purposes if backend fails
        setJobs([]); 
      } finally {
        // Имитация задержки для демонстрации Skeleton (можно убрать в проде)
        setTimeout(() => setIsLoading(false), 800);
      }
    };
    fetchJobs();
  }, []);

  // Filtering Logic
  useEffect(() => {
    let result = jobs;

    if (search) {
      const q = search.toLowerCase();
      result = result.filter(job => 
        job.title.toLowerCase().includes(q) || 
        job.company.toLowerCase().includes(q) ||
        job.tags.some(t => t.toLowerCase().includes(q))
      );
    }

    if (selectedTab !== "Все вакансии") {
      const key = selectedTab.toLowerCase();
      result = result.filter(job => job.type?.toLowerCase() === key || job.tags.some(t => t.toLowerCase() === key));
    }

    if (selectedLocations.length > 0) result = result.filter(job => selectedLocations.some(loc => job.location.includes(loc)));
    if (selectedLevels.length > 0) result = result.filter(job => job.level && selectedLevels.includes(job.level));
    if (selectedIndustries.length > 0) result = result.filter(job => job.industry && selectedIndustries.includes(job.industry));
    
    setFilteredJobs(result);
    setCurrentPage(1);
  }, [jobs, search, selectedTab, selectedLocations, selectedLevels, selectedIndustries]);

  // Pagination Logic
  const indexOfLastJob = currentPage * jobsPerPage;
  const indexOfFirstJob = indexOfLastJob - jobsPerPage;
  const currentJobs = filteredJobs.slice(indexOfFirstJob, indexOfLastJob);
  const totalPages = Math.ceil(filteredJobs.length / jobsPerPage);

  const getInitials = (company: string) => company ? company.charAt(0).toUpperCase() : "C";

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800 font-sans selection:bg-emerald-100">
      <Sidebar />

      {/* --- BANNER (DO NOT TOUCH) --- */}
      <section className="relative h-screen overflow-hidden">
        <video className="absolute inset-0 w-full h-full object-cover" src="/img/book.mp4" autoPlay loop muted playsInline />
        <div className="absolute inset-0 bg-black/50 flex flex-col items-center justify-center px-4">
          <motion.h1 initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 1 }} className="text-6xl md:text-8xl font-bold text-white mb-4 text-center">
            Astra
          </motion.h1>
          <motion.p initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.3, duration: 0.8 }} className="text-xl md:text-2xl text-gray-200 max-w-2xl text-center">
            Ваш центр карьерного роста
          </motion.p>
        </div>
      </section>

      {/* --- SEARCH & FILTERS (DO NOT TOUCH) --- */}
      <section className="bg-white shadow-lg sticky top-0 z-30 py-4 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center gap-4">
            <div className="relative flex-1">
              <input value={search} onChange={(e) => setSearch(e.target.value)} className="w-full border border-gray-200 rounded-full pl-12 pr-5 py-3 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 shadow-sm" placeholder="Ищу стажировку, вакансию или компанию..." />
              <FaSearch className="absolute left-5 top-3.5 text-gray-400" />
            </div>
            <div className="flex flex-wrap gap-2">
              {["Все", "IT", "Маркетинг", "Менеджмент", "Дизайн", "Аналитика"].map((f) => (
                <Link key={f} href={`/programm/prog1?filter=${encodeURIComponent(f)}`} className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${filter === f ? 'bg-emerald-600 text-white shadow-md' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}>
                  {f}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* --- MAIN CONTENT --- */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        
        {/* Header Section */}
        <div className="mb-10 text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-3 tracking-tight">Карьерный навигатор</h1>
          <p className="text-xl text-gray-500 max-w-3xl mx-auto font-light">
            Найдите работу мечты с помощью <span className="text-emerald-600 font-medium">умных алгоритмов</span> и AI
          </p>
        </div>

        {/* --- TABS (DO NOT TOUCH LOGIC/STYLE) --- */}
        <div className="mb-8 border-b border-gray-200">
          <nav className="flex space-x-8 overflow-x-auto pb-1 no-scrollbar">
            {['Все вакансии', 'Рекомендуемые', 'Премиум', 'Удалённые', 'Стажировки', 'Проекты', 'Горячие', 'Сохранённые'].map((tab) => (
              <button key={tab} onClick={() => setSelectedTab(tab)} className={`whitespace-nowrap py-3 px-1 font-medium text-sm border-b-2 transition-colors ${selectedTab === tab ? 'border-emerald-500 text-emerald-600' : 'border-transparent text-gray-500 hover:text-gray-700'}`}>
                {tab}
                {['Горячие', 'Премиум'].includes(tab) && <span className="ml-2 bg-red-50 text-red-600 text-[10px] font-bold px-1.5 py-0.5 rounded-full uppercase tracking-wider">New</span>}
              </button>
            ))}
          </nav>
        </div>

        {/* --- GRID SYSTEM --- */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* --- LEFT COLUMN: UX-Improved Filters --- */}
          <div className="lg:col-span-3 space-y-6">
            
            {/* 1. AI Assistant Widget (Sticky & Interactive look) */}
            <div className="bg-gradient-to-br from-emerald-50 to-white rounded-xl shadow-sm border border-emerald-100 p-5 sticky top-28 z-10">
              <div className="flex items-center gap-2 mb-3">
                <div className="p-1.5 bg-emerald-100 rounded-md text-emerald-600">
                  <FaMagic size={14} />
                </div>
                <h3 className="font-semibold text-gray-900 text-sm">AI Origo</h3>
              </div>
              <div className="relative">
                 <input 
                   disabled 
                   placeholder="Спроси Origo..." 
                   className="w-full bg-white border border-emerald-200 rounded-lg py-2 px-3 text-sm text-gray-600 shadow-sm cursor-pointer hover:border-emerald-400 transition"
                 />
                 <div className="absolute right-2 top-2 text-emerald-500 text-xs font-bold">BETA</div>
              </div>
              <p className="text-xs text-gray-500 mt-2 ml-1">Например: "Вакансии без опыта с зп от 200к"</p>
            </div>

            {/* 2. Filters Container */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-5 space-y-6">
              
              {/* Filter Group: Location */}
              <div>
                <h3 className="font-semibold text-gray-800 mb-3 text-sm uppercase tracking-wide">Где искать</h3>
                <div className={`space-y-2 overflow-y-auto pr-1 ${showAllCities ? 'max-h-48 custom-scrollbar' : ''}`}>
                  {(showAllCities ? allCities : visibleCities).map((city) => (
                    <label key={city} className="flex items-center space-x-3 group cursor-pointer">
                      <div className={`w-4 h-4 rounded border flex items-center justify-center transition ${selectedLocations.includes(city) ? 'bg-emerald-500 border-emerald-500' : 'border-gray-300 bg-white group-hover:border-emerald-400'}`}>
                        {selectedLocations.includes(city) && <FaChevronDown className="text-white w-2.5 h-2.5" />}
                      </div>
                      <input type="checkbox" className="hidden" onChange={() => toggleSelection(city, setSelectedLocations)} />
                      <span className="text-sm text-gray-600 group-hover:text-gray-900">{city}</span>
                    </label>
                  ))}
                </div>
                <button onClick={() => setShowAllCities(!showAllCities)} className="text-xs text-emerald-600 font-medium mt-2 flex items-center hover:underline">
                  {showAllCities ? "Свернуть" : `Показать еще ${allCities.length - visibleCities.length}`}
                </button>
              </div>

              <div className="h-px bg-gray-100" />

              {/* Filter Group: Level */}
              <div>
                <h3 className="font-semibold text-gray-800 mb-3 text-sm uppercase tracking-wide">Опыт</h3>
                <div className="flex flex-wrap gap-2">
                  {['Intern', 'Junior', 'Middle', 'Senior', 'Lead'].map((level) => (
                    <button
                      key={level}
                      onClick={() => toggleSelection(level, setSelectedLevels)}
                      className={`text-xs px-3 py-1.5 rounded-full border transition-all ${
                        selectedLevels.includes(level)
                          ? 'bg-emerald-600 text-white border-emerald-600 shadow-sm'
                          : 'bg-white text-gray-600 border-gray-200 hover:border-emerald-300 hover:text-emerald-700'
                      }`}
                    >
                      {level}
                    </button>
                  ))}
                </div>
              </div>

               <div className="h-px bg-gray-100" />

              {/* Filter Group: Industries */}
              <div>
                <h3 className="font-semibold text-gray-800 mb-3 text-sm uppercase tracking-wide">Отрасль</h3>
                <div className={`space-y-2 overflow-y-auto pr-1 ${showAllIndustries ? 'max-h-48 custom-scrollbar' : ''}`}>
                   {(showAllIndustries ? allIndustries : visibleIndustries).map((ind) => (
                    <label key={ind} className="flex items-center space-x-3 group cursor-pointer">
                      <div className={`w-4 h-4 rounded border flex items-center justify-center transition ${selectedIndustries.includes(ind) ? 'bg-emerald-500 border-emerald-500' : 'border-gray-300 bg-white group-hover:border-emerald-400'}`}>
                        {selectedIndustries.includes(ind) && <FaChevronDown className="text-white w-2.5 h-2.5" />}
                      </div>
                      <input type="checkbox" className="hidden" onChange={() => toggleSelection(ind, setSelectedIndustries)} />
                      <span className="text-sm text-gray-600 group-hover:text-gray-900">{ind}</span>
                    </label>
                  ))}
                </div>
                 <button onClick={() => setShowAllIndustries(!showAllIndustries)} className="text-xs text-emerald-600 font-medium mt-2 flex items-center hover:underline">
                  {showAllIndustries ? "Свернуть" : `Показать еще`}
                </button>
              </div>

            </div>
          </div>

          {/* --- CENTER COLUMN: Job Feed --- */}
          <div className="lg:col-span-6">
            
            {/* Feed Controls */}
            <div className="flex justify-between items-end mb-6">
              <div>
                 <h2 className="text-lg font-bold text-gray-800">Вакансии</h2>
                 <p className="text-sm text-gray-500 mt-1">
                   {isLoading ? 'Ищем лучшие предложения...' : `Найдено ${filteredJobs.length} позиций`}
                 </p>
              </div>
              <select className="border-none bg-transparent text-sm font-medium text-gray-600 focus:ring-0 cursor-pointer hover:text-emerald-600 transition text-right">
                <option>Сначала новые</option>
                <option>Сначала релевантные</option>
                <option>Высокая зарплата</option>
              </select>
            </div>

            {/* Content Area */}
            <div className="space-y-4 min-h-[500px]">
              {isLoading ? (
                // SKELETON LOADING STATE
                Array(3).fill(0).map((_, i) => <JobSkeleton key={i} />)
              ) : filteredJobs.length > 0 ? (
                // JOB CARDS with Improved Hierarchy
                <AnimatePresence>
                  {currentJobs.map((job) => (
                    <motion.div
                      layout
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ duration: 0.2 }}
                      key={job._id}
                      className="group bg-white rounded-xl p-6 border border-gray-200 shadow-sm hover:shadow-lg hover:border-emerald-300 transition-all relative overflow-hidden"
                    >
                      {/* Logo & Header */}
                      <div className="flex items-start gap-4">
                        {/* Company Logo Placeholder */}
                        <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-emerald-500 to-teal-600 text-white flex items-center justify-center font-bold text-xl shrink-0 shadow-sm">
                          {getInitials(job.company)}
                        </div>
                        
                        <div className="flex-1">
                          <div className="flex justify-between items-start">
                            <div>
                              <h3 className="font-bold text-lg text-gray-900 group-hover:text-emerald-700 transition-colors cursor-pointer" onClick={() => router.push(`/apply/${job._id}`)}>
                                {job.title}
                              </h3>
                              <p className="text-sm text-gray-500 font-medium">{job.company}</p>
                            </div>
                            {/* Salary as Primary Info */}
                            <div className="text-right">
                              <span className="block font-bold text-emerald-700 whitespace-nowrap">{job.salary}</span>
                              <span className="text-xs text-gray-400">в месяц</span>
                            </div>
                          </div>

                          {/* Smart Tags */}
                          <div className="flex flex-wrap gap-2 mt-3">
                            <span className="inline-flex items-center text-xs font-medium text-gray-600 bg-gray-50 px-2 py-1 rounded border border-gray-200">
                              <FaMapMarkerAlt className="mr-1 text-gray-400" /> {job.location}
                            </span>
                             <span className="inline-flex items-center text-xs font-medium text-gray-600 bg-gray-50 px-2 py-1 rounded border border-gray-200">
                              <FaBuilding className="mr-1 text-gray-400" /> {job.type}
                            </span>
                            {job.tags.slice(0, 3).map(tag => (
                              <span key={tag} className="text-xs text-gray-500 bg-white border border-gray-200 px-2 py-1 rounded">
                                {tag}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* Footer / Actions */}
                      <div className="mt-5 pt-4 border-t border-gray-100 flex items-center justify-between">
                         <div className="text-xs text-gray-400 flex items-center gap-1">
                            <FaClock /> {job.posted}
                         </div>
                         
                         <div className="flex items-center gap-3">
                           <button className="text-gray-400 hover:text-emerald-600 transition p-2 rounded-full hover:bg-emerald-50">
                             <FaRegBookmark size={18} />
                           </button>
                           <button 
                             onClick={() => router.push(`/apply/${job._id}`)}
                             className="opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all duration-300 bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-medium px-5 py-2 rounded-lg shadow-md hover:shadow-lg"
                           >
                             Откликнуться
                           </button>
                         </div>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              ) : (
                // EMPTY STATE (Friendly)
                <div className="text-center py-16 bg-white rounded-xl border border-dashed border-gray-300">
                   <div className="text-6xl mb-4">🔍</div>
                   <h3 className="text-xl font-bold text-gray-800 mb-2">Мы ничего не нашли</h3>
                   <p className="text-gray-500 max-w-sm mx-auto mb-6">Попробуйте изменить параметры поиска или сбросить фильтры.</p>
                   <button 
                     onClick={() => {
                        setSearch("");
                        setSelectedTab("Все вакансии");
                        setSelectedLocations([]);
                        setSelectedLevels([]);
                        setSelectedIndustries([]);
                     }}
                     className="text-emerald-600 font-medium hover:underline"
                   >
                     Сбросить все фильтры
                   </button>
                </div>
              )}

              {/* Pagination */}
              {!isLoading && filteredJobs.length > 0 && (
                <div className="flex justify-center mt-8 gap-2">
                  <button onClick={() => setCurrentPage(p => Math.max(1, p - 1))} disabled={currentPage === 1} className="px-3 py-1 rounded border border-gray-200 hover:bg-gray-50 disabled:opacity-50">Prev</button>
                  <span className="px-3 py-1 text-gray-500 text-sm flex items-center">{currentPage} / {totalPages}</span>
                  <button onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))} disabled={currentPage === totalPages} className="px-3 py-1 rounded border border-gray-200 hover:bg-gray-50 disabled:opacity-50">Next</button>
                </div>
              )}
            </div>
          </div>

          {/* --- RIGHT COLUMN: Market Pulse (Sticky & Visual) --- */}
          <div className="lg:col-span-3">
             <div className="space-y-6 sticky top-28">
               
               {/* Market Pulse Card */}
               <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-5 overflow-hidden relative">
                  <div className="flex items-center gap-2 mb-4">
                     <div className="p-1.5 bg-red-100 text-red-500 rounded-md"><FaFire size={14}/></div>
                     <h3 className="font-bold text-gray-800">Пульс рынка</h3>
                  </div>
                  
                  {/* Trend */}
                  <div className="mb-5">
                     <p className="text-xs text-gray-400 uppercase tracking-wide font-semibold mb-1">Тренд недели</p>
                     <div className="flex items-baseline gap-2">
                       <span className="text-lg font-bold text-gray-900">{marketPulse.trendOfWeek}</span>
                       <span className="text-xs text-green-500 bg-green-50 px-1.5 py-0.5 rounded">+12%</span>
                     </div>
                  </div>

                  {/* Visual Salary Bar */}
                  <div className="mb-5">
                    <p className="text-xs text-gray-400 uppercase tracking-wide font-semibold mb-1">Средняя зарплата</p>
                    <div className="flex justify-between items-end mb-1">
                      <span className="text-lg font-bold text-gray-900">{marketPulse.avgSalary}</span>
                    </div>
                    {/* Visual Bar Graph */}
                    <div className="w-full bg-gray-100 rounded-full h-2 overflow-hidden">
                       <motion.div 
                         initial={{ width: 0 }} 
                         animate={{ width: '65%' }} 
                         className="bg-emerald-500 h-full rounded-full" 
                       />
                    </div>
                    <div className="flex justify-between text-[10px] text-gray-400 mt-1">
                       <span>Min</span>
                       <span>Max</span>
                    </div>
                  </div>

                  {/* Clickable Hot Skills */}
                  <div>
                    <p className="text-xs text-gray-400 uppercase tracking-wide font-semibold mb-2">Горячие навыки</p>
                    <div className="flex flex-wrap gap-2">
                      {marketPulse.hotSkills.map(skill => (
                        <button key={skill} className="text-xs bg-gray-50 text-gray-600 border border-gray-200 px-2 py-1 rounded hover:bg-emerald-50 hover:text-emerald-600 hover:border-emerald-200 transition">
                          {skill}
                        </button>
                      ))}
                    </div>
                  </div>
               </div>

               {/* Events Mini-Widget */}
               <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-xl shadow-lg p-5 text-white">
                  <h3 className="font-bold mb-4 flex items-center gap-2">
                    <FaClock className="text-emerald-400"/> События
                  </h3>
                  <div className="space-y-4 relative">
                    {/* Timeline Line */}
                    <div className="absolute left-1.5 top-2 bottom-2 w-0.5 bg-gray-700"></div>
                    
                    {events.map((e, i) => (
                      <div key={i} className="relative pl-6">
                         <div className="absolute left-0 top-1.5 w-3.5 h-3.5 bg-gray-800 border-2 border-emerald-500 rounded-full z-10"></div>
                         <div className="text-xs text-gray-400 font-mono">{e.date}</div>
                         <div className="text-sm font-medium leading-tight mt-0.5">{e.event}</div>
                      </div>
                    ))}
                  </div>
               </div>

             </div>
          </div>

        </div>

        {/* --- FEATURED & BOTTOM SECTIONS --- */}
        <div className="py-16 space-y-16 border-t border-gray-200 mt-12">
          
          {/* Featured Scroll */}
          <section>
             <div className="flex justify-between items-center mb-8">
               <h2 className="text-2xl font-bold text-gray-800">Популярные стажировки</h2>
               <div className="flex gap-2">
                 <button className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-100 transition"><FaChevronDown className="rotate-90 text-xs"/></button>
                 <button className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-100 transition"><FaChevronDown className="-rotate-90 text-xs"/></button>
               </div>
             </div>
             
             <div className="flex gap-6 overflow-x-auto pb-4 snap-x snap-mandatory no-scrollbar">
                {featured.map((item, idx) => (
                   <motion.div 
                     whileHover={{ y: -4 }}
                     key={idx} 
                     className="min-w-[300px] md:min-w-[350px] bg-white rounded-xl p-6 border border-gray-200 shadow-sm snap-center"
                   >
                      <div className="flex justify-between items-start mb-4">
                         <div>
                           <h4 className="font-bold text-lg">{item.title}</h4>
                           <p className="text-sm text-gray-500">{item.company}</p>
                         </div>
                         <span className="text-emerald-600 bg-emerald-50 text-xs px-2 py-1 rounded font-medium">{item.type}</span>
                      </div>
                      <p className="text-sm text-gray-600 mb-4 line-clamp-2">{item.description}</p>
                      <div className="flex items-center justify-between mt-auto">
                         <span className="font-bold text-gray-800">{item.salary}</span>
                         <button className="text-sm text-emerald-600 font-medium hover:underline">Подробнее</button>
                      </div>
                   </motion.div>
                ))}
             </div>
          </section>

          {/* Professions Grid */}
          <section>
            <h2 className="text-2xl font-bold text-gray-800 mb-8">Исследуйте профессии</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
               {professions.map((p, i) => (
                 <div key={i} className="bg-gray-50 rounded-xl p-6 hover:bg-white hover:shadow-md transition-all border border-transparent hover:border-emerald-100 group cursor-pointer">
                    <div className="w-10 h-10 bg-white rounded-lg shadow-sm flex items-center justify-center text-xl mb-4 group-hover:scale-110 transition-transform">
                       {['💻', '📊', '🚀', '🔍'][i]}
                    </div>
                    <h3 className="font-bold text-gray-900 mb-1">{p.title}</h3>
                    <p className="text-xs text-emerald-600 font-medium mb-3">{p.salary}</p>
                    <p className="text-sm text-gray-500 leading-relaxed">{p.description}</p>
                 </div>
               ))}
            </div>
          </section>

        </div>
      </div>
      
      {/* AI Assistant (Global) */}
      <AIAssistant />
      
      <style jsx global>{`
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
        .custom-scrollbar::-webkit-scrollbar { width: 4px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: #f1f1f1; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: #d1d5db; border-radius: 4px; }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover { background: #9ca3af; }
      `}</style>
    </div>
  );
}