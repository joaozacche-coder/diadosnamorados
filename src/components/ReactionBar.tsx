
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

    const margin = 10;
    const maxX = containerRect.width - btnRect.width - (margin * 2);
    const maxY = containerRect.height - btnRect.height - (margin * 2);
    
    const randomX = Math.max(margin, Math.random() * maxX);
    const randomY = Math.max(margin, Math.random() * maxY);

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
    <footer 
      ref={containerRef}
      id="reaction-footer"
      className="w-full min-h-[380px] bg-[#0D0D0D] border-t-8 border-coral mt-auto relative overflow-hidden flex items-center justify-center"
    >
      {/* BACKGROUND LAYER: WATERMARK */}
      <div className="absolute inset-0 grid grid-cols-2 md:grid-cols-4 gap-4 p-4 opacity-[0.04] pointer-events-none select-none overflow-hidden z-0">
        {Array.from({ length: 16 }).map((_, i) => (
          <span key={i} className="font-meme text-[110px] text-[#ef4444] rotate-[-15deg] leading-none whitespace-nowrap">
            NÃO
          </span>
        ))}
      </div>

      <AnimatePresence mode="wait">
        {!hasAccepted ? (
          <div className="w-full h-full flex items-center justify-center">
            {/* CONTENT LAYER */}
            <motion.div 
              key="ui-content"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="z-10 flex flex-col items-center justify-center gap-4 text-center pointer-events-none"
            >
              <span className="font-meme text-[12px] text-white/30 uppercase tracking-[0.2em] select-none">
                A PERGUNTA FINAL
              </span>
              
              <h2 className="font-meme text-[48px] text-white leading-none select-none">
                mereço 🍑 ?
              </h2>
              
              <button
                onClick={handleSimClick}
                className="font-meme text-[26px] px-14 py-3.5 border-2 border-[#22c55e] text-[#22c55e] hover:bg-[#22c55e]/10 transition-all animate-pulse-green rounded-none whitespace-nowrap pointer-events-auto cursor-pointer"
              >
                SIM
              </button>

              <div className="font-mono text-[11px] text-white/25 uppercase tracking-[0.1em] select-none">
                tentativas de fuga: {attempts}
              </div>
            </motion.div>

            {/* FLOATING NÃO BUTTON */}
            <motion.button
              ref={noBtnRef}
              key="no-btn"
              style={{
                position: 'absolute',
                left: attempts === 0 ? 'calc(50% + 150px)' : noButtonPos.x,
                top: attempts === 0 ? 'calc(50% + 60px)' : noButtonPos.y,
                zIndex: 20,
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
              className="font-meme text-[22px] border-2 border-[#ef4444] text-[#ef4444] px-7 py-2.5 bg-[#0D0D0D]/80 backdrop-blur-sm transition-colors active:animate-quick-shake active:border-[#dc2626] whitespace-nowrap box-shadow-hard rounded-none cursor-pointer"
            >
              NÃO
            </motion.button>
          </div>
        ) : (
          <motion.div 
            key="success"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-full flex flex-col items-center justify-center p-8 text-center bg-[#0D0D0D] z-30"
          >
            <h2 className="font-meme text-[52px] md:text-[80px] text-[#22c55e] leading-none mb-4">
              🎉 EU SABIA!!
            </h2>
            <p className="font-body text-[14px] md:text-base text-white/60 uppercase tracking-[0.2em] max-w-md">
              {attempts > 0 
                ? `você tentou clicar em NÃO ${attempts} vezes. vergonha.` 
                : "decisão correta de primeira. orgulho de você."}
            </p>
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="mt-10 font-accent text-coral text-4xl"
            >
              (prepara o 🍑)
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </footer>
  );
}
