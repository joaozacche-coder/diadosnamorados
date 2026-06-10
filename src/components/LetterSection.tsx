"use client"

import React from 'react';
import { motion } from 'framer-motion';

interface LetterSectionProps {
  senderName: string;
}

const LetterSection = ({ senderName }: LetterSectionProps) => {
  const text = `Amor, escrever isso é tentar colocar em palavras algo que eu ainda não descobri como medir. Você chegou de um jeito quieto, mas transformou muita coisa. Cada risada boba, cada silêncio confortável, cada momento do dia que fica melhor só porque você está nele. Obrigado por ser exatamente quem você é. Feliz Dia dos Namorados.`;

  return (
    <section className="py-24 px-6 md:px-12 bg-transparent flex justify-center">
      <div className="max-w-[680px] w-full">
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="font-accent text-[#E8A0A0] text-3xl mb-8 text-center"
        >
          uma carta pra você
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="bg-white p-8 md:p-16 rounded-sm shadow-xl relative overflow-hidden border-l-4 border-[#E8A0A0]"
        >
          <span className="font-headline italic text-8xl text-[#D4A853]/20 absolute top-4 left-4 leading-none">
            &ldquo;
          </span>
          
          <div className="relative z-10 font-body text-[#5C3D2E] text-lg md:text-xl leading-[1.9] font-light italic">
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 2, delay: 0.5 }}
            >
              {text}
            </motion.p>
            
            <motion.div 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 2.5 }}
              className="mt-12 text-right font-accent text-2xl text-[#2C1810]"
            >
              — {senderName}
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default LetterSection;
