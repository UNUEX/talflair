//id/universityclient
"use client";

import Image from 'next/image';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import React, { useState, useEffect, useRef } from 'react';
import { MapPin, Users, Award, BookOpen, Globe, Building, ChevronDown } from 'lucide-react';
import AIAssistant from "@/components/ai-assistant";
import Sidebar from "@/components/sidebar";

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
}

interface UniversityClientProps {
  university: University;
}

export default function UniversityClient({ university }: UniversityClientProps) {
  const [activeSection, setActiveSection] = useState('overview');
  const [isHeaderScrolled, setIsHeaderScrolled] = useState(false);
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollY } = useScroll();
  const heroOpacity = useTransform(scrollY, [0, 300], [1, 0]);
  const heroScale = useTransform(scrollY, [0, 300], [1, 0.9]);

  useEffect(() => {
    const handleScroll = () => {
      setIsHeaderScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const sections = [
    { id: 'overview', label: 'Overview', icon: Globe },
    { id: 'programs', label: 'Programs', icon: BookOpen },
    { id: 'campus', label: 'Campus', icon: Building },
    { id: 'admissions', label: 'Admissions', icon: Users },
    { id: 'partnerships', label: 'Partnerships', icon: Award },
  ];

  // Упрощенные варианты без проблем с типами
  const sectionAnimation = {
    initial: { opacity: 0, y: 50 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -50 },
    transition: { duration: 0.8 }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900 text-white font-sans">
       <Sidebar />
      {/* Hero Section with Scroll-Driven Animations */}
      <section ref={heroRef} className="relative h-screen w-full overflow-hidden">
        <motion.div
          style={{ opacity: heroOpacity, scale: heroScale }}
          className="absolute inset-0 -z-10"
        >
          <Image
            src={university.img}
            alt={university.name}
            layout="fill"
            objectFit="cover"
            className="brightness-50 transition-transform duration-1000"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-gray-900/50 to-gray-900/80"></div>
        </motion.div>
        <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6">
          <motion.h1
            initial={{ opacity: 0, y: 100 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            className="text-5xl sm:text-7xl lg:text-9xl font-extrabold tracking-tight uppercase bg-clip-text text-transparent bg-gradient-to-r from-red-500 to-pink-500 drop-shadow-2xl"
          >
            {university.name}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.3, ease: "easeOut" }}
            className="text-lg sm:text-2xl lg:text-3xl mt-6 max-w-4xl font-light text-gray-300"
          >
            {university.description}
          </motion.p>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 1 }}
            className="mt-10 flex flex-wrap justify-center gap-6"
          >
            <motion.button
              whileHover={{ scale: 1.1, boxShadow: '0 0 30px rgba(239, 68, 68, 0.5)' }}
              whileTap={{ scale: 0.95 }}
              className="bg-red-600/80 backdrop-blur-md text-white px-10 py-4 rounded-full text-lg font-semibold hover:bg-red-700/90 transition-all shadow-lg"
            >
              Apply Now
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.1, boxShadow: '0 0 30px rgba(239, 68, 68, 0.5)' }}
              whileTap={{ scale: 0.95 }}
              className="bg-transparent border-2 border-red-500 text-red-500 px-10 py-4 rounded-full text-lg font-semibold hover:bg-red-500/20 hover:text-white transition-all"
            >
              Virtual Tour
            </motion.button>
          </motion.div>
          <motion.div
            animate={{ y: [0, 20, 0] }}
            transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
            className="absolute bottom-10"
          >
            <ChevronDown className="w-10 h-10 text-red-500" />
          </motion.div>
        </div>
      </section>

      {/* Floating Navigation Bar */}
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: isHeaderScrolled ? 0 : -100 }}
        transition={{ duration: 0.5 }}
        className="fixed top-0 left-0 right-0 z-50 bg-gray-900/80 backdrop-blur-lg shadow-xl border-b border-red-500/30"
      >
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-center gap-4 sm:gap-8">
          {sections.map((section) => (
            <motion.button
              key={section.id}
              onClick={() => setActiveSection(section.id)}
              whileHover={{ scale: 1.1 }}
              className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm sm:text-lg font-medium transition-all ${
                activeSection === section.id
                  ? 'bg-red-600/80 text-white'
                  : 'text-gray-300 hover:text-red-500 hover:bg-gray-800/50'
              }`}
            >
              <section.icon className="w-5 h-5" />
              {section.label}
            </motion.button>
          ))}
        </div>
      </motion.nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto py-24 px-6 space-y-32">
        <AnimatePresence mode="wait">
          {activeSection === 'overview' && (
            <motion.section
              key="overview"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -50 }}
              transition={{ duration: 0.8 }}
              className="space-y-16"
            >
              <motion.h2
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.1 }}
                className="text-5xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-red-500 to-pink-500"
              >
                Discover {university.name}
              </motion.h2>
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="grid grid-cols-1 lg:grid-cols-2 gap-12"
              >
                <div className="space-y-8">
                  <p className="text-xl text-gray-300 leading-relaxed">
                    {university.description}
                  </p>
                  <div className="bg-gray-800/50 backdrop-blur-md p-8 rounded-3xl border border-red-500/30 shadow-2xl">
                    <h3 className="text-3xl font-semibold text-red-500 mb-6">Key Facts</h3>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <li className="flex items-center gap-4">
                        <MapPin className="w-8 h-8 text-red-500" />
                        <span className="text-gray-300">
                          <strong>Location:</strong> {university.city}, Est. {university.established}
                        </span>
                      </li>
                      <li className="flex items-center gap-4">
                        <Users className="w-8 h-8 text-red-500" />
                        <span className="text-gray-300">
                          <strong>Students:</strong> {university.stats.students}
                        </span>
                      </li>
                      <li className="flex items-center gap-4">
                        <Award className="w-8 h-8 text-red-500" />
                        <span className="text-gray-300">
                          <strong>Ranking:</strong> {university.stats.ranking}
                        </span>
                      </li>
                      <li className="flex items-center gap-4">
                        <Globe className="w-8 h-8 text-red-500" />
                        <span className="text-gray-300">
                          <strong>International:</strong> {university.stats.international}
                        </span>
                      </li>
                    </ul>
                  </div>
                </div>
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.3 }}
                  whileHover={{ scale: 1.05 }}
                  className="relative rounded-3xl overflow-hidden shadow-2xl group"
                >
                  <Image
                    src={university.img}
                    alt="Campus"
                    width={800}
                    height={600}
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-gray-900/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                    <p className="text-xl text-white font-semibold">Explore Our Campus</p>
                  </div>
                </motion.div>
              </motion.div>
              {/* Additional Information Blocks */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="grid grid-cols-1 md:grid-cols-2 gap-12"
              >
                <div className="bg-gray-800/50 backdrop-blur-md p-8 rounded-3xl border border-red-500/30 shadow-2xl">
                  <h3 className="text-3xl font-semibold text-red-500 mb-6">History & Mission</h3>
                  <p className="text-gray-300 leading-relaxed">
                    Placeholder for detailed history and mission statement of the university.
                  </p>
                </div>
                <div className="bg-gray-800/50 backdrop-blur-md p-8 rounded-3xl border border-red-500/30 shadow-2xl">
                  <h3 className="text-3xl font-semibold text-red-500 mb-6">Faculty & Research</h3>
                  <p className="text-gray-300 leading-relaxed">
                    Placeholder for information about faculty expertise and research initiatives.
                  </p>
                </div>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.5 }}
                className="bg-gray-800/50 backdrop-blur-md p-8 rounded-3xl border border-red-500/30 shadow-2xl"
              >
                <h3 className="text-3xl font-semibold text-red-500 mb-6">Community & Impact</h3>
                <p className="text-gray-300 leading-relaxed">
                  Placeholder for details about the university's community engagement and societal impact.
                </p>
              </motion.div>
            </motion.section>
          )}

          {activeSection === 'programs' && (
            <motion.section
              key="programs"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -50 }}
              transition={{ duration: 0.8 }}
              className="space-y-16"
            >
              <motion.h2
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.1 }}
                className="text-5xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-red-500 to-pink-500"
              >
                Academic Programs
              </motion.h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                  className="bg-gray-800/50 backdrop-blur-md p-8 rounded-3xl border border-red-500/30 shadow-2xl"
                >
                  <h3 className="text-3xl font-semibold text-red-500 mb-6">Undergraduate Programs</h3>
                  <ul className="space-y-4">
                    {university.programs.undergraduate.map((prog, i) => (
                      <motion.li
                        key={i}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5, delay: 0.1 * i }}
                        whileHover={{ x: 10 }}
                        className="flex items-center gap-4 text-gray-300 hover:text-red-400 transition-all cursor-pointer"
                      >
                        <span className="w-3 h-3 bg-red-500 rounded-full"></span>
                        {prog}
                      </motion.li>
                    ))}
                  </ul>
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.3 }}
                  className="bg-gray-800/50 backdrop-blur-md p-8 rounded-3xl border border-red-500/30 shadow-2xl"
                >
                  <h3 className="text-3xl font-semibold text-red-500 mb-6">Graduate Programs</h3>
                  <ul className="space-y-4">
                    {university.programs.graduate.map((prog, i) => (
                      <motion.li
                        key={i}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5, delay: 0.1 * i }}
                        whileHover={{ x: 10 }}
                        className="flex items-center gap-4 text-gray-300 hover:text-red-400 transition-all cursor-pointer"
                      >
                        <span className="w-3 h-3 bg-red-500 rounded-full"></span>
                        {prog}
                      </motion.li>
                    ))}
                  </ul>
                </motion.div>
              </div>
            </motion.section>
          )}

          {activeSection === 'campus' && (
            <motion.section
              key="campus"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -50 }}
              transition={{ duration: 0.8 }}
              className="space-y-16"
            >
              <motion.h2
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.1 }}
                className="text-5xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-red-500 to-pink-500"
              >
                Campus Life
              </motion.h2>
              <motion.p
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="text-xl text-gray-300 text-center max-w-4xl mx-auto"
              >
                Immerse yourself in a vibrant community with state-of-the-art facilities, diverse student clubs, and unforgettable events. <br />
                <em>(Interactive 3D campus tour integration ready for 2025)</em>
              </motion.p>
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="grid grid-cols-1 sm:grid-cols-3 gap-8"
              >
                {['Modern Facilities', 'Student Clubs', 'Annual Events'].map((item, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.1 * i }}
                    whileHover={{ scale: 1.05, rotate: 2 }}
                    className="bg-gray-800/50 backdrop-blur-md p-6 rounded-3xl border border-red-500/30 shadow-xl text-center"
                  >
                    <h4 className="text-xl font-semibold text-red-500 mb-2">{item}</h4>
                    <p className="text-gray-400">Discover {item.toLowerCase()} designed to enhance your university experience.</p>
                  </motion.div>
                ))}
              </motion.div>
            </motion.section>
          )}

          {activeSection === 'admissions' && (
            <motion.section
              key="admissions"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -50 }}
              transition={{ duration: 0.8 }}
              className="space-y-16"
            >
              <motion.h2
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.1 }}
                className="text-5xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-red-500 to-pink-500"
              >
                Admissions & Scholarships
              </motion.h2>
              <motion.p
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="text-xl text-gray-300 text-center max-w-4xl mx-auto"
              >
                Join our community through a streamlined admission process. Explore scholarships and financial aid options to support your journey. <br />
                <em>(Interactive application tracker integration ready for 2025)</em>
              </motion.p>
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="bg-gray-800/50 backdrop-blur-md p-8 rounded-3xl border border-red-500/30 shadow-2xl"
              >
                <h3 className="text-3xl font-semibold text-red-500 mb-6">How to Apply</h3>
                <ul className="space-y-4 text-gray-300">
                  <li className="flex items-start gap-4">
                    <span className="w-3 h-3 bg-red-500 rounded-full mt-1">-</span>
                    <span>Submit your application via our online portal.</span>
                  </li>
                  <li className="flex items-start gap-4">
                    <span className="w-3 h-3 bg-red-500 rounded-full mt-1"></span>
                    <span>Provide academic transcripts and standardized test scores (e.g., ENT/EST).</span>
                  </li>
                  <li className="flex items-start gap-4">
                    <span className="w-3 h-3 bg-red-500 rounded-full mt-1"></span>
                    <span>Include a motivation letter and recommendation letters (if required).</span>
                  </li>
                </ul>
              </motion.div>
            </motion.section>
          )}

          {activeSection === 'partnerships' && (
            <motion.section
              key="partnerships"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -50 }}
              transition={{ duration: 0.8 }}
              className="space-y-16"
            >
              <motion.h2
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.1 }}
                className="text-5xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-red-500 to-pink-500"
              >
                Partnerships & Internships
              </motion.h2>
              <motion.p
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="text-xl text-gray-300 text-center max-w-4xl mx-auto"
              >
                Collaborate with global industry leaders and research institutions. Unlock internship opportunities and cutting-edge projects. <br />
                <em>(Interactive partnership map integration ready for 2025)</em>
              </motion.p>
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-8"
              >
                {['Company A', 'Company B', 'Company C', 'Company D'].map((partner, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, delay: 0.1 * i }}
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    className="bg-gray-800/50 backdrop-blur-md p-6 rounded-3xl border border-red-500/30 shadow-xl text-center text-red-500 font-semibold"
                  >
                    {partner}
                  </motion.div>
                ))}
              </motion.div>
            </motion.section>
          )}
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className="bg-gray-900/80 backdrop-blur-md py-16 text-center border-t border-red-500/30">
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-lg text-gray-300">&copy; 2025 {university.name}. All rights reserved.</p>
          <div className="mt-6 flex justify-center gap-8 text-gray-400">
            <a href="#" className="hover:text-red-500 transition">Privacy Policy</a>
            <a href="#" className="hover:text-red-500 transition">Terms of Service</a>
            <a href="#" className="hover:text-red-500 transition">Contact Us</a>
          </div>
        </div>
      </footer>
       <AIAssistant />
    </div>
  );
}