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

    // Calculate safe boundaries
    const maxX = barRect.width - btnRect.width - 40;
    const maxY = barRect.height - btnRect.height - 20;
    
    // Minimum distance from current position to feel like a jump
    const randomX = Math.random() * maxX;
    const randomY = (Math.random() * maxY) - (maxY / 2); // Center vertically in bar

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
          className="fixed bottom-0 left-0 w-full h-[80px] bg-[#0D0D0D] z-[9999] flex items-center justify-center border-t-2 border-coral overflow-hidden"
          ref={barRef}
        >
          {/* Subtle counter */}
          <div className="absolute top-2 right-4 opacity-20 text-white font-body text-[10px] pointer-events-none">
            ATTEMPTS: {attempts}
          </div>

          {!hasAccepted ? (
            <div className="relative w-full max-w-4xl flex items-center justify-between px-8">
              <h2 className="font-meme text-2xl md:text-4xl text-white tracking-tighter">
                mereço 🍑 ?
              </h2>

              <div className="flex items-center gap-8 md:gap-16">
                <button
                  onClick={handleSimClick}
                  className="font-meme text-2xl md:text-3xl px-8 py-1 border-2 border-[#22c55e] text-[#22c55e] hover:bg-[#22c55e]/10 transition-colors animate-pulse-green rounded-sm"
                >
                  SIM
                </button>

                <motion.button
                  ref={noBtnRef}
                  style={{
                    position: 'absolute',
                    left: noButtonPos.x || 'auto',
                    top: noButtonPos.y || 'auto',
                    right: !noButtonPos.x ? '2rem' : 'auto'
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
                  className="font-meme text-2xl md:text-3xl px-8 py-1 border-2 border-[#ef4444] text-[#ef4444] rounded-sm whitespace-nowrap animate-quick-shake"
                >
                  NÃO
                </motion.button>
              </div>
            </div>
          ) : (
            <motion.div 
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="text-center"
            >
              <h2 className="font-meme text-3xl md:text-5xl text-[#22c55e]">
                🎉 EU SABIA!!
              </h2>
              <p className="font-body text-[10px] md:text-xs text-white/60 uppercase tracking-widest mt-1">
                {attempts > 0 
                  ? `você tentou ${attempts}x clicar em NÃO. vergonha.` 
                  : "decisão correta. orgulho de você."}
              </p>
            </motion.div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}