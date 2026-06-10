
"use client"

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const reactions = ['😭', '🥹', '😂', '❤️'];

export default function ReactionBar() {
  const [isVisible, setIsVisible] = useState(false);
  const [floatingEmojis, setFloatingEmojis] = useState<{ id: number, emoji: string, x: number }[]>([]);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 3000);
    return () => clearTimeout(timer);
  }, []);

  const addReaction = (emoji: string, e: React.MouseEvent) => {
    const id = Date.now();
    const x = e.clientX;
    setFloatingEmojis(prev => [...prev, { id, emoji, x }]);
    
    if (navigator.vibrate) {
      navigator.vibrate([50, 20, 50]);
    }

    setTimeout(() => {
      setFloatingEmojis(prev => prev.filter(item => item.id !== id));
    }, 2000);
  };

  return (
    <>
      <AnimatePresence>
        {isVisible && (
          <motion.div
            initial={{ y: 100 }}
            animate={{ y: 0 }}
            exit={{ y: 100 }}
            className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50 bg-white border-4 border-black p-4 flex items-center gap-6 box-shadow-hard"
          >
            <span className="font-meme text-xl text-coral hidden md:inline">COMO VOCÊ TÁ SE SENTINDO? →</span>
            <div className="flex gap-4">
              {reactions.map((emoji) => (
                <motion.button
                  key={emoji}
                  whileHover={{ scale: 1.2, rotate: 10 }}
                  whileTap={{ scale: 0.8 }}
                  onClick={(e) => addReaction(emoji, e)}
                  className="text-3xl"
                >
                  {emoji}
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {floatingEmojis.map(({ id, emoji, x }) => (
          <motion.div
            key={id}
            initial={{ opacity: 1, y: window.innerHeight - 80, x }}
            animate={{ opacity: 0, y: -100, x: x + (Math.random() * 100 - 50) }}
            className="fixed text-5xl pointer-events-none z-[60]"
          >
            {emoji}
          </motion.div>
        ))}
      </AnimatePresence>
    </>
  );
}
