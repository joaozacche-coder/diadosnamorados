"use client"

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const sections = [
  { id: 'hero', label: 'Início' },
  { id: 'letter', label: 'Uma Carta' },
  { id: 'timeline', label: 'História' },
  { id: 'gallery', label: 'Momentos' },
  { id: 'closing', label: 'Para Sempre' },
];

const ScrollTracker = () => {
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.5 }
    );

    sections.forEach((section) => {
      const el = document.getElementById(section.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="fixed right-6 top-1/2 transform -translate-y-1/2 z-50 hidden md:flex flex-col gap-4">
      {sections.map((section) => (
        <a
          key={section.id}
          href={`#${section.id}`}
          className="group flex items-center justify-end"
        >
          <AnimatePresence>
            {activeSection === section.id && (
              <motion.span
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                className="font-accent text-[#D4A853] mr-3 text-lg whitespace-nowrap"
              >
                {section.label}
              </motion.span>
            )}
          </AnimatePresence>
          <div 
            className={`w-2 h-2 rounded-full transition-all duration-300 ${
              activeSection === section.id 
                ? 'bg-[#E8A0A0] scale-150 shadow-[0_0_8px_#E8A0A0]' 
                : 'bg-[#2C1810]/20 hover:bg-[#E8A0A0]/50'
            }`} 
          />
        </a>
      ))}
    </div>
  );
};

export default ScrollTracker;
