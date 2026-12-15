// programm/prog1/page.tsx
"use client";

import React, { useState, useEffect } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import {
  FaSearch,
  FaMapMarkerAlt,
  FaChevronDown,
  FaChevronUp,
  FaChevronLeft,
  FaChevronRight,
  FaArrowRight,
  FaFilter,
  FaMoon,
  FaSun,
} from "react-icons/fa";
import { HiSparkles } from "react-icons/hi";
import { motion, AnimatePresence } from "framer-motion";
import AIAssistant from "@/components/ai-assistant";
import Sidebar from "@/components/sidebar";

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
  isHot?: boolean;
};

const allIndustries = [
  'IT',
  'Инженерия',
  'Наука',
  'Образование',
  'Медицина и здравоохранение',
  'Транспорт и логистика',
  'Финансы',
  'Искусство',
  'Медиа и коммуникации',
  'Юриспруденция',
  'Сельское хозяйство',
  'Экология',
  'Сфера услуг',
  'Розничная торговля (Retail)',
];

const visibleIndustries = [
  'IT',
  'Инженерия',
  'Наука',
  'Образование',
  'Медицина и здравоохранение',
  'Транспорт и логистика',
];

const allCities = [
  'Алматы',
  'Астана',
  'Шымкент',
  'Актобе',
  'Караганда',
  'Тараз',
  'Усть-Каменогорск',
  'Павлодар',
  'Атырау',
  'Семей',
  'Актау',
  'Кызылорда',
  'Костанай',
  'Уральск',
  'Туркестан',
  'Петропавловск',
  'Кокшетау',
  'Темиртау',
  'Талдыкорган',
  'Remote',
];

const visibleCities = ['Алматы', 'Астана', 'Шымкент'];

const allProfessions = [
  'Программист (Frontend, Backend, Fullstack)',
  'Data Scientist, аналитик данных',
  'Инженер по искусственному интеллекту',
  'DevOps, системный администратор',
  'Кибербезопасность',
  'Game Developer, AR/VR-разработчик',
  'Тестировщик (QA)',
  'Машиностроитель',
  'Инженер-конструктор',
  'Электротехник',
  'Робототехник',
  'Авиастроитель',
  'Архитектор',
  'Строитель, проектировщик',
  'Учёный (физик, химик, биолог, математик)',
  'Исследователь в медицине или экологии',
  'Врач (терапевт, хирург, кардиолог и т.д.)',
  'Медсестра, фельдшер',
  'Фармацевт',
  'Психолог, психиатр',
  'Биотехнолог',
  'Предприниматель, стартапер',
  'Финансист, экономист',
  'Банкир, трейдер',
  'Страховой агент',
  'Менеджер (проектный, продуктовый, HR)',
  'Консультант',
  'Художник, скульптор',
  'Музыкант, композитор, певец',
  'Актёр, режиссёр, сценарист',
  'Дизайнер (графический, UX/UI, интерьер)',
  'Журналист, писатель, поэт',
  'Модельер',
  'PR-менеджер',
  'Маркетолог, SMM-специалист',
  'Журналист',
  'Блогер, видеомейкер',
  'Рекламщик',
  'Лётчик, капитан корабля',
  'Машинист, водитель',
  'Логист, диспетчер',
  'Специалист по цепочкам поставок',
  'Дорожный инженер',
  'Юрист, адвокат, прокурор',
  'Судья, нотариус',
  'Политолог, дипломат',
  'Чиновник, госслужащий',
  'Военный, полицейский',
  'Агроном',
  'Зоотехник',
  'Рыбак, лесничий',
  'Ветеринар',
  'Эколог',
  'Преподаватель (школа, вуз)',
  'EdTech-разработчик',
  'Социолог, историк, философ',
  'Повар, бариста, официант',
  'Туроператор, гид',
  'Администратор отеля',
  'Парикмахер, визажист',
  'Тренер, фитнес-инструктор',
  'Мастер ремонта',
  'Продавец-консультант техники',
  'Продавец-консультант одежды / обуви',
  'Кассир',
  'Мерчендайзер',
  'Менеджер торгового зала',
  'Администратор магазина',
];

const visibleProfessions = allProfessions.slice(0, 6);

const levels = ['Intern', 'Junior', 'Middle', 'Senior', 'Lead'];

const tabs = [
  'Все вакансии',
  'Рекомендуемые',
  'Премиум',
  'Удалённые',
  'Стажировки',
  'Проекты',
  'Горячие',
  'Сохранённые',
];

export default function ProgramPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const urlFilter = searchParams.get('filter') || 'Все вакансии';

  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [jobs, setJobs] = useState<JobItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTab, setSelectedTab] = useState(urlFilter);
  const [selectedLocations, setSelectedLocations] = useState<string[]>([]);
  const [selectedLevels, setSelectedLevels] = useState<string[]>([]);
  const [selectedIndustries, setSelectedIndustries] = useState<string[]>([]);
  const [selectedProfessions, setSelectedProfessions] = useState<string[]>([]);
  const [salaryRange, setSalaryRange] = useState<{ min: number | null; max: number | null }>({
    min: null,
    max: null,
  });
  const [showAllIndustries, setShowAllIndustries] = useState(false);
  const [showAllCities, setShowAllCities] = useState(false);
  const [showAllProfessions, setShowAllProfessions] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const jobsPerPage = 5;

  const [filteredJobs, setFilteredJobs] = useState<JobItem[]>([]);
  const [totalJobs, setTotalJobs] = useState(0);

  const toggleTheme = () => setTheme(prev => prev === 'light' ? 'dark' : 'light');

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const response = await fetch('http://localhost:5000/api/vacancies');
        const data = await response.json();
        setJobs(data);
      } catch (error) {
        console.error('Ошибка при загрузке вакансий:', error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchJobs();
  }, []);

  useEffect(() => {
    let result = jobs;

    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      result = result.filter(job =>
        job.title.toLowerCase().includes(q) ||
        job.company.toLowerCase().includes(q) ||
        job.description.toLowerCase().includes(q) ||
        job.tags.some(tag => tag.toLowerCase().includes(q))
      );
    }

    if (selectedTab !== 'Все вакансии') {
      const key = selectedTab.toLowerCase();
      result = result.filter(job =>
        job.type.toLowerCase().includes(key) ||
        job.tags.some(tag => tag.toLowerCase().includes(key)) ||
        (selectedTab === 'Удалённые' && job.location.toLowerCase().includes('remote')) ||
        (selectedTab === 'Горячие' && job.isHot)
      );
    }

    if (selectedLocations.length > 0) {
      result = result.filter(job => selectedLocations.some(loc => job.location.toLowerCase().includes(loc.toLowerCase())));
    }
    if (selectedLevels.length > 0) {
      result = result.filter(job => selectedLevels.includes(job.level));
    }
    if (selectedIndustries.length > 0) {
      result = result.filter(job => selectedIndustries.includes(job.industry));
    }
    if (selectedProfessions.length > 0) {
      result = result.filter(job =>
        selectedProfessions.some(p => job.profession.toLowerCase().includes(p.toLowerCase()))
      );
    }
    if (salaryRange.min || salaryRange.max) {
      result = result.filter(job => {
        const nums = job.salary.match(/\d+/g)?.map(Number);
        if (!nums || nums.length === 0) return false;
        const salary = Math.max(...nums);
        if (salaryRange.min && salary < salaryRange.min) return false;
        if (salaryRange.max && salary > salaryRange.max) return false;
        return true;
      });
    }

    result = result.sort((a, b) => new Date(b.posted).getTime() - new Date(a.posted).getTime());

    setTotalJobs(result.length);
    const start = (currentPage - 1) * jobsPerPage;
    setFilteredJobs(result.slice(start, start + jobsPerPage));
  }, [jobs, searchQuery, selectedTab, selectedLocations, selectedLevels, selectedIndustries, selectedProfessions, salaryRange, currentPage]);

  const totalPages = Math.ceil(totalJobs / jobsPerPage);

  const handleDetailsClick = (jobId: string) => router.push(`/jobs/${jobId}`);
  const handleApplyClick = (jobId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    router.push(`/jobs/${jobId}?showForm=true`);
  };

  const toggleLocation = (loc: string) => { setSelectedLocations(prev => prev.includes(loc) ? prev.filter(l => l !== loc) : [...prev, loc]); setCurrentPage(1); };
  const toggleLevel = (lvl: string) => { setSelectedLevels(prev => prev.includes(lvl) ? prev.filter(l => l !== lvl) : [...prev, lvl]); setCurrentPage(1); };
  const toggleIndustry = (ind: string) => { setSelectedIndustries(prev => prev.includes(ind) ? prev.filter(i => i !== ind) : [...prev, ind]); setCurrentPage(1); };
  const toggleProfession = (prof: string) => { setSelectedProfessions(prev => prev.includes(prof) ? prev.filter(p => p !== prof) : [...prev, prof]); setCurrentPage(1); };

  return (
    <div className={`min-h-screen transition-colors duration-500 ${theme === 'light' ? 'bg-[#F3F4F6]' : 'bg-gray-900'}`}>
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay"></div>
        <div className={`absolute top-[-20%] left-[-10%] w-[50vw] h-[50vw] rounded-full blur-[120px] ${theme === 'light' ? 'bg-purple-200/40' : 'bg-purple-800/30'}`} />
        <div className={`absolute bottom-[-20%] right-[-10%] w-[50vw] h-[50vw] rounded-full blur-[120px] ${theme === 'light' ? 'bg-emerald-200/40' : 'bg-emerald-800/30'}`} />
      </div>

      <Sidebar />

      <main className="relative z-10 max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <section className="mb-16 pt-10 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full mb-6 ${theme === 'light' ? 'bg-white/50' : 'bg-gray-800/50'} backdrop-blur-md`}>
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span className={`text-xs font-semibold uppercase ${theme === 'light' ? 'text-slate-600' : 'text-gray-400'}`}>AI-Powered Hiring v2.0</span>
            </div>

            <h1 className={`text-5xl md:text-7xl font-extrabold tracking-tight mb-6 ${theme === 'light' ? 'text-slate-900' : 'text-white'}`}>
              Find your <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-teal-500">Next Level</span>
            </h1>

            <p className={`text-xl max-w-2xl mx-auto mb-10 ${theme === 'light' ? 'text-slate-500' : 'text-gray-400'}`}>
              Алгоритмический подбор вакансий в лучших компаниях страны. Только релевантные предложения.
            </p>

            {/* Поиск + кнопка темы */}
            <div className="max-w-3xl mx-auto flex items-center gap-4">
              <div className="relative group flex-grow">
                <div className={`absolute inset-0 rounded-full blur-md opacity-0 group-hover:opacity-100 transition-opacity ${theme === 'light' ? 'bg-gradient-to-r from-green-400/20 to-emerald-400/20' : 'bg-gradient-to-r from-emerald-500/20 to-cyan-500/20'}`}></div>
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <FaSearch className={`h-5 w-5 ${theme === 'light' ? 'text-gray-500' : 'text-gray-400'}`} />
                </div>
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => { setSearchQuery(e.target.value); setCurrentPage(1); }}
                  className={`w-full pl-12 pr-4 py-4 rounded-full shadow-2xl transition-all ${theme === 'light'
                    ? 'bg-white/80 backdrop-blur-md border border-gray-200 focus:ring-2 focus:ring-green-400 text-gray-800 placeholder-gray-500'
                    : 'bg-gray-800/70 backdrop-blur-lg border border-gray-700 focus:ring-2 focus:ring-emerald-500 text-white placeholder-gray-400'
                  }`}
                  placeholder="ИИ-поиск: вакансии, навыки, компании..."
                />
              </div>

              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={toggleTheme}
                className={`p-4 rounded-full shadow-lg transition-all ${theme === 'light'
                  ? 'bg-white/80 text-gray-800 hover:bg-green-100'
                  : 'bg-gray-800/70 text-white hover:bg-emerald-900'
                }`}
              >
                {theme === 'light' ? <FaMoon size={20} /> : <FaSun size={22} />}
              </motion.button>
            </div>
          </motion.div>
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Полная оригинальная фильтрация в сайдбаре */}
          <aside className="hidden lg:block lg:col-span-3 sticky top-8">
            <div className={`rounded-2xl p-6 shadow-sm space-y-8 ${theme === 'light' ? 'bg-white/60 backdrop-blur-lg border border-white/60' : 'bg-gray-800/60 backdrop-blur-lg border border-gray-700/50'}`}>
              <div className="flex items-center justify-between mb-4">
                <h3 className={`font-semibold ${theme === 'light' ? 'text-slate-900' : 'text-white'}`}>Фильтры</h3>
                <FaFilter className={`text-xs ${theme === 'light' ? 'text-slate-400' : 'text-gray-500'}`} />
              </div>

              {/* Локация */}
              <div>
                <h4 className={`text-xs font-bold uppercase tracking-wider mb-3 ${theme === 'light' ? 'text-slate-400' : 'text-gray-500'}`}>Локация</h4>
                <div className="space-y-2">
                  {(showAllCities ? allCities : visibleCities).map(city => (
                    <label key={city} className="flex items-center group cursor-pointer">
                      <input type="checkbox" checked={selectedLocations.includes(city)} onChange={() => toggleLocation(city)} className={`w-4 h-4 rounded border ${theme === 'light' ? 'border-slate-300 text-emerald-600' : 'border-gray-600 text-emerald-500'} focus:ring-emerald-500`} />
                      <span className={`ml-3 text-sm ${theme === 'light' ? 'text-slate-600 group-hover:text-slate-900' : 'text-gray-300 group-hover:text-white'}`}>{city}</span>
                    </label>
                  ))}
                  <button onClick={() => setShowAllCities(!showAllCities)} className={`text-sm flex items-center mt-3 ${theme === 'light' ? 'text-emerald-600 hover:text-emerald-700' : 'text-emerald-400 hover:text-cyan-400'}`}>
                    {showAllCities ? 'Скрыть' : 'Все города'} {showAllCities ? <FaChevronUp className="ml-1" /> : <FaChevronDown className="ml-1" />}
                  </button>
                </div>
              </div>

              {/* Уровень */}
              <div>
                <h4 className={`text-xs font-bold uppercase tracking-wider mb-3 ${theme === 'light' ? 'text-slate-400' : 'text-gray-500'}`}>Уровень</h4>
                <div className="grid grid-cols-2 gap-2">
                  {levels.map(lvl => (
                    <button key={lvl} onClick={() => toggleLevel(lvl)} className={`text-xs rounded-full px-3 py-1.5 transition ${selectedLevels.includes(lvl)
                      ? 'bg-emerald-600 text-white'
                      : theme === 'light' ? 'bg-gray-100 text-gray-600 hover:bg-gray-200' : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                    }`}>
                      {lvl}
                    </button>
                  ))}
                </div>
              </div>

              {/* Отрасль */}
              <div>
                <h4 className={`text-xs font-bold uppercase tracking-wider mb-3 ${theme === 'light' ? 'text-slate-400' : 'text-gray-500'}`}>Отрасль</h4>
                <div className="space-y-2">
                  {(showAllIndustries ? allIndustries : visibleIndustries).map(ind => (
                    <label key={ind} className="flex items-center group cursor-pointer">
                      <input type="checkbox" checked={selectedIndustries.includes(ind)} onChange={() => toggleIndustry(ind)} className={`w-4 h-4 rounded border ${theme === 'light' ? 'border-slate-300 text-emerald-600' : 'border-gray-600 text-emerald-500'} focus:ring-emerald-500`} />
                      <span className={`ml-3 text-sm ${theme === 'light' ? 'text-slate-600 group-hover:text-slate-900' : 'text-gray-300 group-hover:text-white'}`}>{ind}</span>
                    </label>
                  ))}
                  <button onClick={() => setShowAllIndustries(!showAllIndustries)} className={`text-sm flex items-center mt-3 ${theme === 'light' ? 'text-emerald-600 hover:text-emerald-700' : 'text-emerald-400 hover:text-cyan-400'}`}>
                    {showAllIndustries ? 'Скрыть' : 'Все отрасли'} {showAllIndustries ? <FaChevronUp className="ml-1" /> : <FaChevronDown className="ml-1" />}
                  </button>
                </div>
              </div>

              {/* Профессии */}
              <div>
                <h4 className={`text-xs font-bold uppercase tracking-wider mb-3 ${theme === 'light' ? 'text-slate-400' : 'text-gray-500'}`}>Профессии</h4>
                <div className="space-y-2">
                  {(showAllProfessions ? allProfessions : visibleProfessions).map(prof => (
                    <label key={prof} className="flex items-center group cursor-pointer">
                      <input type="checkbox" checked={selectedProfessions.includes(prof)} onChange={() => toggleProfession(prof)} className={`w-4 h-4 rounded border ${theme === 'light' ? 'border-slate-300 text-emerald-600' : 'border-gray-600 text-emerald-500'} focus:ring-emerald-500`} />
                      <span className={`ml-3 text-sm ${theme === 'light' ? 'text-slate-600 group-hover:text-slate-900' : 'text-gray-300 group-hover:text-white'}`}>{prof}</span>
                    </label>
                  ))}
                  <button onClick={() => setShowAllProfessions(!showAllProfessions)} className={`text-sm flex items-center mt-3 ${theme === 'light' ? 'text-emerald-600 hover:text-emerald-700' : 'text-emerald-400 hover:text-cyan-400'}`}>
                    {showAllProfessions ? 'Скрыть' : 'Все профессии'} {showAllProfessions ? <FaChevronUp className="ml-1" /> : <FaChevronDown className="ml-1" />}
                  </button>
                </div>
              </div>

              {/* Зарплата */}
              <div>
                <h4 className={`text-xs font-bold uppercase tracking-wider mb-3 ${theme === 'light' ? 'text-slate-400' : 'text-gray-500'}`}>Зарплата (₸)</h4>
                <div className="flex items-center gap-3">
                  <input
                    type="number"
                    placeholder="От"
                    value={salaryRange.min || ''}
                    onChange={(e) => { setSalaryRange({ ...salaryRange, min: e.target.value ? Number(e.target.value) : null }); setCurrentPage(1); }}
                    className={`w-full rounded-lg px-3 py-2 text-sm border ${theme === 'light' ? 'border-slate-300 focus:ring-emerald-500' : 'border-gray-600 focus:ring-emerald-400'} ${theme === 'light' ? 'bg-white/50' : 'bg-gray-700/50'}`}
                  />
                  <span className={`${theme === 'light' ? 'text-slate-500' : 'text-gray-400'}`}>—</span>
                  <input
                    type="number"
                    placeholder="До"
                    value={salaryRange.max || ''}
                    onChange={(e) => { setSalaryRange({ ...salaryRange, max: e.target.value ? Number(e.target.value) : null }); setCurrentPage(1); }}
                    className={`w-full rounded-lg px-3 py-2 text-sm border ${theme === 'light' ? 'border-slate-300 focus:ring-emerald-500' : 'border-gray-600 focus:ring-emerald-400'} ${theme === 'light' ? 'bg-white/50' : 'bg-gray-700/50'}`}
                  />
                </div>
              </div>

              {/* Тренд недели */}
              <div className={`mt-8 rounded-2xl p-6 shadow-xl relative overflow-hidden ${theme === 'light' ? 'bg-gradient-to-br from-slate-900 to-slate-800 text-white' : 'bg-gradient-to-br from-gray-700 to-gray-800 text-gray-200'}`}>
                <div className="absolute top-0 right-0 p-4 opacity-10"><HiSparkles size={60} /></div>
                <h4 className="text-sm text-gray-300 mb-1">Тренд недели</h4>
                <div className="text-2xl font-bold mb-2">AI Engineer</div>
                <div className="text-xs text-emerald-400 bg-emerald-400/10 px-2 py-1 rounded inline-block">+24% рост зарплат</div>
              </div>
            </div>
          </aside>

          {/* Список вакансий */}
          <div className="lg:col-span-9">
            <div className={`flex gap-4 overflow-x-auto pb-3 border-b mb-8 no-scrollbar ${theme === 'light' ? 'border-slate-200/60' : 'border-gray-700/50'}`}>
              {tabs.map(tab => (
                <button key={tab} onClick={() => { setSelectedTab(tab); router.push(`/programm/prog1?filter=${encodeURIComponent(tab)}`); setCurrentPage(1); }}
                  className={`pb-3 px-1 text-sm font-medium relative transition ${selectedTab === tab ? 'text-emerald-600' : theme === 'light' ? 'text-slate-500 hover:text-slate-800' : 'text-gray-400 hover:text-white'}`}>
                  {tab}
                  {selectedTab === tab && <motion.div layoutId="activeTab" className="absolute bottom-0 left-0 right-0 h-0.5 bg-emerald-500" />}
                  {['Горячие', 'Премиум'].includes(tab) && <span className="ml-2 text-xs px-2 py-0.5 bg-red-500 text-white rounded-full">New</span>}
                </button>
              ))}
            </div>

            <div className="flex justify-between items-center mb-6">
              <p className={`text-sm ${theme === 'light' ? 'text-slate-600' : 'text-gray-400'}`}>
                Найдено <span className="font-semibold text-emerald-600">{totalJobs}</span> вакансий
              </p>
            </div>

            <div className="space-y-4">
              <AnimatePresence>
                {isLoading ? (
                  <div className="flex justify-center py-20">
                    <motion.div animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: "linear" }} className="w-12 h-12 border-4 border-emerald-500 border-t-transparent rounded-full" />
                  </div>
                ) : filteredJobs.length === 0 ? (
                  <div className={`text-center py-16 ${theme === 'light' ? 'text-slate-500' : 'text-gray-400'}`}>Вакансии не найдены. Измените фильтры.</div>
                ) : (
                  filteredJobs.map((job, idx) => (
                    <motion.div key={job._id} layout initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: idx * 0.05 }}
                      onClick={() => handleDetailsClick(job._id)}
                      className={`group relative rounded-xl p-6 transition-all duration-300 hover:shadow-xl cursor-pointer ${theme === 'light'
                        ? 'bg-white/70 backdrop-blur-md border border-white/60 hover:border-emerald-500/30'
                        : 'bg-gray-800/70 backdrop-blur-md border border-gray-700 hover:border-emerald-600/40'
                      }`}>
                      {job.isHot && (
                        <div className="absolute -top-2 -right-2">
                          <span className="flex h-4 w-4">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-4 w-4 bg-red-500"></span>
                          </span>
                        </div>
                      )}

                      <div className="flex flex-col md:flex-row justify-between gap-6">
                        <div className="flex gap-4 flex-1">
                          <div className={`w-14 h-14 rounded-xl flex items-center justify-center text-xl font-bold shrink-0 ${theme === 'light' ? 'bg-gradient-to-br from-gray-100 to-gray-200 text-gray-500' : 'bg-gray-700 text-gray-400'}`}>
                            {job.company[0]}
                          </div>
                          <div className="flex-1">
                            <h3 className={`text-xl font-bold group-hover:text-emerald-600 transition ${theme === 'light' ? 'text-slate-800' : 'text-white'}`}>{job.title}</h3>
                            <p className={`font-medium mt-1 ${theme === 'light' ? 'text-slate-600' : 'text-gray-300'}`}>{job.company}</p>
                            <div className={`flex flex-wrap gap-3 text-sm mt-2 ${theme === 'light' ? 'text-slate-500' : 'text-gray-400'}`}>
                              <span className="flex items-center gap-1"><FaMapMarkerAlt className="text-xs" /> {job.location}</span>
                              <span className="text-emerald-600 font-medium bg-emerald-50 dark:bg-emerald-900/30 px-2 py-0.5 rounded">{job.salary}</span>
                            </div>
                            <p className={`text-sm mt-3 line-clamp-2 ${theme === 'light' ? 'text-slate-600' : 'text-gray-300'}`}>{job.description}</p>
                            <div className="flex flex-wrap gap-2 mt-4">
                              {job.tags.slice(0, 4).map(tag => (
                                <span key={tag} className={`text-xs px-2.5 py-1 rounded-md border ${theme === 'light' ? 'bg-gray-100/80 text-gray-600 border-gray-200' : 'bg-gray-700 text-gray-300 border-gray-600'}`}>{tag}</span>
                              ))}
                            </div>
                          </div>
                        </div>

                        <div className="flex flex-col justify-between items-end">
                          <span className={`text-xs ${theme === 'light' ? 'text-slate-400' : 'text-gray-500'}`}>{job.posted}</span>
                          <button onClick={(e) => handleApplyClick(job._id, e)}
                            className="mt-4 bg-slate-900 dark:bg-emerald-600 text-white px-5 py-2.5 rounded-full hover:bg-emerald-600 transition flex items-center gap-2 shadow-lg opacity-0 group-hover:opacity-100 translate-x-4 group-hover:translate-x-0 transition-all">
                            Откликнуться <FaArrowRight size={12} />
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  ))
                )}
              </AnimatePresence>
            </div>

            {totalPages > 1 && (
              <div className="flex justify-center items-center gap-3 mt-12">
                <button onClick={() => setCurrentPage(p => Math.max(p - 1, 1))} disabled={currentPage === 1}
                  className={`p-2 rounded-lg transition ${theme === 'light' ? 'hover:bg-white/50 disabled:opacity-50' : 'hover:bg-gray-800 disabled:opacity-40'}`}>
                  <FaChevronLeft />
                </button>
                {Array.from({ length: totalPages }, (_, i) => (
                  <button key={i + 1} onClick={() => setCurrentPage(i + 1)}
                    className={`w-10 h-10 rounded-lg transition ${currentPage === i + 1
                      ? 'bg-emerald-600 text-white'
                      : theme === 'light' ? 'hover:bg-white/50 text-slate-600' : 'hover:bg-gray-800 text-gray-400'
                    }`}>
                    {i + 1}
                  </button>
                ))}
                <button onClick={() => setCurrentPage(p => Math.min(p + 1, totalPages))} disabled={currentPage === totalPages}
                  className={`p-2 rounded-lg transition ${theme === 'light' ? 'hover:bg-white/50 disabled:opacity-50' : 'hover:bg-gray-800 disabled:opacity-40'}`}>
                  <FaChevronRight />
                </button>
              </div>
            )}
          </div>
        </div>
      </main>

      <AIAssistant />
    </div>
  );
}