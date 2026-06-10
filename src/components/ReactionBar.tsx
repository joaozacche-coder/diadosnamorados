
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
    const timer = setTimeout(() => setIsVisible(true), 3000);
    return () => clearTimeout(timer);
  }, []);

  const teleportNoButton = useCallback(() => {
    if (!barRef.current || !noBtnRef.current) return;

    const barRect = barRef.current.getBoundingClientRect();
    const btnRect = noBtnRef.current.getBoundingClientRect();

    // Aumentando o campo de jogo para o botão NÃO fugir por toda a barra
    const maxX = barRect.width - btnRect.width - 20;
    const maxY = barRect.height - btnRect.height - 20;
    
    // Posição aleatória em qualquer lugar da barra preta
    const randomX = Math.random() * maxX;
    const randomY = Math.random() * maxY;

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
        <motion.div
          initial={{ y: 100 }}
          animate={{ y: 0 }}
          exit={{ y: 100 }}
          transition={{ type: "spring", stiffness: 100, damping: 20 }}
          className="fixed bottom-0 left-0 w-full h-[100px] bg-[#0D0D0D] z-[9999] flex items-center justify-center border-t-4 border-coral overflow-hidden"
          ref={barRef}
        >
          {/* Subtle counter */}
          <div className="absolute top-2 right-4 opacity-30 text-white font-meme text-xs pointer-events-none">
            ATTEMPTS: {attempts}
          </div>

          {!hasAccepted ? (
            <div className="relative w-full h-full flex items-center justify-center px-4">
              {/* O texto fica centralizado, mas o botão NÃO pode passar por cima dele */}
              <h2 className="font-meme text-3xl md:text-5xl text-white tracking-tighter select-none z-10 pointer-events-none">
                mereço 🍑 ?
              </h2>

              <div className="absolute inset-0 w-full h-full">
                {/* Botão SIM fixo à direita para ser fácil de clicar */}
                <button
                  onClick={handleSimClick}
                  className="absolute right-8 top-1/2 -translate-y-1/2 font-meme text-2xl md:text-4xl px-10 py-2 border-4 border-[#22c55e] text-[#22c55e] hover:bg-[#22c55e]/10 transition-colors animate-pulse-green rounded-sm z-20"
                >
                  SIM
                </button>

                {/* Botão NÃO que flutua por TODO o rodapé */}
                <motion.button
                  ref={noBtnRef}
                  style={{
                    position: 'absolute',
                    left: noButtonPos.x || '10%',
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
                  className="font-meme text-2xl md:text-4xl px-8 py-2 border-4 border-[#ef4444] text-[#ef4444] rounded-sm whitespace-nowrap animate-quick-shake z-30 shadow-[0_0_20px_rgba(239,68,68,0.3)] bg-[#0D0D0D]"
                >
                  NÃO
                </motion.button>
              </div>
            </div>
          ) : (
            <motion.div 
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="text-center px-4"
            >
              <h2 className="font-meme text-4xl md:text-6xl text-[#22c55e]">
                🎉 EU SABIA!!
              </h2>
              <p className="font-headline font-bold text-xs md:text-sm text-white/80 uppercase tracking-widest mt-2">
                {attempts > 0 
                  ? `você tentou fugir ${attempts}x clicando em NÃO. mas o amor vence.` 
                  : "decisão correta de primeira. orgulho de você."}
              </p>
            </motion.div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
