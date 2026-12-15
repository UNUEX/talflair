// app/page.tsx
'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform, useInView, AnimatePresence, useSpring, useMotionValue } from 'framer-motion';
import { useRouter } from "next/navigation";
import { useTranslation } from 'react-i18next';
import AIAssistant from "@/components/ai-assistant";
import Sidebar from "@/components/sidebar";
import CircularMenu from "@/components/main/circular-menu";
import Hero from '@/components/main/hero';
import VideoHeroSection from '@/components/main/video-hero-section';
import DirectionsSection from '@/components/main/directions-section';
import GallerySection from '@/components/main/gallery-section';
import UniversitiesSection from '@/components/main/universities-section';
import EcosystemSection from '@/components/main/ecosystem-section';
import PathSection from '@/components/main/path-section';
import ModulesSection from '@/components/main/modules-section';
import FAQSection from '@/components/main/faq-section';
import FutureSection from '@/components/main/future-section';

export default function AIPage() {
  const [activeTab, setActiveTab] = useState('machine-learning');
  const [contentState, setContentState] = useState({
    directions: { opacity: 0, translateY: 50, scale: 0.95 },
    stats: { opacity: 0, translateY: 50, scale: 0.95 }
  });
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [universityIndex, setUniversityIndex] = useState(0);
  const [galleryIndex, setGalleryIndex] = useState(0);
  const [isMounted, setIsMounted] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();
  const [index, setIndex] = useState(0);
  const heroRef = useRef<HTMLDivElement>(null);
  const directionsRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const futureRef = useRef<HTMLDivElement>(null);
  const ecosystemRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<HTMLDivElement>(null);
  const universitiesRef = useRef<HTMLDivElement>(null);
  const [valuePropIndex, setValuePropIndex] = useState(0);
  const [selectedImage, setSelectedImage] = useState("/img/aut3.png");
  const { t } = useTranslation('common');

  const valuePropositions = [
    "AI-driven university recommendations for students",
    "Seamless collaboration tools for universities",
    "Connect with top talent for companies",
  ];

  const prevSlide = () => {
    setIndex((prev) => (prev === 0 ? 4 : prev - 1));
  };
  
  const nextSlide = () => {
    setIndex((prev) => (prev === 4 ? 0 : prev + 1));
  };

  useEffect(() => {
    const interval = setInterval(nextSlide, 5000);
    return () => clearInterval(interval);
  }, []);

  let directionsY = useMotionValue(0);
  let directionsOpacity = useMotionValue(1);

  useEffect(() => {
    if (!directionsRef.current) return;
  }, []);

  const nextUniversitySlide = () => {
    setUniversityIndex((prev) => (prev === 2 ? 0 : prev + 1));
  };

  const prevUniversitySlide = () => {
    setUniversityIndex((prev) => (prev === 0 ? 2 : prev - 1));
  };

  const nextGallerySlide = () => {
    setGalleryIndex((prev) => (prev === 4 ? 0 : prev + 1));
  };

  const prevGallerySlide = () => {
    setGalleryIndex((prev) => (prev === 0 ? 4 : prev - 1));
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsMounted(true);
      setIsLoading(false);
    }, 2500);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!isMounted) return;

    const interval = setInterval(() => {
      setUniversityIndex(prev => (prev === 2 ? 0 : prev + 1));
    }, 5000);
    
    return () => clearInterval(interval);
  }, [isMounted]);

  useEffect(() => {
    if (!isMounted) return;

    const handleScroll = () => {
      const directionsElement = directionsRef.current;
      const statsElement = statsRef.current;

      if (directionsElement) {
        const rect = directionsElement.getBoundingClientRect();
        const viewportHeight = window.innerHeight;
        const progress = 1 - Math.min(Math.max(rect.top / (viewportHeight * 0.7), 0), 1);
        const ease = 1 - Math.pow(1 - progress, 3);

        if (rect.top < viewportHeight * 0.7) {
          setContentState(prev => ({
            ...prev,
            directions: {
              opacity: Math.min(ease * 1.5, 1),
              translateY: 100 * (1 - ease),
              scale: 0.85 + (0.15 * ease)
            }
          }));
        }
      }

      if (statsElement) {
        const rect = statsElement.getBoundingClientRect();
        const viewportHeight = window.innerHeight;
        const elementProgress = 1 - Math.min(Math.max(rect.top / viewportHeight, 0), 1);
        const easeElement = 1 - Math.pow(1 - elementProgress, 3);
        
        if (rect.top < viewportHeight * 0.8) {
          setContentState(prev => ({
            ...prev,
            stats: {
              opacity: Math.min(easeElement * 1.2, 1),
              translateY: 50 * (1 - easeElement),
              scale: 0.95 + (0.05 * easeElement)
            }
          }));
        }
      }
    };

    let animationFrameId: number;
    const throttledScroll = () => {
      if (animationFrameId) {
        cancelAnimationFrame(animationFrameId);
      }
      animationFrameId = requestAnimationFrame(handleScroll);
    };

    window.addEventListener('scroll', throttledScroll, { passive: true });
    throttledScroll();

    return () => {
      window.removeEventListener('scroll', throttledScroll);
      if (animationFrameId) {
        cancelAnimationFrame(animationFrameId);
      }
    };
  }, [isMounted]);

  useEffect(() => {
    const valuePropInterval = setInterval(() => {
      setValuePropIndex((prev) => (prev + 1) % valuePropositions.length);
    }, 5000);
    return () => clearInterval(valuePropInterval);
  }, []);

  if (isLoading) {
    return (
      <motion.div
        className="fixed inset-0 bg-black z-50 flex items-center justify-center"
        initial={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="text-center">
          <motion.div
            className="mb-16"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <motion.h1
              className="text-5xl md:text-7xl font-light text-white tracking-tighter mb-4"
              animate={{ 
                letterSpacing: ["0.05em", "0.1em", "0.05em"],
              }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              TALFLAIR
            </motion.h1>
            
            <motion.div
              className="h-px bg-gradient-to-r from-transparent via-white to-transparent mx-auto"
              initial={{ width: 0 }}
              animate={{ width: "120px" }}
              transition={{ delay: 0.5, duration: 1 }}
            />
          </motion.div>

          <div className="space-y-8">
            <div className="w-48 mx-auto">
              <motion.div
                className="h-0.5 bg-gray-800 overflow-hidden"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8 }}
              >
                <motion.div
                  className="h-full bg-white"
                  initial={{ width: "0%" }}
                  animate={{ width: "100%" }}
                  transition={{ duration: 2.2, ease: "easeInOut" }}
                />
              </motion.div>
            </div>

            <motion.div
              className="text-gray-500 text-xs font-mono tracking-widest"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.2 }}
            >
              <motion.span
                animate={{ opacity: [1, 0.3, 1] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                LOADING
              </motion.span>
              <motion.span
                className="ml-1"
                animate={{ opacity: [0.3, 1, 0.3] }}
                transition={{ duration: 1.5, repeat: Infinity, delay: 0.5 }}
              >
                ●
              </motion.span>
              <motion.span
                className="ml-1"
                animate={{ opacity: [0.3, 1, 0.3] }}
                transition={{ duration: 1.5, repeat: Infinity, delay: 1 }}
              >
                ●
              </motion.span>
              <motion.span
                className="ml-1"
                animate={{ opacity: [0.3, 1, 0.3] }}
                transition={{ duration: 1.5, repeat: Infinity, delay: 1.5 }}
              >
                ●
              </motion.span>
            </motion.div>
          </div>
        </div>
      </motion.div>
    );
  }
  
  if (!isMounted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 to-blue-950">
        <div className="h-screen flex items-center justify-center">
          <div className="text-center">
            <motion.h1
              className="text-5xl md:text-7xl lg:text-8xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-blue-300 to-purple-400"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5 }}
            >
              {t('header.title')}
            </motion.h1>
            <motion.p
              className="mt-6 text-xl text-gray-300"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.5 }}
            >
              Подготовка контента...
            </motion.p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <motion.div
      className="min-h-screen relative"
      style={{
        background: 'linear-gradient(to bottom, white 0%, white 10%, black 5%, black 100%)'
      }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      <div className="fixed left-0 top-0 h-full z-50">
        <Sidebar />
      </div>
        
      <Hero />
      
      <div className="relative">
        <VideoHeroSection />
        
       <DirectionsSection isMounted={isMounted} />
        
        <section className="py-24 px-4 relative z-40 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 overflow-hidden">
          <div className="max-w-7xl mx-auto">
            <motion.div
              className="text-center mb-16"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <motion.h2
                className="text-5xl md:text-7xl font-bold mb-6 text-white"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                viewport={{ once: true }}
              >
                {t('sections.interactiveMenu.title')}{" "}
                <span className="relative inline-block">
                  <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-purple-400 to-cyan-400 relative z-10">
                    Меню
                  </span>
                </span>
              </motion.h2>

              <motion.p
                className="text-xl text-gray-300 max-w-2xl mx-auto leading-relaxed"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.6 }}
                viewport={{ once: true }}
              >
                {t('sections.interactiveMenu.description')}
              </motion.p>
            </motion.div>

            <CircularMenu />
          </div>
        </section>
        
        <GallerySection />
        
        <UniversitiesSection isMounted={isMounted} />
        
        <EcosystemSection />
        
        <PathSection />
        
        <ModulesSection />
        
        <FAQSection openFaq={openFaq} setOpenFaq={setOpenFaq} />
        
        <FutureSection />
      </div>

      <style jsx global>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .animate-fadeIn {
          animation: fadeIn 0.8s ease-out;
        }
        
        html {
          scroll-behavior: smooth;
        }
        
        * {
          -webkit-font-smoothing: antialiased;
          -moz-osx-font-smoothing: grayscale;
        }
      `}</style>
      
      <AIAssistant />
    </motion.div>
  );
}