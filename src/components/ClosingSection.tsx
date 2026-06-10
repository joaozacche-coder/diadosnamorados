"use client"

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

interface ClosingSectionProps {
  senderName: string;
}

const ClosingSection = ({ senderName }: ClosingSectionProps) => {
  const [petals, setPetals] = useState<{ id: number; left: string; delay: string; duration: string }[]>([]);

  useEffect(() => {
    const newPetals = Array.from({ length: 15 }).map((_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      delay: `${Math.random() * 5}s`,
      duration: `${5 + Math.random() * 5}s`,
    }));
    setPetals(newPetals);
  }, []);

  return (
    <section className="relative h-screen flex flex-col items-center justify-center text-center px-4 overflow-hidden py-24">
      {/* Falling Petals Background */}
      <div className="absolute inset-0 pointer-events-none">
        {petals.map((petal) => (
          <div
            key={petal.id}
            className="petal"
            style={{
              left: petal.left,
              animation: `petal-fall ${petal.duration} linear infinite ${petal.delay}`,
            }}
          >
            <svg width="20" height="20" viewBox="0 0 100 100" fill="#F2C4CE" className="opacity-40 rotate-45">
              <path d="M50,0 C70,30 100,50 100,75 C100,90 85,100 50,100 C15,100 0,90 0,75 C0,50 30,30 50,0 Z" />
            </svg>
          </div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        className="z-10"
      >
        <h2 className="font-headline italic text-5xl md:text-7xl text-[#2C1810] mb-8">
          te amo, hoje e sempre.
        </h2>
        <div className="font-accent text-3xl text-[#D4A853]">
          — {senderName}, {new Date().getFullYear()}
        </div>
      </motion.div>

      <div className="absolute bottom-12 flex flex-col items-center opacity-30">
        <span className="font-body text-xs tracking-widest uppercase">feito com 🤍 para você</span>
      </div>
    </section>
  );
};

export default ClosingSection;
