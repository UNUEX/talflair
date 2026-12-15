"use client"
import { motion, useInView, easeOut } from 'framer-motion';
import { useRef } from 'react';
import Head from 'next/head';

// Animation variants with corrected easing type
const sectionVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: easeOut }, // Use framer-motion's easeOut
  },
};

export default function Home() {
  // Refs for each section to track when they enter the viewport
  const heroRef = useRef(null);
  const featuresRef = useRef(null);
  const customersRef = useRef(null);

  // UseInView hooks to detect when sections are in view
  const heroInView = useInView(heroRef, { once: true, margin: '-100px' });
  const featuresInView = useInView(featuresRef, { once: true, margin: '-100px' });
  const customersInView = useInView(customersRef, { once: true, margin: '-100px' });

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      <Head>
        <title>GitHub-Inspired Landing Page</title>
        <meta name="description" content="A Next.js page with GitHub-inspired scroll animations" />
        <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/tailwindcss@2.2.19/dist/tailwind.min.css" />
      </Head>

      {/* Hero Section */}
      <motion.section
        ref={heroRef}
        initial="hidden"
        animate={heroInView ? 'visible' : 'hidden'}
        variants={sectionVariants}
        className="py-20 px-4 text-center bg-gradient-to-b from-blue-900 to-blue-700 text-white"
      >
        <h1 className="text-4xl md:text-6xl font-bold mb-4">Build and Ship Software</h1>
        <p className="text-lg md:text-xl max-w-2xl mx-auto">
          Join the world’s most widely adopted AI-powered developer platform.
        </p>
        <button className="mt-6 px-6 py-3 bg-white text-blue-900 font-semibold rounded-lg hover:bg-gray-200 transition">
          Get Started
        </button>
      </motion.section>

      {/* Features Section */}
      <motion.section
        ref={featuresRef}
        initial="hidden"
        animate={featuresInView ? 'visible' : 'hidden'}
        variants={sectionVariants}
        className="py-16 px-4 max-w-6xl mx-auto"
      >
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-8">GitHub Features</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="p-6 bg-white rounded-lg shadow-lg">
            <h3 className="text-xl font-semibold mb-2">Code Faster</h3>
            <p>Write code quickly and securely with AI-powered assistance embedded in your workflows.</p>
          </div>
          <div className="p-6 bg-white rounded-lg shadow-lg">
            <h3 className="text-xl font-semibold mb-2">Secure Coding</h3>
            <p>Find and fix vulnerabilities with AI-driven tools to ship secure software.</p>
          </div>
          <div className="p-6 bg-white rounded-lg shadow-lg">
            <h3 className="text-xl font-semibold mb-2">Collaborate</h3>
            <p>Work seamlessly with your team on a single, integrated platform.</p>
          </div>
        </div>
      </motion.section>

      {/* Customers Section */}
      <motion.section
        ref={customersRef}
        initial="hidden"
        animate={customersInView ? 'visible' : 'hidden'}
        variants={sectionVariants}
        className="py-16 px-4 bg-gray-100 text-center"
      >
        <h2 className="text-3xl md:text-4xl font-bold mb-8">Trusted by Leading Companies</h2>
        <div className="flex flex-wrap justify-center gap-8">
          {['American Airlines', 'Duolingo', 'Shopify', 'Spotify', 'Mercedes-Benz'].map((customer) => (
            <div key={customer} className="text-lg font-semibold text-gray-700">
              {customer}
            </div>
          ))}
        </div>
      </motion.section>

      {/* Footer */}
      <footer className="py-8 px-4 text-center bg-gray-800 text-white">
        <p>Subscribe to our developer newsletter for tips and best practices.</p>
        <button className="mt-4 px-6 py-2 bg-blue-600 rounded-lg hover:bg-blue-700 transition">
          Subscribe
        </button>
      </footer>
    </div>
  );
}