"use client"

import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, Heart, MapPin, Sparkles } from 'lucide-react';

const timelineItems = [
  {
    date: '12 de Outubro',
    title: 'O Começo',
    description: 'O dia em que nossos olhares se cruzaram pela primeira vez. O início de tudo o que somos hoje.',
    icon: <Sparkles className="w-5 h-5" />,
    align: 'left'
  },
  {
    date: '25 de Dezembro',
    title: 'Nosso primeiro Natal',
    description: 'Descobrimos que a melhor parte de qualquer celebração é simplesmente estarmos juntos.',
    icon: <Heart className="w-5 h-5" />,
    align: 'right'
  },
  {
    date: '05 de Fevereiro',
    title: 'A primeira viagem',
    description: 'Pé na areia, vento no rosto e a certeza de que eu quero explorar o mundo inteiro com você.',
    icon: <MapPin className="w-5 h-5" />,
    align: 'left'
  },
  {
    date: 'Hoje',
    title: 'E aqui estamos',
    description: 'Celebrando cada pequeno detalhe e construindo um futuro cheio de cores e risos.',
    icon: <Calendar className="w-5 h-5" />,
    align: 'right'
  }
];

const TimelineSection = () => {
  return (
    <section className="py-24 px-6 md:px-12 bg-transparent max-w-5xl mx-auto overflow-hidden">
      <div className="text-center mb-20">
        <h2 className="font-headline italic text-4xl md:text-5xl text-[#2C1810]">nossa história</h2>
      </div>

      <div className="relative">
        {/* Vertical Line */}
        <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-[2px] border-l-2 border-dashed border-[#E8A0A0]/40 hidden md:block" />
        
        <div className="space-y-16">
          {timelineItems.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: item.align === 'left' ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className={`flex flex-col md:flex-row items-center ${item.align === 'right' ? 'md:flex-row-reverse' : ''}`}
            >
              <div className="w-full md:w-1/2 px-8 text-center md:text-left">
                <div className={`flex flex-col ${item.align === 'right' ? 'md:items-end' : 'md:items-start'}`}>
                  <span className="font-accent text-[#D4A853] text-xl mb-2">{item.date}</span>
                  <h3 className="font-headline text-2xl md:text-3xl text-[#2C1810] mb-3">{item.title}</h3>
                  <p className="font-body text-[#5C3D2E] text-lg font-light leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>

              {/* Dot Icon */}
              <div className="my-6 md:my-0 relative z-10 w-12 h-12 rounded-full bg-white border-2 border-[#E8A0A0] flex items-center justify-center text-[#E8A0A0] shadow-md shrink-0">
                {item.icon}
              </div>

              <div className="hidden md:block w-1/2" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TimelineSection;
