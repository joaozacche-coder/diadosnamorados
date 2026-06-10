
"use client"

import React from 'react';
import { motion } from 'framer-motion';

const facts = [
  {
    num: "01",
    fact: "Você deixa qualquer dia melhor",
    sincere: "sem exagero nenhum",
    rotate: -2
  },
  {
    num: "02",
    fact: "Rir contigo é meu hobby favorito",
    sincere: "e olha que tenho vários",
    rotate: 1.5
  },
  {
    num: "03",
    fact: "Eu te escolheria de novo",
    sincere: "toda vez, sem pensar",
    rotate: -1
  },
  {
    num: "04",
    fact: "Você é literalmente a pessoa mais especial que eu conheço",
    sincere: "e sou muito criterioso",
    rotate: 2
  },
  {
    num: "05",
    fact: "Estar do seu lado é fácil",
    sincere: "e isso é raro demais",
    rotate: -1.5
  },
  {
    num: "06",
    fact: "Te amar é a melhor decisão que eu já tomei",
    sincere: "e eu tomo decisões ótimas",
    rotate: 1
  }
];

export default function FactCards() {
  return (
    <div className="max-w-7xl mx-auto px-6">
      <div className="mb-16">
        <h2 className="font-meme text-7xl md:text-9xl text-black leading-none mb-2">
          OS FATOS.
        </h2>
        <p className="font-body text-xl text-muted-foreground">
          evidências científicas de que você é incrível
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {facts.map((item, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{
              type: "spring",
              stiffness: 300,
              damping: 20,
              delay: idx * 0.1
            }}
            whileHover={{
              rotate: item.rotate > 0 ? item.rotate + 2 : item.rotate - 2,
              scale: 1.04,
              boxShadow: "10px 10px 0px #0D0D0D"
            }}
            style={{ rotate: `${item.rotate}deg` }}
            className="bg-white border-2 border-black p-8 flex flex-col box-shadow-hard cursor-default"
          >
            <span className="font-meme text-4xl text-coral mb-4">{item.num} / FATO:</span>
            <h3 className="font-headline font-bold text-2xl md:text-3xl mb-auto">
              {item.fact}
            </h3>
            <p className="font-accent text-2xl text-coral mt-8 italic">
              * {item.sincere}
            </p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
