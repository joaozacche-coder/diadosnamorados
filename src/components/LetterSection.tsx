
"use client"

import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useInView } from 'framer-motion';

interface LetterSectionProps {
  senderName: string;
}

export default function LetterSection({ senderName }: LetterSectionProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.3 });

  const letterText = `Eu poderia fazer algo super elaborado aqui.
Mas na verdade o que eu quero dizer é simples:
você é a minha pessoa favorita.
Cada dia contigo faz sentido de um jeito que
eu ainda tô tentando explicar pra mim mesmo.
Obrigado por existir, por ser você,
e por aguentar tudo isso que eu sou.
Te amo de verdade.`;

  return (
    <div
      ref={containerRef}
      className="bg-black text-white min-h-[150vh] flex flex-col items-center relative py-20"
    >
      <div className="sticky top-24 flex flex-col items-center max-w-2xl px-6 text-center">
        <motion.span
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="font-meme text-coral text-xl mb-8 tracking-widest"
        >
          PAUSA PRA ALGO SÉRIO
        </motion.span>

        <motion.span
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          className="font-headline font-bold text-[120px] text-coral leading-none mb-4"
        >
          &ldquo;
        </motion.span>

        <div className="min-h-[400px]">
          {isInView && (
            <motion.p className="font-accent text-3xl md:text-4xl leading-relaxed text-background">
              {letterText.split("").map((char, index) => (
                <motion.span
                  key={index}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{
                    duration: 0.03,
                    delay: index * 0.03,
                  }}
                >
                  {char}
                </motion.span>
              ))}
            </motion.p>
          )}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 3.5 }}
          className="mt-12 self-end font-accent text-3xl text-yellow"
        >
          — {senderName}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, rotate: 0 }}
          whileInView={{ opacity: 1, rotate: 2 }}
          transition={{ delay: 4.5 }}
          className="mt-20 bg-yellow text-black font-meme px-4 py-2 border-2 border-white box-shadow-hard inline-block"
        >
          FIM DA PARTE SÉRIA. POR ENQUANTO.
        </motion.div>
      </div>
    </div>
  );
}
