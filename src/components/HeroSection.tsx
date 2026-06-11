
"use client"

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import confetti from 'canvas-confetti';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

interface HeroSectionProps {
  recipientName: string;
}

export default function HeroSection({ recipientName }: HeroSectionProps) {
  const { toast } = useToast();
  const [clicks, setClicks] = useState(0);
  const heroImage = PlaceHolderImages.find(p => p.id === 'hero-bg');

  const handleNameClick = () => {
    const nextClicks = clicks + 1;
    setClicks(nextClicks);
    if (nextClicks === 5) {
      toast({
        title: "VOCÊ DESCOBRIU O EASTER EGG 🎉",
        description: "Mais amor pra você!",
        className: "bg-yellow border-2 border-black font-meme",
      });
      confetti({
        particleCount: 200,
        spread: 360,
        origin: { y: 0.5 },
        colors: ['#FF4D4D', '#FFD93D', '#0D0D0D', '#FAFAF8']
      });
      setClicks(0);
    }
  };

  const nameLetters = recipientName.split('');

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05,
      }
    }
  };

  const item = {
    hidden: { y: 100, opacity: 0 },
    show: { y: 0, opacity: 1, transition: { type: "spring", stiffness: 300, damping: 20 } }
  };

  return (
    <section className="min-h-screen flex flex-col items-center justify-center relative px-4 py-32 text-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image 
          src={heroImage?.imageUrl || "/photos/hero-bg.jpg"} 
          alt="Background" 
          fill 
          style={{ objectFit: 'cover' }}
          priority
          data-ai-hint={heroImage?.imageHint || "romantic landscape"}
        />
        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/50 z-[1]" />
      </div>

      {/* Content Container */}
      <div className="relative z-[2] flex flex-col items-center justify-center w-full max-w-4xl">
        {/* Badge Stamped - Ajustado posicionamento para não cortar */}
        <motion.div
          initial={{ scale: 0, rotate: -30 }}
          animate={{ scale: 1, rotate: -3 }}
          className="mb-12 md:absolute md:-top-32 md:-left-10 bg-coral border-2 border-black p-2 md:p-4 box-shadow-hard z-10"
        >
          <span className="font-meme text-lg md:text-3xl text-white uppercase tracking-tighter whitespace-nowrap px-4">
            FELIZ DIA DOS NAMORADOS ❤️
          </span>
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="flex flex-wrap justify-center mb-6"
        >
          {nameLetters.map((letter, idx) => (
            <motion.h1
              key={idx}
              variants={item}
              onClick={handleNameClick}
              className="font-headline font-bold text-[60px] sm:text-[80px] md:text-[160px] leading-none tracking-tighter cursor-pointer select-none custom-cursor-hover text-white"
            >
              {letter}
            </motion.h1>
          ))}
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="font-meme text-coral text-xl sm:text-2xl md:text-5xl uppercase mb-6 px-4"
        >
          UM SITE FEITO POR ALGUÉM QUE TE AMA DEMAIS
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="font-body text-white/75 text-base sm:text-lg md:text-xl max-w-sm mb-12 px-6"
        >
          sim, eu fiz um site. você merece!
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.5, type: "spring" }}
          className="px-4"
        >
          <Button
            onClick={() => document.getElementById('facts')?.scrollIntoView({ behavior: 'smooth' })}
            className="bg-coral text-white font-meme text-xl md:text-2xl h-14 md:h-16 px-6 md:px-10 border-4 border-black box-shadow-hard hover:box-shadow-hard-hover hover:scale-105 active:scale-95 transition-all group"
          >
            CONTINUAR LENDO <span className="ml-2 group-hover:animate-shake inline-block">→</span>
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
