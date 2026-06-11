"use client"

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';

export default function ReactionBar() {
  const [noButtonPos, setNoButtonPos] = useState({ x: 0, y: 0 });
  const [attempts, setAttempts] = useState(0);
  const [hasAccepted, setHasAccepted] = useState(false);
  const [isClient, setIsClient] = useState(false);
  
  const containerRef = useRef<HTMLDivElement>(null);
  const noBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const teleportNoButton = useCallback(() => {
    if (!containerRef.current || !noBtnRef.current) return;

    const containerRect = containerRef.current.getBoundingClientRect();
    const btnRect = noBtnRef.current.getBoundingClientRect();

    const margin = 40;
    const maxX = containerRect.width - btnRect.width - (margin * 2);
    const maxY = containerRect.height - btnRect.height - (margin * 2);
    
    const randomX = Math.max(margin, Math.random() * maxX);
    const randomY = Math.max(margin, Math.random() * maxY);

    setNoButtonPos({ x: randomX, y: randomY });
    setAttempts(prev => prev + 1);

    if (typeof navigator !== 'undefined' && navigator.vibrate) {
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
    <footer 
      ref={containerRef}
      id="reaction-footer"
      className="w-full min-h-[500px] bg-[#0D0D0D] border-t-8 border-coral relative overflow-hidden flex flex-col items-center justify-center py-20 px-4"
    >
      <AnimatePresence mode="wait">
        {!hasAccepted ? (
          <div className="w-full h-full flex flex-col items-center justify-center gap-12 text-center">
            {/* CONTENT LAYER */}
            <motion.div 
              key="ui-content"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="z-10 flex flex-col items-center justify-center gap-6"
            >
              <span className="font-meme text-[12px] md:text-[14px] text-white/40 uppercase tracking-[0.2em] select-none">
                Agora responde essa última pergunta... 👇
              </span>
              
              <h2 className="font-meme text-[40px] md:text-[64px] text-white leading-none select-none px-4">
                mereço 🍑 ?
              </h2>
              
              <button
                onClick={handleSimClick}
                className="font-meme text-[24px] md:text-[32px] px-10 md:px-16 py-3 md:py-4 border-2 border-[#22c55e] text-[#22c55e] hover:bg-[#22c55e]/10 transition-all animate-pulse-green rounded-none whitespace-nowrap cursor-pointer active:scale-95"
              >
                SIM
              </button>

              <div className="font-mono text-[10px] md:text-[12px] text-white/30 uppercase tracking-[0.1em] select-none">
                tentativas de fuga: {attempts}
              </div>
            </motion.div>

            {/* FLOATING NÃO BUTTON */}
            <motion.button
              ref={noBtnRef}
              key="no-btn"
              style={{
                position: 'absolute',
                left: attempts === 0 ? '50%' : noButtonPos.x,
                top: attempts === 0 ? '75%' : noButtonPos.y,
                transform: attempts === 0 ? 'translateX(100px)' : 'none',
                zIndex: 20,
              }}
              onMouseEnter={teleportNoButton}
              onTouchStart={(e) => {
                e.preventDefault();
                teleportNoButton();
              }}
              className="font-meme text-[20px] md:text-[24px] border-2 border-[#ef4444] text-[#ef4444] px-6 md:px-8 py-2 md:py-3 bg-[#0D0D0D] transition-colors active:animate-quick-shake active:border-[#dc2626] whitespace-nowrap box-shadow-hard rounded-none cursor-pointer"
            >
              NÃO
            </motion.button>
          </div>
        ) : (
          <motion.div 
            key="success"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-full flex flex-col items-center justify-center p-8 text-center z-30"
          >
            <h2 className="font-meme text-[48px] md:text-[80px] text-[#22c55e] leading-none mb-6">
              🎉 EU SABIA!!
            </h2>
            <p className="font-body text-[12px] md:text-[16px] text-white/70 uppercase tracking-[0.2em] max-w-md px-4">
              {attempts > 0 
                ? `você tentou clicar em NÃO ${attempts} vezes. vergonha.` 
                : "decisão correta de primeira. orgulho de você."}
            </p>
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="mt-12 font-accent text-coral text-3xl md:text-5xl"
            >
              (prepara o 🍑)
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </footer>
  );
}