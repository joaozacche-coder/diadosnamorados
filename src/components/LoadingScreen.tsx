
"use client"

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

interface LoadingScreenProps {
  onFinished: () => void;
}

export default function LoadingScreen({ onFinished }: LoadingScreenProps) {
  const [progress, setProgress] = useState(0);
  const [showFinalText, setShowFinalText] = useState(false);
  const [isExploded, setIsExploded] = useState(false);

  useEffect(() => {
    // Aproximadamente 8 segundos para chegar a 100%
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          return 100;
        }
        // Incremento menor para durar aprox 8s (100 / 80 passos de 100ms)
        const diff = Math.random() * 1.5 + 0.5;
        return Math.min(prev + diff, 100);
      });
    }, 100);

    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (progress === 100) {
      // Texto aparece 2 segundos após chegar em 100%
      const textTimer = setTimeout(() => {
        setShowFinalText(true);
        
        // Pequeno delay após o texto aparecer para a explosão final
        const explosionTimer = setTimeout(() => {
          setIsExploded(true);
          // 400ms após a explosão, transiciona para o site
          setTimeout(onFinished, 400);
        }, 1000);

        return () => clearTimeout(explosionTimer);
      }, 2000);

      return () => clearTimeout(textTimer);
    }
  }, [progress, onFinished]);

  // Cálculo de escala e opacidade do coração baseado no progresso
  const heartScale = isExploded ? 60 : (progress / 100) * 30;
  const heartOpacity = isExploded ? 1 : (progress / 100) * 0.15;

  return (
    <motion.div
      className="fixed inset-0 z-[200] bg-black flex flex-col items-center justify-center text-white font-headline overflow-hidden"
      exit={{ opacity: 0 }}
    >
      {/* Background Heart Animation */}
      <motion.div
        className="absolute pointer-events-none z-0"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ 
          scale: heartScale, 
          opacity: heartOpacity,
          color: "#FF0000"
        }}
        transition={{ 
          type: isExploded ? "spring" : "tween",
          stiffness: 100,
          damping: 20,
          duration: isExploded ? 0.4 : 0.1
        }}
      >
        <svg
          width="100"
          height="100"
          viewBox="0 0 24 24"
          fill="currentColor"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
        </svg>
      </motion.div>

      {/* Foreground UI */}
      <div className="relative z-10 flex flex-col items-center">
        <div className="w-64 mb-8">
          <div className="flex justify-between mb-2 text-xs uppercase tracking-widest text-muted-foreground font-body">
            <span>{Math.floor(progress)}%</span>
            <span>carregando sentimentos...</span>
          </div>
          <div className="h-4 w-full border-2 border-white/20 p-1">
            <motion.div
              className="h-full bg-coral"
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ ease: "linear" }}
            />
          </div>
        </div>

        {showFinalText && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="font-meme text-2xl uppercase tracking-wider text-[#FF0000]"
          >
            CONCLUÍDO — SÓ NÃO SE EMOCIONA
          </motion.div>
        )}
      </div>
    </motion.div>
  );
}
