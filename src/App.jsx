import React from "react";
import { motion } from "framer-motion";

function Navbar() {
  return (
    <header className="fixed top-0 w-full h-16 px-6 md:px-16 flex items-center justify-between bg-white shadow-lg z-20 backdrop-blur">
      <div className="font-extrabold text-xl text-blue-700 tracking-wide">Leo9 Studio</div>
      <nav className="hidden md:flex gap-10">
        <a href="#" className="hover:text-blue-700 transition font-medium">Design</a>
        <a href="#" className="hover:text-blue-700 transition font-medium">Technology</a>
        <a href="#" className="hover:text-blue-700 transition font-medium">Marketing</a>
        <a href="#" className="hover:text-blue-700 transition font-medium">Contact</a>
      </nav>
      <div className="md:hidden">
        <svg width="28" height="28" fill="none" stroke="currentColor"><path d="M4 10h20M4 18h20" strokeWidth="2"/></svg>
      </div>
    </header>
  );
}

function HeroSection() {
  return (
    <section className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-100 via-white to-blue-50 relative pt-24 pb-12">
      <div className="text-center max-w-2xl mx-auto">
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-4xl md:text-6xl font-extrabold text-gray-900 mb-7"
        >
          Your trusted UI UX design agency.
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.7 }}
          className="text-lg md:text-2xl text-gray-600 mb-9"
        >
          We are a global creative agency that combines design expertise with technology and intelligence.
        </motion.p>
        <motion.button
          whileHover={{ scale: 1.05, backgroundColor: "#2563EB" }}
          className="bg-blue-700 px-8 py-4 text-white font-semibold rounded-2xl shadow-md hover:bg-blue-800 transition-all"
        >
          Let's Transform Your Experience
        </motion.button>
      </div>
    </section>
  );
}

export default function App() {
  return (
    <div>
      <Navbar />
      <HeroSection />
    </div>
  );
}
