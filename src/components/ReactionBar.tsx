
"use client"

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';

export default function ReactionBar() {
  const [isVisible, setIsVisible] = useState(false);
  const [noButtonPos, setNoButtonPos] = useState({ x: 0, y: 0 });
  const [attempts, setAttempts] = useState(0);
  const [hasAccepted, setHasAccepted] = useState(false);
  const [isClient, setIsClient] = useState(false);
  
  const barRef = useRef<HTMLDivElement>(null);
  const noBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setIsClient(true);
    // Aparece com um pequeno delay para surpresa, mas agora é parte do fluxo da página
    const timer = setTimeout(() => setIsVisible(true), 2000);
    return () => clearTimeout(timer);
  }, []);

  const teleportNoButton = useCallback(() => {
    if (!barRef.current || !noBtnRef.current) return;

    const barRect = barRef.current.getBoundingClientRect();
    const btnRect = noBtnRef.current.getBoundingClientRect();

    // Define os limites dentro do container do rodapé
    // Deixamos uma margem para o botão não encostar nas bordas
    const maxX = barRect.width - btnRect.width - 40;
    const maxY = barRect.height - btnRect.height - 40;
    
    const randomX = Math.max(20, Math.random() * maxX);
    const randomY = Math.max(20, Math.random() * maxY);

    setNoButtonPos({ x: randomX, y: randomY });
    setAttempts(prev => prev + 1);

    if (navigator.vibrate) {
      navigator.vibrate(50);
    }
  }, []);

  const handleSimClick = () => {
    setHasAccepted(true);
    confetti({
      particleCount: 150,
      spread: 70,
      origin: { y: 0.9 },
      colors: ['#22c55e', '#FAFAF8', '#FFD93D']
    });
  };

  if (!isClient) return null;

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.footer
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ type: "spring", stiffness: 100, damping: 20 }}
          className="w-full h-[300px] md:h-[400px] bg-[#0D0D0D] relative flex items-center justify-center border-t-8 border-coral overflow-hidden mt-auto"
          ref={barRef}
          id="reaction-footer"
        >
          {/* Contador sutil no fundo */}
          <div className="absolute top-4 right-6 opacity-20 text-white font-meme text-sm pointer-events-none select-none uppercase tracking-widest">
            Tentativas de fuga: {attempts}
          </div>

          {!hasAccepted ? (
            <div className="relative w-full h-full flex items-center justify-center px-4">
              <h2 className="font-meme text-5xl md:text-9xl text-white tracking-tighter select-none z-10 pointer-events-none text-shadow-hard opacity-90">
                mereço 🍑 ?
              </h2>

              <div className="absolute inset-0 w-full h-full">
                {/* Botão SIM: Posicionado de forma atraente mas fixa */}
                <button
                  onClick={handleSimClick}
                  className="absolute right-[10%] top-1/2 -translate-y-1/2 font-meme text-3xl md:text-5xl px-12 py-4 border-4 border-[#22c55e] text-[#22c55e] hover:bg-[#22c55e]/10 transition-colors animate-pulse-green rounded-sm z-20 bg-[#0D0D0D]/50 backdrop-blur-sm"
                >
                  SIM
                </button>

                {/* Botão NÃO: O fugitivo */}
                <motion.button
                  ref={noBtnRef}
                  style={{
                    position: 'absolute',
                    left: noButtonPos.x || '15%',
                    top: noButtonPos.y || '50%',
                    transform: !noButtonPos.x ? 'translateY(-50%)' : 'none'
                  }}
                  onMouseEnter={teleportNoButton}
                  onTouchStart={(e) => {
                    e.preventDefault();
                    teleportNoButton();
                  }}
                  onClick={(e) => {
                    e.preventDefault();
                    teleportNoButton();
                  }}
                  className="font-meme text-3xl md:text-5xl px-10 py-4 border-4 border-[#ef4444] text-[#ef4444] rounded-sm whitespace-nowrap animate-quick-shake z-30 shadow-[0_0_30px_rgba(239,68,68,0.4)] bg-[#0D0D0D]"
                >
                  NÃO
                </motion.button>
              </div>
            </div>
          ) : (
            <motion.div 
              initial={{ scale: 0.5, opacity: 0, rotate: -10 }}
              animate={{ scale: 1, opacity: 1, rotate: 0 }}
              className="text-center px-4 z-40 bg-[#0D0D0D] p-10 border-4 border-[#22c55e] box-shadow-hard"
            >
              <h2 className="font-meme text-6xl md:text-[120px] text-[#22c55e] leading-none mb-4">
                🎉 EU SABIA!!
              </h2>
              <p className="font-headline font-bold text-lg md:text-2xl text-white uppercase tracking-tighter">
                {attempts > 0 
                  ? `você tentou clicar em NÃO ${attempts} vezes. vergonha.` 
                  : "decisão correta de primeira. orgulho de você."}
              </p>
              <div className="mt-6 font-accent text-coral text-3xl">
                (prepara o 🍑)
              </div>
            </motion.div>
          )}

          {/* Decoração de fundo sutil */}
          <div className="absolute inset-0 opacity-5 pointer-events-none flex flex-wrap gap-4 p-4 overflow-hidden">
            {Array.from({ length: 20 }).map((_, i) => (
              <span key={i} className="font-meme text-white text-4xl">SIM</span>
            ))}
          </div>
        </motion.footer>
      )}
    </AnimatePresence>
  );
}
