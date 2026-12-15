"use client";
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaHome,
  FaStar,
  FaUserCircle,
  FaCalendarAlt,
  FaBriefcase,
  FaChartLine,
  FaQuoteLeft,
  FaBrain,
  FaExpand,
  FaCompress,
  FaClock,
} from "react-icons/fa";
import { useRouter } from "next/navigation";
import Link from "next/link";

const Sidebar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isFocusMode, setIsFocusMode] = useState(false);
  const [progress, setProgress] = useState(65);
  const [currentQuoteIndex, setCurrentQuoteIndex] = useState(0);
  const [focusStartTime, setFocusStartTime] = useState<number | null>(null);
  const [focusDuration, setFocusDuration] = useState(0);
  const [countdownTime, setCountdownTime] = useState(25 * 60); // Default 25-minute Pomodoro
  const [isCountdownActive, setCountdownActive] = useState(false);

  const router = useRouter();

  const motivationalQuotes = [
    "«Учись так, будто будешь жить вечно.» — Махатма Ганди",
    "«Знание — это сила.» — Фрэнсис Бэкон",
    "«Образование — это оружие, чья мощь зависит от того, кто его держит.» — Тейлор Мали",
    "«Никогда не поздно учиться.» — Латинская пословица",
  ];

  const productivityTips = [
    "Начните с небольшой задачи, чтобы войти в ритм.",
    "Сделайте глубокий вдох и разбейте задачу на части.",
    "Сосредоточьтесь на одной цели — многозадачность снижает эффективность.",
    "Почти полчаса! Сделайте короткий перерыв после сессии.",
    "Час фокуса — вы на высоте! Наградите себя после.",
  ];

  // Initialize focus mode and countdown from localStorage
  useEffect(() => {
    if (typeof window !== "undefined") {
      const savedFocusMode = localStorage.getItem("focusMode") === "true";
      setIsFocusMode(savedFocusMode);
      if (savedFocusMode) {
        const savedStartTime = localStorage.getItem("focusStartTime");
        const savedCountdown = localStorage.getItem("countdownTime");
        if (savedStartTime) {
          setFocusStartTime(parseInt(savedStartTime, 10));
        }
        if (savedCountdown) {
          setCountdownTime(parseInt(savedCountdown, 10));
          setCountdownActive(true);
        }
      }
    }
  }, []);

  // Persist focus mode and countdown
  useEffect(() => {
    if (typeof window !== "undefined") {
      localStorage.setItem("focusMode", isFocusMode.toString());
      if (isFocusMode && !focusStartTime) {
        const now = Date.now();
        setFocusStartTime(now);
        localStorage.setItem("focusStartTime", now.toString());
      } else if (!isFocusMode) {
        setFocusStartTime(null);
        setCountdownActive(false);
        setCountdownTime(25 * 60);
        localStorage.removeItem("focusStartTime");
        localStorage.removeItem("countdownTime");
        setFocusDuration(0);
      }
    }
  }, [isFocusMode, focusStartTime]);

  // Update focus duration and countdown
  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;
    if (isFocusMode && focusStartTime) {
      interval = setInterval(() => {
        setFocusDuration(Math.floor((Date.now() - focusStartTime) / 1000 / 60));
        if (isCountdownActive && countdownTime > 0) {
          setCountdownTime((prev) => {
            const newTime = prev - 1;
            if (typeof window !== "undefined") {
              localStorage.setItem("countdownTime", newTime.toString());
            }
            return newTime;
          });
        } else if (countdownTime <= 0) {
          setCountdownActive(false);
        }
      }, 1000);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isFocusMode, focusStartTime, isCountdownActive, countdownTime]);

  // Rotate motivational quotes
  useEffect(() => {
    const quoteInterval = setInterval(() => {
      setCurrentQuoteIndex((prev) => (prev + 1) % motivationalQuotes.length);
    }, 10000);
    return () => clearInterval(quoteInterval);
  }, []);

  const toggleSidebar = () => setIsOpen(!isOpen);
  const toggleFocusMode = () => setIsFocusMode(!isFocusMode);
  const incrementProgress = () => setProgress((prev) => Math.min(prev + 5, 100));
  const startCountdown = () => {
    setCountdownActive(true);
    setCountdownTime(25 * 60); // Reset to 25 minutes
    if (typeof window !== "undefined") {
      localStorage.setItem("countdownTime", (25 * 60).toString());
    }
  };

  const sidebarItems = [
    { icon: <FaHome size={22} />, label: "Домой", href: "/" },
    { icon: <FaStar size={22} />, label: "Избранное", href: "/favorites" },
    { icon: <FaUserCircle size={22} />, label: "Профиль", href: "/profile" },
    { icon: <FaCalendarAlt size={22} />, label: "Календарь", href: "/calendar" },
    { icon: <FaBriefcase size={22} />, label: "Карьерный трек", href: "/career" },
    { icon: <FaChartLine size={22} />, label: "Прогресс", href: "/progress" },
  ];

  const getProductivityTip = () => {
    if (focusDuration < 5) return productivityTips[0];
    if (focusDuration < 15) return productivityTips[1];
    if (focusDuration < 30) return productivityTips[2];
    if (focusDuration < 60) return productivityTips[3];
    return productivityTips[4];
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs < 10 ? "0" : ""}${secs}`;
  };

  return (
    <>
    <div className="fixed left-4 top-1/2 -translate-y-1/2 z-20">
      {/* Sidebar */}
      <motion.div
        className="bg-transparent backdrop-blur-xl border border-[#240046]/30 rounded-3xl shadow-lg shadow-[#240046]/40 flex flex-col h-auto py-3 items-center"
        initial={{ width: 64, x: -10 }}
        animate={{ width: isOpen ? 220 : 64, x: 0 }}
        transition={{ type: "spring", damping: 25, stiffness: 300 }}
      >
        <div className="flex flex-col flex-1 p-4 w-full">
          <nav className="flex-1">
            {sidebarItems.map((item, index) => (
              <Link href={item.href} key={index}>
                <motion.div
                  className={`flex items-center gap-2.5 p-2 rounded-lg hover:bg-[#240046]/40 transition-all cursor-pointer mb-1.5 ${isOpen ? "justify-start" : "justify-center"}`}
                  whileHover={{ scale: 1.05, x: 4, backgroundColor: "#a78bfa20" }}
                  whileTap={{ scale: 0.95 }}
                >
                  <motion.div
                    className="flex items-center justify-center text-[#a78bfa] w-5"
                    whileHover={{ rotate: 10, scale: 1.2 }}
                    transition={{ type: "spring", stiffness: 400, damping: 10 }}
                  >
                    {item.icon}
                  </motion.div>
                  {isOpen && <span className="text-sm text-gray-200">{item.label}</span>}
                </motion.div>
              </Link>
            ))}
          </nav>

          {isOpen && (
            <motion.div
              className="mt-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
            >
              <div className="text-gray-200">
                <div className="flex items-center justify-start gap-2 mb-2 cursor-pointer" onClick={incrementProgress}>
                  <FaChartLine className="text-[#a78bfa]" />
                  <span className="font-semibold">Прогресс обучения</span>
                </div>
                <div className="w-full bg-[#240046]/50 rounded-full h-2.5">
                  <motion.div
                    className="bg-gradient-to-r from-[#a78bfa] to-[#7c3aed] h-2.5 rounded-full"
                    initial={{ width: 0 }}
                    animate={{ width: `${progress}%` }}
                    transition={{ type: "spring", duration: 1, stiffness: 100 }}
                  />
                </div>
                <p className="text-sm text-gray-400 mt-1 text-left">{progress}% завершено</p>
              </div>
            </motion.div>
          )}

          {isOpen && (
            <motion.div
              className="mt-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              key={currentQuoteIndex}
            >
              <div className="text-gray-200">
                <div className="flex items-center justify-start gap-2 mb-2">
                  <FaQuoteLeft className="text-[#a78bfa]" />
                  <span className="font-semibold">Мотивация дня</span>
                </div>
                <motion.p
                  className="text-sm italic text-gray-400 text-left"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.5 }}
                >
                  {motivationalQuotes[currentQuoteIndex]}
                </motion.p>
              </div>
            </motion.div>
          )}

          <motion.button
            className={`mt-4 flex items-center gap-4 p-2.5 rounded-lg w-full transition-all ${isOpen ? "justify-start" : "justify-center"} ${isFocusMode ? "bg-[#a78bfa]/50" : "bg-[#240046]/50 hover:bg-[#240046]/40"}`}
            onClick={toggleFocusMode}
            whileHover={{ scale: 1.05, x: 5 }}
            whileTap={{ scale: 0.95 }}
          >
            <FaBrain className="text-[#a78bfa]" size={22} />
            {isOpen && (
              <span className="text-gray-200">
                {isFocusMode ? "Остановить" : "Начать фокусировку"}
              </span>
            )}
          </motion.button>

          <motion.button
            className={`mt-3 flex items-center gap-2 p-2 rounded-lg bg-[#240046]/40 hover:bg-[#240046]/30 text-white transition-all ${isOpen ? "justify-start" : "justify-center"}`}
            onClick={toggleSidebar}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            {isOpen ? <FaCompress size={18} /> : <FaExpand size={18} />}
            {isOpen && <span className="text-sm">Свернуть</span>}
          </motion.button>
        </div>
      </motion.div>

      {/* Focus Mode Overlay */}
      
      </div>

<AnimatePresence>
  {isFocusMode && (
    <motion.div
      className="fixed inset-0 bg-[#0a0015]/85 backdrop-blur-sm flex items-center justify-center z-[9999]"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6, ease: "easeInOut" }}
    >
      <motion.div
        className="bg-gradient-to-b from-[#1f0038] to-[#30004d] border border-[#a78bfa]/20 rounded-xl p-8 text-center max-w-xs w-full shadow-lg shadow-[#a78bfa]/10 relative overflow-hidden"
        initial={{ scale: 0.95, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.95, opacity: 0, y: 20 }}
        transition={{ type: "spring", stiffness: 300, damping: 22 }}
      >
        {/* Subtle background glow */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_center,#a78bfa05_0%,transparent_65%)] pointer-events-none" />
        
        <h2 className="text-2xl font-semibold text-gray-50 mb-5 tracking-wide bg-clip-text text-transparent bg-gradient-to-r from-[#a78bfa] to-[#c4b5fd]">
          Режим фокусировки
        </h2>
        
        <div className="flex items-center justify-center gap-2 mb-5">
          <FaClock className="text-[#a78bfa] opacity-85" size={28} />
          <span className="text-xl font-mono text-gray-50 tracking-wide">
            {formatTime(countdownTime)}
          </span>
        </div>
        
        <p className="text-gray-300 text-sm mb-6 leading-relaxed font-light px-2">
          {getProductivityTip()}
        </p>
        
        <div className="flex gap-3 justify-center">
          <motion.button
            className={`px-5 py-2 rounded-lg text-sm font-medium ${
              isCountdownActive
                ? "bg-[#a78bfa]/15 text-gray-400 cursor-not-allowed"
                : "bg-gradient-to-r from-[#a78bfa] to-[#7c3aed] text-white hover:from-[#a78bfa]/80 hover:to-[#7c3aed]/80"
            } transition-all shadow-md shadow-[#a78bfa]/10`}
            onClick={startCountdown}
            whileHover={{ scale: isCountdownActive ? 1 : 1.05, boxShadow: isCountdownActive ? "" : "0 4px 16px rgba(167, 139, 250, 0.2)" }}
            whileTap={{ scale: isCountdownActive ? 1 : 0.95 }}
            disabled={isCountdownActive}
          >
            Начать таймер
          </motion.button>
          
          <motion.button
            className="px-5 py-2 rounded-lg text-sm font-medium bg-[#30004d]/60 text-gray-100 hover:bg-[#30004d]/40 transition-all shadow-md shadow-[#30004d]/15 border border-[#a78bfa]/10"
            onClick={toggleFocusMode}
            whileHover={{ scale: 1.05, boxShadow: "0 4px 16px rgba(167, 139, 250, 0.15)" }}
            whileTap={{ scale: 0.95 }}
          >
            Выйти
          </motion.button>
        </div>
      </motion.div>
    </motion.div>
  )}
</AnimatePresence>
</>
    
  );
};

export default Sidebar;