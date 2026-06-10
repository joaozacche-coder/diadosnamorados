"use client"

import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';

interface ClosingSectionProps {
  senderName: string;
}

export default function ClosingSection({ senderName }: ClosingSectionProps) {
  const fireConfetti = (e?: React.MouseEvent) => {
    const x = e ? e.clientX / window.innerWidth : 0.5;
    const y = e ? e.clientY / window.innerHeight : 0.5;

    confetti({
      particleCount: 150,
      spread: 70,
      origin: { x, y },
      colors: ['#FAFAF8', '#FFD93D', '#0D0D0D', '#FF4D4D']
    });
  };

  useEffect(() => {
    fireConfetti();
  }, []);

  return (
    <section
      className="min-h-screen bg-coral flex flex-col items-center justify-center text-center p-6 relative overflow-hidden"
      onClick={fireConfetti}
    >
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 200 }}
        className="z-10"
      >
        <h2 className="font-headline font-bold text-[80px] md:text-[200px] text-white leading-none tracking-tighter text-shadow-hard mb-4">
          te amo.
        </h2>
        <motion.p
          initial={{ y: 20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="font-accent text-3xl md:text-5xl text-black italic mb-20"
        >
          (isso era QUASE tudo.)
        </motion.p>
      </motion.div>

      <div className="absolute bottom-12 flex flex-col items-center">
        <div className="bg-white border-2 border-black p-4 rotate-2 box-shadow-hard mb-4">
          <p className="font-body text-xs uppercase font-bold tracking-widest">
            feito com muito amor (e um pouco de café) por {senderName} · 2025
          </p>
        </div>
      </div>
    </section>
  );
}
