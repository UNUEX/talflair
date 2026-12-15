'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaSyncAlt } from 'react-icons/fa';

const ImageCarousel = [
  { id: 1, src: "/img/carousel4.png", alt: "Картинка 1" },
  { id: 2, src: "/img/carousel5.png", alt: "Картинка 2" },
  { id: 3, src: "/img/carousel1.png", alt: "Картинка 3" },
  { id: 4, src: "/img/carousel2.png", alt: "Картинка 4" },
  { id: 5, src: "/img/carousel3.png", alt: "Картинка 5" }
];

export default function GallerySection() {
  const [index, setIndex] = useState(0);

  const nextSlide = () => {
    setIndex((prev) => (prev === ImageCarousel.length - 1 ? 0 : prev + 1));
  };

  return (
    <section className="py-20 px-4 bg-gray-900">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-center items-center w-full p-4 relative space-x-6 lg:space-x-10">
          <div
            className="w-1/2 h-[500px] lg:h-[600px] flex justify-center items-center relative overflow-hidden rounded-2xl bg-gray-800/40 backdrop-blur-sm transition-all duration-700"
            style={{
              boxShadow: `
                0 20px 40px rgba(0, 0, 0, 0.6),
                0 0 30px rgba(80, 80, 255, 0.25),
                inset 0 2px 6px rgba(255, 255, 255, 0.1)
              `,
              transform: "scale(1)",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "scale(1.03)";
              e.currentTarget.style.boxShadow =
                "0 30px 60px rgba(0, 0, 0, 0.7), 0 0 50px rgba(120, 120, 255, 0.4), inset 0 2px 8px rgba(255, 255, 255, 0.2)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "scale(1)";
              e.currentTarget.style.boxShadow =
                "0 20px 40px rgba(0, 0, 0, 0.6), 0 0 30px rgba(80, 80, 255, 0.25), inset 0 2px 6px rgba(255, 255, 255, 0.1)";
            }}
          >
            <AnimatePresence mode="wait">
              {ImageCarousel.length > 0 && (
                <motion.img
                  style={{
                    maskImage: "linear-gradient(to bottom, rgba(0,0,0,1) 50%, rgba(0,0,0,0.5) 80%, rgba(0,0,0,0) 100%)",
                    WebkitMaskImage: "linear-gradient(to bottom, rgba(0,0,0,1) 50%, rgba(0,0,0,0.5) 80%, rgba(0,0,0,0) 100%)"
                  }}
                  key={ImageCarousel[index]?.id}
                  src={ImageCarousel[index]?.src || ""}
                  alt={ImageCarousel[index]?.alt || "Изображение"}
                  className="w-full h-full object-cover rounded-2xl shadow-lg"
                  initial={{ opacity: 0, y: 50 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -50 }}
                  transition={{ duration: 0.8 }}
                />
              )}
            </AnimatePresence>
            <div className="absolute inset-0 pointer-events-none rounded-2xl" style={{
              boxShadow: "0px -20px 40px 10px rgba(0, 0, 0, 0.8) inset",
              maskImage: "linear-gradient(to bottom, rgba(255, 255, 255, 0.3) 40%, rgba(255, 255, 255, 0.15) 70%, rgba(255, 255, 255, 0) 100%)",
              WebkitMaskImage: "linear-gradient(to bottom, rgba(255, 255, 255, 0.3) 40%, rgba(255, 255, 255, 0.15) 70%, rgba(255, 255, 255, 0) 100%)"
            }}></div>
          </div>

          <div
            className="w-1/2 h-[500px] lg:h-[600px] flex justify-center items-center relative overflow-hidden rounded-2xl bg-gray-800/40 backdrop-blur-sm"
            style={{
              boxShadow: `
                0 25px 40px rgba(0, 0, 0, 0.6),
                0 0 25px rgba(80, 80, 255, 0.2),
                inset 0 1px 4px rgba(255, 255, 255, 0.1)
              `,
              transform: "perspective(1000px) rotateX(6deg) rotateY(-2deg)",
              transition: "transform 0.6s ease, box-shadow 0.6s ease",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform =
                "perspective(1000px) rotateX(2deg) rotateY(2deg) scale(1.02)";
              e.currentTarget.style.boxShadow =
                "0 35px 60px rgba(0, 0, 0, 0.7), 0 0 40px rgba(100, 100, 255, 0.3), inset 0 1px 6px rgba(255, 255, 255, 0.2)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform =
                "perspective(1000px) rotateX(6deg) rotateY(-2deg)";
              e.currentTarget.style.boxShadow =
                "0 25px 40px rgba(0, 0, 0, 0.6), 0 0 25px rgba(80, 80, 255, 0.2), inset 0 1px 4px rgba(255, 255, 255, 0.1)";
            }}
          >
            <AnimatePresence mode="wait">
              {ImageCarousel.length > 0 && (
                <motion.img
                  style={{
                    maskImage: "linear-gradient(to bottom, rgba(0,0,0,1) 50%, rgba(0,0,0,0.5) 80%, rgba(0,0,0,0) 100%)",
                    WebkitMaskImage: "linear-gradient(to bottom, rgba(0,0,0,1) 50%, rgba(0,0,0,0.5) 80%, rgba(0,0,0,0) 100%)"
                  }}
                  key={ImageCarousel[(index + 1) % ImageCarousel.length]?.id}
                  src={ImageCarousel[(index + 1) % ImageCarousel.length]?.src || ""}
                  alt={ImageCarousel[(index + 1) % ImageCarousel.length]?.alt || "Изображение"}
                  className="w-full h-full object-cover rounded-2xl shadow-lg"
                  initial={{ opacity: 0, y: 50 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -50 }}
                  transition={{ duration: 0.8 }}
                />
              )}
            </AnimatePresence>
            <div className="absolute inset-0 pointer-events-none rounded-2xl" style={{
              boxShadow: "0px -20px 40px 10px rgba(0, 0, 0, 0.8) inset",
              maskImage: "linear-gradient(to bottom, rgba(255, 255, 255, 0.3) 40%, rgba(255, 255, 255, 0.15) 70%, rgba(255, 255, 255, 0) 100%)",
              WebkitMaskImage: "linear-gradient(to bottom, rgba(255, 255, 255, 0.3) 40%, rgba(255, 255, 255, 0.15) 70%, rgba(255, 255, 255, 0) 100%)"
            }}></div>
          </div>
          
          <div
            className="w-1/2 h-[500px] lg:h-[600px] flex justify-center items-center relative overflow-hidden rounded-2xl bg-gray-800/40 backdrop-blur-sm"
            style={{
              boxShadow: `
                0 25px 40px rgba(0, 0, 0, 0.6),
                0 0 25px rgba(80, 80, 255, 0.2),
                inset 0 1px 4px rgba(255, 255, 255, 0.1)
              `,
              transform: "perspective(1000px) rotateX(6deg) rotateY(-2deg)",
              transition: "transform 0.6s ease, box-shadow 0.6s ease",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform =
                "perspective(1000px) rotateX(2deg) rotateY(2deg) scale(1.02)";
              e.currentTarget.style.boxShadow =
                "0 35px 60px rgba(0, 0, 0, 0.7), 0 0 40px rgba(100, 100, 255, 0.3), inset 0 1px 6px rgba(255, 255, 255, 0.2)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform =
                "perspective(1000px) rotateX(6deg) rotateY(-2deg)";
              e.currentTarget.style.boxShadow =
                "0 25px 40px rgba(0, 0, 0, 0.6), 0 0 25px rgba(80, 80, 255, 0.2), inset 0 1px 4px rgba(255, 255, 255, 0.1)";
            }}
          >
            <AnimatePresence mode="wait">
              {ImageCarousel.length > 0 && (
                <motion.img
                  style={{
                    maskImage: "linear-gradient(to bottom, rgba(0,0,0,1) 50%, rgba(0,0,0,0.5) 80%, rgba(0,0,0,0) 100%)",
                    WebkitMaskImage: "linear-gradient(to bottom, rgba(0,0,0,1) 50%, rgba(0,0,0,0.5) 80%, rgba(0,0,0,0) 100%)"
                  }}
                  key={ImageCarousel[(index + 2) % ImageCarousel.length]?.id}
                  src={ImageCarousel[(index + 2) % ImageCarousel.length]?.src || ""}
                  alt={ImageCarousel[(index + 2) % ImageCarousel.length]?.alt || "Изображение"}
                  className="w-full h-full object-cover rounded-2xl shadow-lg"
                  initial={{ opacity: 0, y: 50 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -50 }}
                  transition={{ duration: 0.8 }}
                />
              )}
            </AnimatePresence>
            <div className="absolute inset-0 pointer-events-none rounded-2xl" style={{
              boxShadow: "0px -20px 40px 10px rgba(0, 0, 0, 0.8) inset",
              maskImage: "linear-gradient(to bottom, rgba(255, 255, 255, 0.3) 40%, rgba(255, 255, 255, 0.15) 70%, rgba(255, 255, 255, 0) 100%)",
              WebkitMaskImage: "linear-gradient(to bottom, rgba(255, 255, 255, 0.3) 40%, rgba(255, 255, 255, 0.15) 70%, rgba(255, 255, 255, 0) 100%)"
            }}></div>
          </div>
          
          <motion.button
            onClick={nextSlide}
            className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-gray-800/70 backdrop-blur-sm text-white p-6 rounded-full shadow-lg hover:bg-gray-700/70 transition"
            disabled={ImageCarousel.length === 0}
          >
            <motion.div
              initial={{ rotate: 0 }}
              whileHover={{ rotate: 360 }}
              transition={{ duration: 0.5, ease: "easeInOut" }}
            >
              <FaSyncAlt size={30} />
            </motion.div>
          </motion.button>
        </div>
      </div>
    </section>
  );
}