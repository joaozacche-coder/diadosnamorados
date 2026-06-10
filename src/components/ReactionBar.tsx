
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
  
  const battlefieldRef = useRef<HTMLDivElement>(null);
  const noBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setIsClient(true);
    // Aparece imediatamente como parte do rodapé
    setIsVisible(true);
  }, []);

  const teleportNoButton = useCallback(() => {
    if (!battlefieldRef.current || !noBtnRef.current) return;

    const battleRect = battlefieldRef.current.getBoundingClientRect();
    const btnRect = noBtnRef.current.getBoundingClientRect();

    // Margem de segurança para o botão não encostar no limite
    const margin = 20;
    const maxX = battleRect.width - btnRect.width - (margin * 2);
    const maxY = battleRect.height - btnRect.height - (margin * 2);
    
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
      id="reaction-footer"
      className="w-full min-h-[400px] bg-[#0D0D0D] border-t-8 border-coral mt-auto flex flex-col relative overflow-hidden"
    >
      <AnimatePresence mode="wait">
        {!hasAccepted ? (
          <motion.div 
            key="game"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex flex-col flex-grow"
          >
            {/* TOP ZONE: BATTLEFIELD (60% height) */}
            <div 
              ref={battlefieldRef}
              className="relative h-[240px] md:h-[300px] w-full border-b border-white/[0.07] border-dashed overflow-hidden group"
            >
              {/* Scanline Overlay - Subtle scanlines on hover */}
              <div className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-700 bg-[repeating-linear-gradient(0deg,rgba(255,255,255,0.03)_0px,rgba(255,255,255,0.03)_1px,transparent_1px,transparent_2px)] z-0" />
              
              {/* Background Text Grid - "Watermark" texture */}
              <div className="absolute inset-0 grid grid-cols-3 md:grid-cols-6 gap-4 p-8 opacity-[0.04] pointer-events-none select-none overflow-hidden">
                {Array.from({ length: 18 }).map((_, i) => (
                  <span key={i} className="font-meme text-7xl md:text-9xl text-red-900 rotate-[-12deg] leading-none">NÃO</span>
                ))}
              </div>

              {/* THE ESCAPIST BUTTON - NÃO */}
              <motion.button
                ref={noBtnRef}
                style={{
                  position: 'absolute',
                  left: attempts === 0 ? '50%' : noButtonPos.x,
                  top: attempts === 0 ? '50%' : noButtonPos.y,
                  transform: attempts === 0 ? 'translate(-50%, -50%)' : 'none',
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
                className="z-20 font-meme text-2xl border-2 border-[#ef4444] text-[#ef4444] px-8 py-3 bg-[#0D0D0D]/60 backdrop-blur-sm transition-colors active:animate-quick-shake active:border-[#dc2626] whitespace-nowrap box-shadow-hard"
              >
                NÃO
              </motion.button>
            </div>

            {/* BOTTOM ZONE: FIXED UI (40% height) */}
            <div className="flex-grow flex flex-col items-center justify-center p-8 bg-[#0D0D0D] z-10">
              <h2 className="font-meme text-4xl md:text-[48px] text-white mb-6 uppercase tracking-tighter text-shadow-hard select-none">
                mereço 🍑 ?
              </h2>
              
              <button
                onClick={handleSimClick}
                className="font-meme text-[28px] px-16 py-4 border-2 border-[#22c55e] text-[#22c55e] hover:bg-[#22c55e]/10 transition-all animate-pulse-green mb-4 w-full md:w-auto"
              >
                SIM
              </button>

              <div className="font-mono text-[11px] text-white/30 uppercase tracking-[0.25em] select-none">
                tentativas de fuga: {attempts}
              </div>
            </div>
          </motion.div>
        ) : (
          <motion.div 
            key="success"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="min-h-[400px] w-full flex flex-col items-center justify-center p-8 text-center bg-[#0D0D0D]"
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
