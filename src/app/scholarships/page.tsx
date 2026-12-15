"use client";

import React, { useState, useEffect, useCallback, useMemo } from "react";
import { useRouter } from "next/navigation";
import dynamic from "next/dynamic";
import { FaSearch, FaUniversity, FaMoneyBillWave, FaChevronDown, FaChevronUp, FaCalculator, FaEnvelope, FaTelegram, FaCalendarAlt } from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";
import Particles from "react-particles";
import { loadSlim } from "tsparticles-slim";
import type { Container, Engine } from "tsparticles-engine";
import Tilt from "react-parallax-tilt";
import { universities } from "../university/data";
import "leaflet/dist/leaflet.css";

// Import Leaflet types
import L from "leaflet";

// Dynamic imports for react-leaflet
const MapContainer = dynamic(() => import("react-leaflet").then((mod) => mod.MapContainer), { ssr: false });
const TileLayer = dynamic(() => import("react-leaflet").then((mod) => mod.TileLayer), { ssr: false });
const Marker = dynamic(() => import("react-leaflet").then((mod) => mod.Marker), { ssr: false });
const Popup = dynamic(() => import("react-leaflet").then((mod) => mod.Popup), { ssr: false });

// Fix for default markers
L.Icon.Default.mergeOptions({
  iconRetinaUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png",
  iconUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png",
  shadowUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png",
});

interface GrantQuota {
  orphans: number;
  disabled: number;
  veterans: number;
  repatriates: number;
  multiChild: number;
  incompleteFam: number;
  disabledFam: number;
}

interface GrantData {
  code: string;
  name: string;
  total: number;
  full: number;
  short: number;
  quotas: GrantQuota;
}

interface GrantType {
  name: string;
  description: string;
  quotasKey: keyof GrantQuota | "total" | "full" | "short";
}

interface University {
  id: number;
  name: string;
  city: string;
  established: string;
  img: string;
  description: string;
  stats: {
    ranking: string;
    students: string;
    international: string;
    programs: string;
  };
  programs: {
    undergraduate: string[];
    graduate: string[];
  };
  languages: string[];
}

const grantData: GrantData[] = [
  { code: "B001", name: "Педагогика и психология", total: 358, full: 266, short: 30, quotas: { orphans: 4, disabled: 7, veterans: 1, repatriates: 14, multiChild: 18, incompleteFam: 11, disabledFam: 7 } },
  { code: "B002", name: "Дошкольное обучение и воспитание", total: 791, full: 355, short: 300, quotas: { orphans: 8, disabled: 16, veterans: 2, repatriates: 32, multiChild: 40, incompleteFam: 24, disabledFam: 16 } },
  { code: "B021", name: "Исполнительское искусство", total: 22, full: 18, short: 0, quotas: { orphans: 0, disabled: 0, veterans: 0, repatriates: 1, multiChild: 1, incompleteFam: 1, disabledFam: 0 } },
  { code: "B038", name: "Социология", total: 200, full: 156, short: 10, quotas: { orphans: 2, disabled: 4, veterans: 0, repatriates: 8, multiChild: 10, incompleteFam: 6, disabledFam: 4 } },
  { code: "B057", name: "Информационные технологии", total: 6106, full: 5500, short: 606, quotas: { orphans: 61, disabled: 122, veterans: 12, repatriates: 244, multiChild: 305, incompleteFam: 183, disabledFam: 122 } },
  { code: "B004", name: "Медицина", total: 500, full: 400, short: 50, quotas: { orphans: 5, disabled: 10, veterans: 1, repatriates: 20, multiChild: 25, incompleteFam: 15, disabledFam: 10 } },
  { code: "B005", name: "Инженерия", total: 800, full: 600, short: 100, quotas: { orphans: 8, disabled: 16, veterans: 2, repatriates: 32, multiChild: 40, incompleteFam: 24, disabledFam: 16 } },
];

const grantTypes: GrantType[] = [
  { name: "Гранты ЕНТ", description: "Государственные гранты на основе результатов ЕНТ.", quotasKey: "total" },
  { name: "Гранты КТ", description: "Стипендии для комплексного тестирования.", quotasKey: "full" },
  { name: "Академические стипендии", description: "За высокую успеваемость.", quotasKey: "multiChild" },
  { name: "Социальные стипендии", description: "Для уязвимых групп.", quotasKey: "disabled" },
];

const scholarshipStats = [
  { value: "77,000+", label: "Грантов в 2025" },
  { value: "15,000+", label: "Социальных стипендий" },
  { value: "90%", label: "Одобрений ЕНТ" },
  { value: "2,000+", label: "Академических стипендий" },
];

const deadlines = [
  { date: "2025-09-15", title: "Гранты ЕНТ: Подача заявок", description: "Последний день подачи на государственные гранты." },
  { date: "2025-10-01", title: "Гранты КТ: Регистрация", description: "Начало регистрации на комплексное тестирование." },
  { date: "2025-11-30", title: "Социальные стипендии: Дедлайн", description: "Крайний срок подачи на социальные стипендии." },
];

const applySteps = [
  { step: "Условия участия", description: "Проверьте требования: ЕНТ ≥ 65, документы, категории (сироты, многодетные и др.)." },
  { step: "Сбор документов", description: "Подготовьте паспорт, аттестат, справки, сертификаты ЕНТ/КТ." },
  { step: "Подача заявки", description: "Заполните форму на портале egov.kz или в вузе." },
  { step: "Результаты", description: "Ожидайте решения в течение 2–4 недель после дедлайна." },
];

const cityCoordinates: { [key: string]: [number, number] } = {
  Астана: [51.1694, 71.4491],
  Алматы: [43.2220, 76.8512],
  Караганда: [49.8047, 73.1094],
};

export default function ScholarshipsPage() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedPrograms, setSelectedPrograms] = useState<string[]>([]);
  const [selectedGrantTypes, setSelectedGrantTypes] = useState<string[]>([]);
  const [selectedLanguages, setSelectedLanguages] = useState<string[]>([]);
  const [showAllPrograms, setShowAllPrograms] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [universitiesPerPage] = useState(6);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedGrants, setSelectedGrants] = useState<string[]>([]);
  const [tuitionCost, setTuitionCost] = useState("");
  const [savings, setSavings] = useState<number | null>(null);
  const [email, setEmail] = useState("");
  const [notificationType, setNotificationType] = useState("email");


  const particlesInit = useCallback(async (engine: Engine) => {
    await loadSlim(engine);
  }, []);

  const toggleProgram = (program: string) => {
    setSelectedPrograms((prev) =>
      prev.includes(program) ? prev.filter((p) => p !== program) : [...prev, program]
    );
  };

  const toggleGrantType = (grantType: string) => {
    setSelectedGrantTypes((prev) =>
      prev.includes(grantType) ? prev.filter((t) => t !== grantType) : [...prev, grantType]
    );
  };

  const toggleLanguage = (lang: string) => {
    setSelectedLanguages((prev) =>
      prev.includes(lang) ? prev.filter((l) => l !== lang) : [...prev, lang]
    );
  };

  const toggleGrantSelection = (grantCode: string) => {
    setSelectedGrants((prev) =>
      prev.includes(grantCode)
        ? prev.filter((code) => code !== grantCode)
        : prev.length < 3
        ? [...prev, grantCode]
        : prev
    );
  };

  const calculateSavings = () => {
    const cost = parseFloat(tuitionCost);
    if (isNaN(cost)) {
      setSavings(null);
      return;
    }
    const averageGrant = 500000;
    setSavings(cost - averageGrant);
  };

  const handleDetailsClick = (universityId: number) => {
    router.push(`/scholarships/${universityId}`);
  };

  const allPrograms = useMemo(() => Array.from(new Set(universities.flatMap((u) => [...u.programs.undergraduate, ...u.programs.graduate]))), []);
  const visiblePrograms = allPrograms.slice(0, 5);
  const availableLanguages = ["English", "Kazakh", "Russian"];

  const filteredUniversities = useMemo(() => {
    return universities.filter((university) => {
      const matchesSearch =
        university.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        [...university.programs.undergraduate, ...university.programs.graduate].some((p) =>
          p.toLowerCase().includes(searchQuery.toLowerCase())
        );
      const matchesProgram =
        selectedPrograms.length === 0 ||
        selectedPrograms.some((p) => [...university.programs.undergraduate, ...university.programs.graduate].includes(p));
      const matchesGrantType =
        selectedGrantTypes.length === 0 || selectedGrantTypes.some((t) => grantTypes.some((gt) => gt.name === t));
      const matchesLanguage = selectedLanguages.length === 0 || selectedLanguages.some((lang) => university.languages.includes(lang));
      return matchesSearch && matchesProgram && matchesGrantType && matchesLanguage;
    });
  }, [searchQuery, selectedPrograms, selectedGrantTypes, selectedLanguages]);

  useEffect(() => {
    setTimeout(() => setIsLoading(false), 1000);
  }, []);

  const indexOfLastUniversity = currentPage * universitiesPerPage;
  const indexOfFirstUniversity = indexOfLastUniversity - universitiesPerPage;
  const currentUniversities = filteredUniversities.slice(indexOfFirstUniversity, indexOfLastUniversity);
  const totalPages = Math.ceil(filteredUniversities.length / universitiesPerPage);

  const paginate = (pageNumber: number) => setCurrentPage(pageNumber);
  const prevPage = () => setCurrentPage((prev) => Math.max(prev - 1, 1));
  const nextPage = () => setCurrentPage((prev) => Math.min(prev + 1, totalPages));

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 to-red-900 text-white font-sans">
      <style jsx global>{`
        @import url("https://fonts.googleapis.com/css2?family=Orbitron:wght@400;500;700&family=Poppins:wght@300;400;600&display=swap");
        body {
          font-family: "Poppins", sans-serif;
        }
        .glassmorphism {
          background: rgba(255, 255, 255, 0.05);
          backdrop-filter: blur(12px);
          border: 1px solid rgba(255, 255, 255, 0.1);
          box-shadow: 0 4px 16px rgba(0, 0, 0, 0.3);
        }
        .hover-scale {
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }
        .hover-scale:hover {
          transform: translateY(-6px) scale(1.02);
          box-shadow: 0 8px 24px rgba(255, 51, 102, 0.5);
        }
        .gradient-text {
          background: linear-gradient(90deg, #ff3366, #00ffcc, #ff66cc);
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
        }
        .gradient-bg {
          background: linear-gradient(135deg, #ff3366, #00ffcc, #b91c1c);
          animation: gradientShift 8s ease infinite;
        }
        @keyframes gradientShift {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        .custom-checkbox {
          accent-color: #00ffcc;
        }
        .custom-select {
          appearance: none;
          background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%2300ffcc'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M19 9l-7 7-7-7' /%3E%3C/svg%3E");
          background-size: 1.5em;
          background-position: calc(100% - 1.3em) center;
          background-repeat: no-repeat;
        }
        .leaflet-container {
          height: 600px;
          border-radius: 1rem;
          z-index: 10;
          background: rgba(0, 0, 0, 0.7);
          border: 1px solid rgba(255, 51, 102, 0.2);
        }
        .leaflet-popup-content-wrapper {
          background: rgba(0, 0, 0, 0.9);
          backdrop-filter: blur(8px);
          border: 1px solid rgba(255, 51, 102, 0.2);
          border-radius: 0.5rem;
          box-shadow: 0 4px 12px rgba(255, 51, 102, 0.3);
        }
        .leaflet-popup-tip {
          background: rgba(0, 0, 0, 0.9);
          border: 1px solid rgba(255, 51, 102, 0.2);
        }
        .section-container {
          margin-bottom: 4rem;
          padding: 2.5rem;
          border-radius: 2rem;
          position: relative;
          overflow: hidden;
        }
        .card {
          position: relative;
          overflow: hidden;
          transition: all 0.3s ease;
        }
        .card::before {
          content: "";
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: linear-gradient(135deg, rgba(255, 51, 102, 0.2), rgba(0, 255, 204, 0.2));
          opacity: 0;
          transition: opacity 0.3s ease;
        }
        .card:hover::before {
          opacity: 1;
        }
        .tooltip {
          position: relative;
        }
        .tooltip:hover::after {
          content: attr(data-tooltip);
          position: absolute;
          bottom: 100%;
          left: 50%;
          transform: translateX(-50%) translateY(-8px);
          background: rgba(0, 0, 0, 0.9);
          color: #00ffcc;
          padding: 8px 16px;
          border-radius: 8px;
          font-size: 14px;
          white-space: nowrap;
          z-index: 20;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.4);
          animation: tooltipFade 0.3s ease;
        }
        @keyframes tooltipFade {
          from { opacity: 0; transform: translateX(-50%) translateY(-12px); }
          to { opacity: 1; transform: translateX(-50%) translateY(-8px); }
        }
        .angled-divider {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          clip-path: polygon(0 0, 100% 15%, 100% 100%, 0 85%);
          background: linear-gradient(135deg, rgba(255, 51, 102, 0.3), rgba(0, 255, 204, 0.3));
          opacity: 0.5;
        }
        .floating-card {
          position: relative;
          z-index: 1;
        }
        .glow-border {
          position: relative;
        }
        .glow-border::after {
          content: "";
          position: absolute;
          top: -2px;
          left: -2px;
          right: -2px;
          bottom: -2px;
          border-radius: inherit;
          background: linear-gradient(45deg, #ff3366, #00ffcc);
          filter: blur(8px);
          opacity: 0;
          transition: opacity 0.3s ease;
          z-index: -1;
        }
        .glow-border:hover::after {
          opacity: 1;
        }
        .pulse-button {
          animation: pulse 2s infinite;
        }
        @keyframes pulse {
          0% { transform: scale(1); box-shadow: 0 0 0 0 rgba(255, 51, 102, 0.7); }
          70% { transform: scale(1.05); box-shadow: 0 0 0 10px rgba(255, 51, 102, 0); }
          100% { transform: scale(1); box-shadow: 0 0 0 0 rgba(255, 51, 102, 0); }
        }
      `}</style>

      <Particles
        id="tsparticles"
        init={particlesInit}
        options={{
          particles: {
            number: { value: 120, density: { enable: true, value_area: 800 } },
            color: { value: ["#FF3366", "#00FFCC", "#FF66CC"] },
            shape: { type: ["circle", "triangle", "star"], polygon: { sides: 5 } },
            opacity: { value: { min: 0.3, max: 0.7 }, random: true },
            size: { value: { min: 1, max: 4 }, random: true },
            links: { enable: true, distance: 120, color: "#00FFCC", opacity: 0.4, width: 1 },
            move: { enable: true, speed: 3, direction: "none", random: true, outModes: { default: "out" } },
          },
          interactivity: {
            events: { onHover: { enable: true, mode: "grab" }, onClick: { enable: true, mode: "push" } },
            modes: { grab: { distance: 250, links: { opacity: 0.8 } }, push: { quantity: 5 } },
          },
          background: { color: { value: "transparent" } },
        }}
        className="absolute inset-0 z-0"
      />

      <div className="fixed top-0 left-0 w-full z-[100] bg-gradient-to-b from-black/80 to-transparent">
        <header className="container mx-auto px-4 sm:px-6 py-4">
          <div className="flex items-center justify-between">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              className="flex items-center space-x-3"
            >
              <svg className="w-10 h-10 sm:w-12 sm:h-12" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 2L1 7L5 9.18V15.18L12 19L19 15.18V9.18L21 8L12 3L7 5.18V11H5V5.18L12 2Z" fill="#FF3366" />
                <path d="M12 7L8 9V12L12 14L16 12V9L12 7Z" fill="#00FFCC" />
              </svg>
              <h1 className="text-3xl sm:text-4xl font-bold gradient-text font-orbitron">ScholarshipHub</h1>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              className="relative"
            >
              <input
                type="text"
                placeholder="Поиск грантов, программ, вузов..."
                className="bg-black/50 backdrop-blur-lg pl-12 pr-4 py-3 rounded-full focus:outline-none focus:ring-2 focus:ring-[#00FFCC] w-72 sm:w-96 text-sm text-white placeholder-gray-400 transition-all duration-300 hover:bg-black/60 shadow-md glow-border"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <FaSearch className="w-5 h-5 absolute left-4 top-3.5 text-[#00FFCC]" />
            </motion.div>
          </div>
        </header>
      </div>

      <div className="container mx-auto px-4 sm:px-6 pt-28 pb-16 relative z-10">
        {/* Hero Section (Гранты 2025) */}
        <motion.section
          initial={{ opacity: 0, y: 50, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="section-container bg-gradient-to-br from-black/70 to-[#00FFCC]/20 glassmorphism text-center rounded-[2rem] mb-12 overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-[#FF3366]/10 to-[#00FFCC]/10 animate-[gradientShift_10s_ease_infinite]" />
          <motion.h1
            initial={{ scale: 0.8, opacity: 0, rotateX: -20 }}
            animate={{ scale: 1, opacity: 1, rotateX: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-5xl sm:text-6xl md:text-7xl font-bold gradient-text font-orbitron mb-6 relative z-10"
          >
            Гранты 2025
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-lg sm:text-xl text-gray-100 max-w-2xl mx-auto mb-8 relative z-10"
          >
            Откройте двери в будущее с грантами в топовых университетах Казахстана!
          </motion.p>
          <motion.button
            whileHover={{ scale: 1.1, boxShadow: "0 0 20px rgba(0,255,204,0.5)" }}
            whileTap={{ scale: 0.95 }}
            onClick={() => router.push("/apply")}
            className="bg-gradient-to-r from-[#FF3366] to-[#00FFCC] text-white px-10 py-4 rounded-full font-semibold text-lg font-orbitron shadow-lg pulse-button relative z-10"
          >
            Начать поиск
          </motion.button>
        </motion.section>

        {/* Statistics and How to Apply (Side by Side) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {/* Statistics Section (Ключевые цифры) */}
          <motion.section
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="section-container bg-black/60 glassmorphism rounded-[2rem] overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-[#FF3366]/10 to-[#00FFCC]/10 animate-[gradientShift_12s_ease_infinite]" />
            <motion.h2
              className="text-4xl font-bold gradient-text mb-10 font-orbitron relative z-10"
              initial={{ opacity: 0, y: -20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              Ключевые цифры
            </motion.h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 relative z-10">
              {scholarshipStats.map((stat, index) => (
                <Tilt tiltMaxAngleX={10} tiltMaxAngleY={10} scale={1.05} key={stat.label}>
                  <motion.div
                    initial={{ opacity: 0, y: 30, rotateY: -15 }}
                    whileInView={{ opacity: 1, y: 0, rotateY: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="card bg-black/50 glassmorphism p-6 rounded-[1.5rem] hover-scale relative floating-card glow-border"
                  >
                    <div className="angled-divider" />
                    <p className="text-3xl font-bold text-[#00FFCC] font-orbitron relative z-10">{stat.value}</p>
                    <p className="text-sm text-gray-100 mt-2 relative z-10">{stat.label}</p>
                  </motion.div>
                </Tilt>
              ))}
            </div>
          </motion.section>

          {/* How to Apply Guide (Как подать заявку) */}
          <motion.section
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="section-container bg-gradient-to-br from-black/60 to-[#00FFCC]/20 glassmorphism rounded-[2rem] overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-[#FF3366]/10 to-[#00FFCC]/10 animate-[gradientShift_10s_ease_infinite]" />
            <motion.h2
              className="text-4xl font-bold gradient-text mb-10 font-orbitron relative z-10"
              initial={{ opacity: 0, y: -20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              Как подать заявку
            </motion.h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 relative z-10">
              {applySteps.map((step, index) => (
                <Tilt tiltMaxAngleX={8} tiltMaxAngleY={8} scale={1.05} key={step.step}>
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95, rotateX: -10 }}
                    whileInView={{ opacity: 1, scale: 1, rotateX: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="card bg-black/50 glassmorphism p-6 rounded-[1.5rem] hover-scale relative floating-card glow-border tooltip"
                    data-tooltip={step.description}
                  >
                    <div className="angled-divider" />
                    <div className="flex items-center mb-4 relative z-10">
                      <motion.div
                        animate={{ scale: [1, 1.1, 1] }}
                        transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                        className="bg-[#00FFCC]/20 p-2 rounded-full mr-3"
                      >
                        <span className="text-[#00FFCC] font-bold font-orbitron">{index + 1}</span>
                      </motion.div>
                      <h3 className="text-lg font-semibold text-white font-orbitron">{step.step}</h3>
                    </div>
                    <p className="text-sm text-gray-100 relative z-10">{step.description}</p>
                  </motion.div>
                </Tilt>
              ))}
            </div>
          </motion.section>
        </div>

        {/* Deadlines and Calendar (Дедлайны и календарь) */}
        <motion.section
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="section-container bg-black/60 glassmorphism rounded-[2rem] overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-[#FF3366]/10 to-[#00FFCC]/10 animate-[gradientShift_10s_ease_infinite]" />
          <motion.h2
            className="text-4xl font-bold gradient-text text-center mb-10 font-orbitron relative z-10"
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            Дедлайны и календарь
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative z-10">
            {deadlines.map((deadline, index) => (
              <Tilt tiltMaxAngleX={8} tiltMaxAngleY={8} scale={1.05} key={deadline.title}>
                <motion.div
                  initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30, rotateY: index % 2 === 0 ? -15 : 15 }}
                  whileInView={{ opacity: 1, x: 0, rotateY: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="card bg-black/50 glassmorphism p-6 rounded-[1.5rem] hover-scale relative floating-card glow-border tooltip"
                  data-tooltip="Нажмите для деталей"
                >
                  <div className="angled-divider" />
                  <div className="flex items-center mb-4 relative z-10">
                    <motion.div
                      animate={{ scale: [1, 1.1, 1], rotate: [0, 360, 0] }}
                      transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                      className="bg-[#00FFCC]/20 p-2 rounded-full mr-3"
                    >
                      <FaCalendarAlt className="text-[#00FFCC] text-xl" />
                    </motion.div>
                    <h3 className="text-lg font-semibold text-white font-orbitron">{deadline.title}</h3>
                  </div>
                  <p className="text-sm text-gray-100 mb-2 relative z-10">{deadline.description}</p>
                  <p className="text-[#00FFCC] font-medium relative z-10 font-orbitron">
                    {new Date(deadline.date).toLocaleDateString("ru-RU", { day: "numeric", month: "long", year: "numeric" })}
                  </p>
                </motion.div>
              </Tilt>
            ))}
          </div>
        </motion.section>

        {/* Grant Comparison Table (Сравнение грантов) */}
<motion.section
  initial={{ opacity: 0, x: -50 }}
  whileInView={{ opacity: 1, x: 0 }}
  viewport={{ once: true }}
  transition={{ duration: 0.8 }}
  className="section-container bg-gradient-to-br from-black/70 to-[#00FFCC]/30 glassmorphism rounded-[2rem] overflow-hidden shadow-2xl"
>
  <div className="absolute inset-0 bg-gradient-to-r from-[#FF3366]/20 to-[#00FFCC]/20 animate-[gradientShift_15s_ease_infinite]" style={{ backgroundSize: "200% 200%" }} />
  <Particles
    id="grant-particles"
    init={particlesInit}
    options={{
      particles: {
        number: { value: 50, density: { enable: true, value_area: 800 } },
        color: { value: ["#FF3366", "#00FFCC", "#FF66CC"] },
        shape: { type: ["circle", "star"] },
        opacity: { value: { min: 0.4, max: 0.8 }, random: true },
        size: { value: { min: 2, max: 5 }, random: true },
        move: { enable: true, speed: 2, direction: "none", random: true, outModes: { default: "bounce" } },
      },
      interactivity: {
        events: { onHover: { enable: true, mode: "attract" } },
        modes: { attract: { distance: 200, duration: 0.4, speed: 1 } },
      },
      background: { color: { value: "transparent" } },
    }}
    className="absolute inset-0 z-0"
  />
  <motion.h2
    className="text-5xl font-extrabold gradient-text mb-12 font-orbitron relative z-10 text-center drop-shadow-lg"
    initial={{ opacity: 0, y: -30, scale: 0.9 }}
    whileInView={{ opacity: 1, y: 0, scale: 1 }}
    transition={{ duration: 0.7, type: "spring", stiffness: 120 }}
  >
    Сравнение грантов
  </motion.h2>
  <div className="mb-8 relative z-10 px-6">
    <h3 className="text-xl font-semibold text-white mb-6 font-orbitron text-center">Выберите до 3 грантов для сравнения</h3>
    <div className="flex flex-wrap gap-4 justify-center">
      {grantData.map((grant) => (
        <Tilt tiltMaxAngleX={15} tiltMaxAngleY={15} scale={1.05} key={grant.code}>
          <motion.button
            whileHover={{ scale: 1.1, boxShadow: "0 6px 18px rgba(0,255,204,0.6)", rotate: [0, -2, 2, 0] }}
            whileTap={{ scale: 0.9 }}
            transition={{ duration: 0.3 }}
            onClick={() => toggleGrantSelection(grant.code)}
            className={`px-6 py-3 rounded-full text-base font-medium font-orbitron transition-all glow-border tooltip ${
              selectedGrants.includes(grant.code)
                ? "bg-gradient-to-r from-[#FF3366] to-[#00FFCC] text-white"
                : "bg-white/20 text-gray-100 hover:bg-[#00FFCC]/30"
            }`}
            data-tooltip={grant.name}
          >
            {grant.name}
          </motion.button>
        </Tilt>
      ))}
    </div>
  </div>
  <div className="overflow-x-auto relative z-10 px-6 pb-6">
    <table className="w-full text-sm text-gray-100 rounded-lg overflow-hidden">
      <thead>
        <tr className="bg-black/50 border-b border-[#00FFCC]/30">
          <th className="py-4 px-4 text-left font-semibold font-orbitron">Грант</th>
          <th className="py-4 px-4 text-center font-semibold font-orbitron">Сумма (KZT)</th>
          <th className="py-4 px-4 text-center font-semibold font-orbitron">Срок</th>
          <th className="py-4 px-4 text-center font-semibold font-orbitron">Требования</th>
          <th className="py-4 px-4 text-center font-semibold font-orbitron">Квоты</th>
          <th className="py-4 px-4 text-center font-semibold font-orbitron">Доступность</th>
        </tr>
      </thead>
      <tbody>
        <AnimatePresence>
          {selectedGrants.map((code) => {
            const grant = grantData.find((g) => g.code === code);
            return grant ? (
              <motion.tr
                key={grant.code}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4 }}
                className="border-b border-[#00FFCC]/10 hover:bg-[#00FFCC]/20 transition-all"
              >
                <td className="py-4 px-4 font-orbitron text-[#00FFCC] font-medium">{grant.name}</td>
                <td className="py-4 px-4 text-center font-orbitron">{(grant.total * 1000).toLocaleString("ru-RU")}</td>
                <td className="py-4 px-4 text-center font-orbitron">{grant.short ? "1–2 года" : "4 года"}</td>
                <td className="py-4 px-4 text-center font-orbitron">{grant.code === "B057" ? "ЕНТ ≥ 80" : "ЕНТ ≥ 65"}</td>
                <td className="py-4 px-4 text-center font-orbitron">
                  <motion.div
                    className="flex flex-wrap justify-center gap-2"
                    initial={{ scale: 0.95 }}
                    whileHover={{ scale: 1.05 }}
                  >
                    {Object.entries(grant.quotas).map(([key, value]) => (
                      value > 0 && (
                        <span
                          key={key}
                          className="inline-block px-2 py-1 text-xs bg-[#FF3366]/30 rounded-full text-white tooltip"
                          data-tooltip={`${key}: ${value} мест`}
                        >
                          {value}
                        </span>
                      )
                    ))}
                  </motion.div>
                </td>
                <td className="py-4 px-4 text-center font-orbitron">
                  <motion.button
                    whileHover={{ scale: 1.1, boxShadow: "0 4px 12px rgba(255,51,102,0.5)" }}
                    whileTap={{ scale: 0.95 }}
                    className="px-4 py-2 bg-gradient-to-r from-[#FF3366] to-[#00FFCC] text-white rounded-full text-xs font-semibold font-orbitron shadow-md"
                    onClick={() => router.push(`/apply?grant=${grant.code}`)}
                  >
                    Подать заявку
                  </motion.button>
                </td>
              </motion.tr>
            ) : null;
          })}
        </AnimatePresence>
      </tbody>
    </table>
    {selectedGrants.length === 0 && (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center py-12"
      >
        <FaSearch className="text-[#FF3366] text-5xl mx-auto mb-4" />
        <p className="text-lg text-gray-200 font-orbitron">Выберите гранты для сравнения</p>
      </motion.div>
    )}
  </div>
  <motion.div
    className="relative z-10 px-6 pb-6 text-center"
    initial={{ opacity: 0 }}
    whileInView={{ opacity: 1 }}
    transition={{ duration: 0.5, delay: 0.3 }}
  >
    <motion.button
      whileHover={{ scale: 1.1, boxShadow: "0 6px 18px rgba(0,255,204,0.6)" }}
      whileTap={{ scale: 0.95 }}
      className="bg-gradient-to-r from-[#FF3366] to-[#00FFCC] text-white px-8 py-4 rounded-full font-semibold text-lg font-orbitron shadow-lg pulse-button"
      onClick={() => router.push("/apply")}
    >
      Подать заявку на грант
    </motion.button>
  </motion.div>
</motion.section>

        {/* Savings Calculator and Subscription (Side by Side) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {/* Savings Calculator (Калькулятор выгоды) */}
          <motion.section
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="section-container bg-black/60 glassmorphism rounded-[2rem] overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-[#FF3366]/10 to-[#00FFCC]/10 animate-[gradientShift_10s_ease_infinite]" />
            <motion.h2
              className="text-4xl font-bold gradient-text text-center mb-8 font-orbitron relative z-10"
              initial={{ opacity: 0, y: -20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              Калькулятор выгоды
            </motion.h2>
            <div className="space-y-5 relative z-10">
              <div>
                <label className="text-sm text-gray-100 mb-2 block font-medium font-orbitron">Стоимость обучения (KZT)</label>
                <motion.input
                  type="number"
                  value={tuitionCost}
                  onChange={(e) => setTuitionCost(e.target.value)}
                  placeholder="Введите стоимость"
                  className="w-full bg-black/70 backdrop-blur-lg rounded-full px-5 py-3 text-white border border-[#00FFCC]/20 focus:outline-none focus:ring-2 focus:ring-[#00FFCC] transition-all duration-300 glow-border"
                  whileFocus={{ scale: 1.02 }}
                />
              </div>
              <motion.button
                whileHover={{ scale: 1.05, boxShadow: "0 4px 12px rgba(0,255,204,0.5)" }}
                whileTap={{ scale: 0.95 }}
                onClick={calculateSavings}
                className="w-full bg-gradient-to-r from-[#FF3366] to-[#00FFCC] text-white py-3 rounded-full font-semibold text-sm font-orbitron shadow-lg pulse-button"
              >
                <FaCalculator className="inline mr-2" /> Рассчитать выгоду
              </motion.button>
              {savings !== null && (
                <motion.p
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center text-[#00FFCC] font-semibold text-lg font-orbitron"
                >
                  Экономия: {savings.toLocaleString("ru-RU")} KZT
                </motion.p>
              )}
            </div>
          </motion.section>

          {/* Subscription/Reminders (Подписка на уведомления) */}
          <motion.section
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="section-container bg-gradient-to-br from-black/60 to-[#00FFCC]/20 glassmorphism rounded-[2rem] overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-[#FF3366]/10 to-[#00FFCC]/10 animate-[gradientShift_10s_ease_infinite]" />
            <motion.h2
              className="text-4xl font-bold gradient-text mb-8 font-orbitron relative z-10"
              initial={{ opacity: 0, y: -20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              Подписка на уведомления
            </motion.h2>
            <div className="space-y-5 relative z-10">
              <div className="flex gap-4">
                <Tilt tiltMaxAngleX={5} tiltMaxAngleY={5} scale={1.05}>
                  <motion.button
                    whileHover={{ scale: 1.05, boxShadow: "0 4px 12px rgba(0,255,204,0.5)" }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setNotificationType("email")}
                    className={`flex-1 py-3 rounded-full font-medium font-orbitron transition-all glow-border ${
                      notificationType === "email"
                        ? "bg-gradient-to-r from-[#FF3366] to-[#00FFCC] text-white"
                        : "bg-white/10 text-gray-100 hover:bg-[#00FFCC]/20"
                    }`}
                  >
                    <FaEnvelope className="inline mr-2" /> Email
                  </motion.button>
                </Tilt>
                <Tilt tiltMaxAngleX={5} tiltMaxAngleY={5} scale={1.05}>
                  <motion.button
                    whileHover={{ scale: 1.05, boxShadow: "0 4px 12px rgba(0,255,204,0.5)" }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setNotificationType("telegram")}
                    className={`flex-1 py-3 rounded-full font-medium font-orbitron transition-all glow-border ${
                      notificationType === "telegram"
                        ? "bg-gradient-to-r from-[#FF3366] to-[#00FFCC] text-white"
                        : "bg-white/10 text-gray-100 hover:bg-[#00FFCC]/20"
                    }`}
                  >
                    <FaTelegram className="inline mr-2" /> Telegram
                  </motion.button>
                </Tilt>
              </div>
              <motion.input
                type="text"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={notificationType === "email" ? "Введите email" : "Введите Telegram ID"}
                className="w-full bg-black/70 backdrop-blur-lg rounded-full px-5 py-3 text-white border border-[#00FFCC]/20 focus:outline-none focus:ring-2 focus:ring-[#00FFCC] transition-all duration-300 glow-border"
                whileFocus={{ scale: 1.02 }}
              />
              <motion.button
                whileHover={{ scale: 1.05, boxShadow: "0 4px 12px rgba(0,255,204,0.5)" }}
                whileTap={{ scale: 0.95 }}
                className="w-full bg-gradient-to-r from-[#FF3366] to-[#00FFCC] text-white py-3 rounded-full font-semibold text-sm font-orbitron shadow-lg pulse-button"
              >
                Подписаться
              </motion.button>
            </div>
          </motion.section>
        </div>

        {/* Grants Map */}
        <motion.section
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="section-container bg-black/50 glassmorphism rounded-tl-[3rem] rounded-br-[3rem]"
        >
          <h2 className="text-4xl font-bold gradient-text text-center mb-10 font-orbitron">Карта университетов с грантами</h2>
          <div className="relative bg-black/60 rounded-2xl border border-[#FF3366]/20 overflow-hidden shadow-md">
            <MapContainer
              center={[48.0196, 66.9237]}
              zoom={5}
              minZoom={5}
              maxZoom={8}
              maxBounds={[
                [40.0, 46.0],
                [56.0, 88.0],
              ]}
              maxBoundsViscosity={1.0}
              className="leaflet-container z-10"
              scrollWheelZoom={true}
              dragging={true}
              zoomControl={false}
            >
              <TileLayer
                url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}.png"
                attribution='&copy; <a href="https://carto.com/attributions">CARTO</a>'
              />
              {universities.map(
                (university) =>
                  cityCoordinates[university.city] && (
                    <Marker
                      key={university.id}
                      position={cityCoordinates[university.city]}
                      eventHandlers={{
                        mouseover: (e) => e.target.openPopup(),
                        mouseout: (e) => e.target.closePopup(),
                      }}
                    >
                      <Popup>
                        <div className="p-3">
                          <h3 className="font-semibold text-white font-orbitron">{university.name}</h3>
                          <p className="text-sm text-gray-200">
                            {grantData.reduce((sum, g) => sum + g.total, 0).toLocaleString("ru-RU")} грантов
                          </p>
                          <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => router.push(`/scholarships/${university.id}`)}
                            className="mt-3 bg-gradient-to-r from-[#FF3366] to-[#B91C1C] text-white px-5 py-2 rounded-full text-sm font-semibold font-orbitron shadow-md"
                          >
                            Подробности
                          </motion.button>
                        </div>
                      </Popup>
                    </Marker>
                  )
              )}
            </MapContainer>
            <div className="absolute top-4 right-4 z-20">
              <motion.button
                whileHover={{ scale: 1.05, boxShadow: "0 4px 12px rgba(255,51,102,0.3)" }}
                whileTap={{ scale: 0.95 }}
                className="bg-gradient-to-r from-[#FF3366] to-[#B91C1C] text-white px-6 py-3 rounded-full text-sm font-semibold font-orbitron shadow-md"
                onClick={() => router.push("/universities")}
              >
                Все университеты
              </motion.button>
            </div>
          </div>
        </motion.section>

        {/* Universities Section */}
        <motion.section
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="section-container bg-black/50 glassmorphism rounded-tl-[3rem] rounded-br-[3rem]"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-9">
              <div className="flex justify-between items-center mb-8">
                <p className="text-sm text-gray-200 font-orbitron">
                  Найдено <span className="text-[#FF3366] font-semibold">{filteredUniversities.length}</span> университетов
                </p>
              </div>

              {isLoading && (
                <div className="flex justify-center items-center h-96">
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                    className="rounded-full h-16 w-16 border-t-2 border-b-2 border-[#FF3366] shadow-md"
                  ></motion.div>
                </div>
              )}

              <AnimatePresence>
                {!isLoading && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.5 }}
                    className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
                  >
                    {currentUniversities.map((university, index) => (
                      <motion.div
                        key={university.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: index * 0.1 }}
                        whileHover={{ scale: 1.03, boxShadow: "0 8px 16px rgba(255,51,102,0.3)" }}
                        className="card bg-black/40 glassmorphism rounded-tl-[2rem] rounded-br-[2rem] border border-[#FF3366]/20 hover-scale relative floating-card"
                        onClick={() => handleDetailsClick(university.id)}
                      >
                        <div className="angled-divider" />
                        <div className="p-8 relative z-10">
                          <div className="flex items-center mb-5">
                            <div className="bg-gradient-to-br from-[#FF3366]/20 to-[#B91C1C]/20 p-4 rounded-xl mr-3">
                              <FaUniversity className="text-[#FF3366] text-2xl" />
                            </div>
                            <h3 className="text-xl font-semibold text-white font-orbitron">{university.name}</h3>
                          </div>
                          <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={(e) => {
                              e.stopPropagation();
                              handleDetailsClick(university.id);
                            }}
                            className="w-full bg-gradient-to-r from-[#FF3366] to-[#B91C1C] text-white px-6 py-3 rounded-full font-semibold text-sm font-orbitron shadow-md"
                          >
                            Подать заявку
                          </motion.button>
                        </div>
                      </motion.div>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>

              {filteredUniversities.length > 0 && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.5, duration: 0.5 }}
                  className="mt-12 flex flex-col items-center"
                >
                  <nav className="flex items-center space-x-2 bg-black/30 backdrop-blur-lg rounded-full px-4 py-2 border border-[#FF3366]/20">
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={prevPage}
                      disabled={currentPage === 1}
                      className={`px-3 py-2 rounded-full transition font-orbitron ${
                        currentPage === 1 ? "text-gray-600 cursor-not-allowed" : "text-gray-200 hover:bg-[#FF3366]/20"
                      }`}
                    >
                      ←
                    </motion.button>
                    {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                      let pageNumber;
                      if (totalPages <= 5) {
                        pageNumber = i + 1;
                      } else if (currentPage <= 3) {
                        pageNumber = i + 1;
                      } else if (currentPage >= totalPages - 2) {
                        pageNumber = totalPages - 4 + i;
                      } else {
                        pageNumber = currentPage - 2 + i;
                      }
                      return (
                        <motion.button
                          key={pageNumber}
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                          onClick={() => paginate(pageNumber)}
                          className={`w-10 h-10 rounded-full transition font-orbitron ${
                            currentPage === pageNumber
                              ? "bg-gradient-to-r from-[#FF3366] to-[#B91C1C] text-white font-semibold"
                              : "text-gray-200 hover:bg-[#FF3366]/20"
                          }`}
                        >
                          {pageNumber}
                        </motion.button>
                      );
                    })}
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={nextPage}
                      disabled={currentPage === totalPages}
                      className={`px-3 py-2 rounded-full transition font-orbitron ${
                        currentPage === totalPages ? "text-gray-600 cursor-not-allowed" : "text-gray-200 hover:bg-[#FF3366]/20"
                      }`}
                    >
                      →
                    </motion.button>
                  </nav>
                  <p className="text-sm text-gray-400 mt-4 font-orbitron">
                    Страница {currentPage} из {totalPages}
                  </p>
                </motion.div>
              )}

              {!isLoading && filteredUniversities.length === 0 && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-24 bg-black/40 glassmorphism rounded-tl-[2rem] rounded-br-[2rem] border border-[#FF3366]/20"
                >
                  <div className="mx-auto h-32 w-32 bg-gradient-to-r from-[#FF3366]/20 to-[#B91C1C]/20 rounded-full flex items-center justify-center mb-6 border border-[#FF3366]/10">
                    <FaSearch className="text-[#FF3366] text-5xl" />
                  </div>
                  <h3 className="text-2xl font-semibold text-white mb-3 font-orbitron">Университеты не найдены</h3>
                  <p className="text-gray-200 max-w-md mx-auto mb-6">
                    {searchQuery ? `По запросу "${searchQuery}" ничего не найдено.` : "Попробуйте изменить фильтры поиска."}
                  </p>
                  {searchQuery && (
                    <motion.button
                      whileHover={{ scale: 1.05, boxShadow: "0 6px 12px rgba(255,51,102,0.3)" }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => setSearchQuery("")}
                      className="px-6 py-3 bg-white/10 text-[#FF3366] rounded-full border border-[#FF3366]/20 hover:bg-[#FF3366]/20 transition font-orbitron"
                    >
                      Сбросить поиск
                    </motion.button>
                  )}
                </motion.div>
              )}
            </div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="lg:col-span-3"
            >
              <div className="bg-black/40 backdrop-blur-lg glassmorphism rounded-tl-[2rem] rounded-br-[2rem] p-8 sticky top-32 overflow-y-auto max-h-[calc(100vh-8rem)]">
                <div className="space-y-8">
                  <div>
                    <h3 className="text-xl font-semibold text-white mb-4 font-orbitron">Программы</h3>
                    <div className="space-y-4">
                      {visiblePrograms.map((program) => (
                        <label key={program} className="flex items-center space-x-3">
                          <input
                            type="checkbox"
                            className="rounded h-5 w-5 text-[#FF3366] focus:ring-[#FF3366] border-[#FF3366]/20 bg-black/50 custom-checkbox"
                            checked={selectedPrograms.includes(program)}
                            onChange={() => toggleProgram(program)}
                          />
                          <span className="text-sm text-gray-200">{program}</span>
                        </label>
                      ))}
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        onClick={() => setShowAllPrograms(!showAllPrograms)}
                        className="flex items-center text-sm text-[#FF3366] hover:text-white mt-4 transition font-orbitron"
                      >
                        Все программы {showAllPrograms ? <FaChevronUp className="ml-2" /> : <FaChevronDown className="ml-2" />}
                      </motion.button>
                      <AnimatePresence>
                        {showAllPrograms && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.3 }}
                            className="bg-black/50 backdrop-blur-lg border border-[#FF3366]/20 rounded-2xl p-6 mt-2 max-h-80 overflow-y-auto shadow-md"
                          >
                            <div className="space-y-4">
                              {allPrograms.map((program) => (
                                <label key={program} className="flex items-center space-x-3">
                                  <input
                                    type="checkbox"
                                    className="rounded h-5 w-5 text-[#FF3366] focus:ring-[#FF3366] border-[#FF3366]/20 bg-black/50 custom-checkbox"
                                    checked={selectedPrograms.includes(program)}
                                    onChange={() => toggleProgram(program)}
                                  />
                                  <span className="text-sm text-gray-200">{program}</span>
                                </label>
                              ))}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold text-white mb-4 font-orbitron">Типы грантов</h3>
                    <div className="space-y-4">
                      {grantTypes.map((type) => (
                        <label key={type.name} className="flex items-center space-x-3">
                          <input
                            type="checkbox"
                            className="rounded h-5 w-5 text-[#FF3366] focus:ring-[#FF3366] border-[#FF3366]/20 bg-black/50 custom-checkbox"
                            checked={selectedGrantTypes.includes(type.name)}
                            onChange={() => toggleGrantType(type.name)}
                          />
                          <span className="text-sm text-gray-200">{type.name}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold text-white mb-4 font-orbitron">Языки обучения</h3>
                    <div className="space-y-4">
                      {availableLanguages.map((lang) => (
                        <label key={lang} className="flex items-center space-x-3">
                          <input
                            type="checkbox"
                            className="rounded h-5 w-5 text-[#FF3366] focus:ring-[#FF3366] border-[#FF3366]/20 bg-black/50 custom-checkbox"
                            checked={selectedLanguages.includes(lang)}
                            onChange={() => toggleLanguage(lang)}
                          />
                          <span className="text-sm text-gray-200">{lang}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  <motion.button
                    whileHover={{ scale: 1.05, boxShadow: "0 4px 12px rgba(255,51,102,0.3)" }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => {
                      setSelectedPrograms([]);
                      setSelectedGrantTypes([]);
                      setSelectedLanguages([]);
                      setSearchQuery("");
                    }}
                    className="w-full bg-gradient-to-r from-[#FF3366] to-[#B91C1C] text-white py-3 rounded-full font-semibold text-sm font-orbitron shadow-md"
                  >
                    Сбросить фильтры
                  </motion.button>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.section>

        {/* Call-to-Action Section */}
        <motion.section
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="section-container bg-black/50 glassmorphism text-center rounded-tl-[3rem] rounded-br-[3rem]"
        >
          <h2 className="text-4xl sm:text-5xl font-bold gradient-text mb-6 font-orbitron">Начните свое будущее</h2>
          <p className="text-lg text-gray-200 max-w-2xl mx-auto mb-8">
            Подайте заявку на гранты и откройте новые возможности в ведущих университетах Казахстана.
          </p>
          <motion.button
            whileHover={{ scale: 1.1, boxShadow: "0 0 20px rgba(255,51,102,0.3)" }}
            whileTap={{ scale: 0.95 }}
            onClick={() => router.push("/apply")}
            className="bg-gradient-to-r from-[#FF3366] to-[#B91C1C] text-white px-10 py-4 rounded-full font-semibold text-lg font-orbitron shadow-md"
          >
            Подать заявку сейчас
          </motion.button>
        </motion.section>
      </div>
    </div>
  );
}