
"use client"

import React, { useRef, useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const moments = [
  {
    date: "04/09/2022",
    title: "NOSSA PRIMEIRA FOTO",
    desc: "Dia que nos assumimos e de fato \"acabou a gracinha\" kkk",
    rotate: -2,
    imgId: "timeline-1"
  },
  {
    date: "",
    title: "ano novo em Porto real",
    desc: "Foi nosso segundo ano novo juntos mas não achei foto do primeiro kkk",
    rotate: 3,
    imgId: "timeline-2"
  },
  {
    date: "",
    title: "Ano novo golden Lake",
    desc: "Todos as viradas são incriveis com voce!",
    rotate: -1,
    imgId: "timeline-3"
  },
  {
    date: "",
    title: "Meu aniversario no beto carrero/balneario",
    desc: "e voce sempre fazendo de tudo pra me ver feliz",
    rotate: 2,
    imgId: "timeline-4"
  },
  {
    date: "",
    title: "Nossa viagem pro aventureiro",
    desc: "arrisco dizer que uma das melhores viagens que fizemos, uma paz surreal",
    rotate: -3,
    imgId: "timeline-5"
  },
  {
    date: "",
    title: "Casal empreendedor",
    desc: "Depois vão dizer que foi sorte kkk te amo amor, vamos crescer muito ainda",
    rotate: 1,
    imgId: "timeline-6"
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
      if (scrollLeft > 50) setHasScrolled(true);
    }
  };

  useEffect(() => {
    const el = scrollRef.current;
    if (el) {
      el.addEventListener('scroll', checkScroll);
      checkScroll();
      return () => el.removeEventListener('scroll', checkScroll);
    }
  }, []);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const scrollAmount = 340;
      scrollRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
      setHasScrolled(true);
    }
  };

  return (
    <div className="px-6 relative overflow-visible">
      <div className="mb-12">
        <h2 className="font-headline font-bold text-5xl md:text-8xl text-black leading-none mb-4">
          NOSSOS MOMENTOS 📹
        </h2>
        <p className="font-body text-lg md:text-xl text-muted-foreground">
          a vida é muito melhor com você
        </p>
      </div>

      <div className="relative group">
        <AnimatePresence>
          {showLeftArrow && (
            <motion.button
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              onClick={() => scroll('left')}
              className="absolute left-0 top-1/2 -translate-y-1/2 z-30 w-12 h-12 bg-black text-white flex items-center justify-center border-none cursor-pointer box-shadow-hard transition-transform hover:scale-110 active:scale-95 hidden md:flex"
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
              className="absolute right-0 top-1/2 -translate-y-1/2 z-30 w-12 h-12 bg-black text-white flex items-center justify-center border-none cursor-pointer box-shadow-hard transition-transform hover:scale-110 active:scale-95 hidden md:flex"
            >
              <ChevronRight size={24} />
            </motion.button>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {!hasScrolled && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute right-0 top-1/2 -translate-y-1/2 z-20 pointer-events-none md:hidden"
            >
              <motion.div
                animate={{ x: [0, 5, 0] }}
                transition={{ repeat: Infinity, duration: 1.5 }}
                className="text-coral text-3xl font-bold"
              >
                →
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        <div 
          ref={scrollRef}
          className="flex gap-6 md:gap-8 overflow-x-auto pb-12 pt-4 scrollbar-hide px-1"
        >
          {moments.map((item, idx) => {
            const imgData = PlaceHolderImages.find(p => p.id === item.imgId);
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.9, rotate: item.rotate }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                whileHover={{ rotate: 0, scale: 1.05 }}
                className="flex-shrink-0 w-[280px] md:w-[320px] bg-white border-2 border-black p-4 box-shadow-hard"
              >
                <div className="aspect-square bg-coral/10 border-2 border-black/10 flex items-center justify-center mb-4 overflow-hidden relative group">
                  <Image 
                    src={imgData?.imageUrl || "https://picsum.photos/600/600"}
                    alt={item.title}
                    fill
                    className="object-cover transition-transform group-hover:scale-110"
                    data-ai-hint={imgData?.imageHint || "couple moment"}
                  />
                </div>

                <div className="space-y-2">
                  {item.date && (
                    <span className="font-meme text-coral text-base md:text-lg">{item.date}</span>
                  )}
                  <h3 className="font-headline font-bold text-lg md:text-xl uppercase leading-tight">
                    {item.title}
                  </h3>
                  <p className="font-body text-xs md:text-sm text-foreground/70">
                    {item.desc}
                  </p>
                </div>
              </motion.div>
            );
          })}

          <div className="flex-shrink-0 flex items-center justify-center pl-8 pr-12">
            <motion.div
              animate={{ x: [0, 10, 0] }}
              transition={{ repeat: Infinity, duration: 1.5 }}
              className="text-coral"
            >
              <span className="font-meme text-xl md:text-2xl uppercase whitespace-nowrap">mais →</span>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
