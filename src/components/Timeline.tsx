
"use client"

import React, { useRef, useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Camera, ChevronLeft, ChevronRight } from 'lucide-react';

const moments = [
  {
    date: "OUT 2023",
    title: "O COMEÇO",
    desc: "como tudo começou e como eu mal sabia o que me esperava.",
    rotate: -2
  },
  {
    date: "DEZ 2023",
    title: "PRIMEIRA VEZ QUE...",
    desc: "aquele momento que a gente riu tanto que a barriga doeu.",
    rotate: 3
  },
  {
    date: "FEV 2024",
    title: "AQUELE DIA",
    desc: "a viagem, o pôr do sol e a certeza de que era você.",
    rotate: -1
  },
  {
    date: "HOJE",
    title: "E CADA DIA DEPOIS",
    desc: "celebrando o agora e ansioso por tudo que vem vindo.",
    rotate: 2
  }
];

export default function Timeline() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [showLeftArrow, setShowLeftArrow] = useState(false);
  const [showRightArrow, setShowRightArrow] = useState(true);
  const [hasScrolled, setHasScrolled] = useState(false);

  const checkScroll = () => {
    if (scrollRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
      setShowLeftArrow(scrollLeft > 20);
      setShowRightArrow(scrollLeft < scrollWidth - clientWidth - 20);
      if (scrollLeft > 50 && !hasScrolled) {
        setHasScrolled(true);
      }
    }
  };

  useEffect(() => {
    const el = scrollRef.current;
    if (el) {
      el.addEventListener('scroll', checkScroll);
      // Initial check
      checkScroll();
      return () => el.removeEventListener('scroll', checkScroll);
    }
  }, [hasScrolled]);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const scrollAmount = 340;
      scrollRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className="px-6 relative">
      <div className="mb-16">
        <h2 className="font-headline font-bold text-6xl md:text-8xl text-black leading-none mb-2">
          O RECAP 📼
        </h2>
        <p className="font-body text-xl text-muted-foreground">
          os momentos que ficam
        </p>
      </div>

      <div className="relative group">
        {/* Navigation Arrows */}
        <AnimatePresence>
          {showLeftArrow && (
            <motion.button
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              onClick={() => scroll('left')}
              className="absolute left-4 top-1/2 -translate-y-1/2 z-10 w-12 h-12 bg-black text-white flex items-center justify-center border-none cursor-pointer box-shadow-hard hidden md:flex"
            >
              <ChevronLeft size={24} />
            </motion.button>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {showRightArrow && (
            <motion.button
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 10 }}
              onClick={() => scroll('right')}
              className="absolute right-4 top-1/2 -translate-y-1/2 z-10 w-12 h-12 bg-black text-white flex items-center justify-center border-none cursor-pointer box-shadow-hard hidden md:flex"
            >
              <ChevronRight size={24} />
            </motion.button>
          )}
        </AnimatePresence>

        {/* Scroll Hint */}
        <AnimatePresence>
          {!hasScrolled && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute right-8 top-1/2 -translate-y-1/2 z-20 pointer-events-none hidden md:block"
            >
              <motion.div
                animate={{ x: [0, 10, 0] }}
                transition={{ repeat: Infinity, duration: 1.5 }}
                className="bg-coral text-white p-4 font-meme text-4xl border-2 border-black box-shadow-hard"
              >
                →
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        <div 
          ref={scrollRef}
          className="flex flex-col md:flex-row gap-8 overflow-x-auto pb-12 scrollbar-hide px-2"
        >
          {moments.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.9, rotate: item.rotate }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              whileHover={{ rotate: 0, scale: 1.05 }}
              className="flex-shrink-0 w-full md:w-[320px] bg-white border-2 border-black p-4 box-shadow-hard"
            >
              <div className="aspect-square bg-coral/10 border-2 border-black/10 flex items-center justify-center mb-4 overflow-hidden relative group">
                <Camera className="w-12 h-12 text-coral/40 group-hover:scale-110 transition-transform" />
                <div className="absolute inset-0 bg-coral/20 opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="absolute bottom-2 right-2 text-[10px] font-meme text-black/20">
                  /PHOTOS/MOMENTO-{idx + 1}.JPG
                </div>
              </div>

              <div className="space-y-2">
                <span className="font-meme text-coral text-lg">{item.date}</span>
                <h3 className="font-headline font-bold text-xl uppercase leading-tight">
                  {item.title}
                </h3>
                <p className="font-body text-sm text-foreground/70">
                  {item.desc}
                </p>
              </div>
            </motion.div>
          ))}

          <div className="hidden md:flex items-center justify-center pl-8 pr-12">
            <motion.div
              animate={{ x: [0, 10, 0] }}
              transition={{ repeat: Infinity, duration: 1.5 }}
              className="text-coral"
            >
              <span className="font-meme text-2xl uppercase">mais →</span>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
