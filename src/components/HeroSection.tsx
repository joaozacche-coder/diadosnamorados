"use client"

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface HeroSectionProps {
  recipientName: string;
  onHeartClick: (x: number, y: number) => void;
}

const HeroSection = ({ recipientName, onHeartClick }: HeroSectionProps) => {
  const [clickCount, setClickCount] = useState(0);

  const handleTitleClick = () => {
    setClickCount(prev => prev + 1);
    if (clickCount + 1 >= 3) {
      onHeartClick(window.innerWidth / 2, window.innerHeight / 2);
      setClickCount(0);
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.5,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } },
  };

  return (
    <section className="relative h-screen flex flex-col items-center justify-center text-center px-4 overflow-hidden">
      {/* Background Bokeh */}
      <div className="bokeh-bg">
        <div className="bokeh-circle w-[400px] h-[400px] bg-[#F2C4CE] -top-20 -left-20" />
        <div className="bokeh-circle w-[500px] h-[500px] bg-[#A8C5A0] bottom-0 -right-20" />
        <div className="bokeh-circle w-[300px] h-[300px] bg-[#D4A853]/20 top-1/2 left-1/3" />
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="z-10 flex flex-col items-center"
      >
        <motion.span 
          variants={itemVariants}
          className="font-accent text-[#D4A853] text-2xl mb-4"
        >
          para você, com amor 🌸
        </motion.span>
        
        <motion.h1 
          variants={itemVariants}
          onClick={handleTitleClick}
          className="font-headline italic text-6xl md:text-8xl font-light mb-6 cursor-pointer select-none"
        >
          {recipientName}
        </motion.h1>

        <motion.p 
          variants={itemVariants}
          className="font-body text-[#5C3D2E] text-lg md:text-xl font-light tracking-wide max-w-md"
        >
          em cada dia contigo, encontro o melhor de mim
        </motion.p>

        <motion.div variants={itemVariants} className="mt-12">
          <Button
            variant="ghost"
            size="icon"
            className="w-16 h-16 rounded-full bg-white/50 backdrop-blur-sm border border-[#E8A0A0]/30 hover:bg-[#E8A0A0]/20 group transition-all duration-500 animate-heartbeat"
            onClick={(e) => onHeartClick(e.clientX, e.clientY)}
          >
            <Heart className="w-8 h-8 text-[#E8A0A0] fill-[#E8A0A0] group-hover:scale-110 transition-transform" />
          </Button>
        </motion.div>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 3, duration: 1 }}
        className="absolute bottom-10 animate-bounce"
      >
        <ChevronDown className="w-6 h-6 text-[#2C1810]/40" />
      </motion.div>
    </section>
  );
};

export default HeroSection;
