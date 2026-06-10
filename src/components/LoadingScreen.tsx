
"use client"

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

interface LoadingScreenProps {
  onFinished: () => void;
}

export default function LoadingScreen({ onFinished }: LoadingScreenProps) {
  const [progress, setProgress] = useState(0);
  const [isGlitching, setIsGlitching] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(() => {
            setIsGlitching(true);
            setTimeout(onFinished, 500);
          }, 500);
          return 100;
        }
        return prev + Math.floor(Math.random() * 15) + 5;
      });
    }, 200);

    return () => clearInterval(timer);
  }, [onFinished]);

  return (
    <motion.div
      className={`fixed inset-0 z-[200] bg-black flex flex-col items-center justify-center text-white font-headline ${isGlitching ? 'animate-glitch' : ''}`}
      exit={{ opacity: 0 }}
    >
      <div className="w-64 mb-8">
        <div className="flex justify-between mb-2 text-xs uppercase tracking-widest text-muted-foreground">
          <span>{progress}%</span>
          <span>carregando sentimentos...</span>
        </div>
        <div className="h-4 w-full border-2 border-white/20 p-1">
          <motion.div
            className="h-full bg-coral"
            initial={{ width: 0 }}
            animate={{ width: `${Math.min(progress, 100)}%` }}
          />
        </div>
      </div>

      {progress > 80 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-neon font-meme text-2xl uppercase"
        >
          dopamina detectada!
        </motion.div>
      )}
    </motion.div>
  );
}
