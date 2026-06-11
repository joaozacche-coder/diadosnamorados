"use client"

import React from 'react';
import { motion } from 'framer-motion';

const facts = [
  {
    num: "01",
    fact: "sua parceria — \"literalmente me apoiar em TUDO que eu tento, penso, quero\"",
    sincere: "minha companheira pra TUDO.",
    rotate: -2
  },
  {
    num: "02",
    fact: "o seu cuidado — \"sempre pensando em mim para tudo\"",
    sincere: "fazendo de tudo para me ver feliz",
    rotate: 1.5
  },
  {
    num: "03",
    fact: "seu sorriso lindo",
    sincere: "eu amo ser engraçadinho e te fazer rir, porque em cada sorriso seu me apaixono mais",
    rotate: -1
  },
  {
    num: "04",
    fact: "sua responsabilidade e visão de vida — \"tanto pessoal quanto profissional\"",
    sincere: "você nos levou para o Caminho de Deus, e sei que vamos crescer muito ainda juntos",
    rotate: 2
  },
  {
    num: "05",
    fact: "GRUDE + SÉRIE",
    sincere: "O melhor por último kkk, Literalmente o melhor momento do meu dia ou da minha semana, amo viver a vida do seu lado e prometo estar aqui pra sempre!",
    rotate: -1.5
  },
  {
    num: "06",
    fact: "o fato de você me aguentar — \"Isso merece prêmio\"",
    sincere: "sério mesmo",
    rotate: 1
  }
];

export default function FactCards() {
  return (
    <div className="max-w-7xl mx-auto px-6">
      <div className="mb-16">
        <h2 className="font-meme text-7xl md:text-9xl text-coral leading-none mb-2">
          COISAS QUE EU AMO EM VOCÊ.
        </h2>
        <p className="font-body text-xl text-muted-foreground">
          poderia escrever até amanha...
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {facts.map((item, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 50, rotate: item.rotate }}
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
            }}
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
