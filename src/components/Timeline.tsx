
"use client"

import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Camera } from 'lucide-react';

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
  const targetRef = useRef<HTMLDivElement>(null);
  const { scrollXProgress } = useScroll({ target: targetRef });

  return (
    <div className="px-6">
      <div className="mb-16">
        <h2 className="font-headline font-bold text-6xl md:text-8xl text-black leading-none mb-2">
          O RECAP 📼
        </h2>
        <p className="font-body text-xl text-muted-foreground">
          os momentos que ficam
        </p>
      </div>

      {/* Mobile Stack / Desktop Scroll Container */}
      <div className="flex flex-col md:flex-row gap-8 overflow-x-auto pb-12 scrollbar-hide">
        {moments.map((item, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            whileHover={{ rotate: 0, scale: 1.05 }}
            style={{ rotate: `${item.rotate}deg` }}
            className="flex-shrink-0 w-full md:w-[320px] bg-white border-2 border-black p-4 box-shadow-hard"
          >
            {/* Photo Placeholder Area */}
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

        {/* Horizontal scroll hint on desktop */}
        <div className="hidden md:flex items-center justify-center pl-8">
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
  );
}
