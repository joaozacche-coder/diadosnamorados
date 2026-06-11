
"use client"

import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

interface LetterSectionProps {
  senderName: string;
}

export default function LetterSection({ senderName }: LetterSectionProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.1 });

  const letterText = `Eu poderia escrever um texto enorme, cheio de palavras bonitas e frases elaboradas. Mas a verdade é que o que eu sinto por você é infinito.

Eu Te Amo Mais Que Tudo. A pessoa que eu escolho todos os dias e que faz até os momentos mais comuns se tornarem especiais, e eu sou muito Grato a Deus por isso.

Obrigado por existir, por ser exatamente quem você é, por estar ao meu lado, por me apoiar, por me fazer sorrir e até por aguentar todos os meus defeitos e as minhas fases.

Quero que você saiba que tenho muito orgulho de você, por quem voce é, por quem está se tornando, e por evoluirmos muito juntoso. Não é só pelo que você faz por mim, mas pela mulher incrível que você é.

Se hoje eu pudesse resumir tudo em uma única frase, seria essa: a melhor parte da minha vida é poder compartilhar ela com você.

Eu te PROMETO que vou continuar escolhendo você todos os dias, porque você é o meu lugar de paz, não vejo a hora da nossa casinha, nossa família, e viver isso todo dia, eu te amo pra sempre minha noivinha! ❤️`;

  return (
    <div
      ref={containerRef}
      className="bg-black text-white min-h-[150vh] flex flex-col items-center relative py-20"
    >
      <div className="sticky top-24 flex flex-col items-center max-w-3xl px-6 text-center">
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

        <div className="min-h-[600px]">
          {isInView && (
            <motion.p className="font-accent text-2xl md:text-3xl leading-relaxed text-background whitespace-pre-line">
              {letterText.split("").map((char, index) => (
                <motion.span
                  key={index}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{
                    duration: 0.01,
                    delay: index * 0.01,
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
