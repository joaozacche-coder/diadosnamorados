"use client"

import React, { useState, useCallback } from 'react';

type Heart = {
  id: number;
  x: number;
  y: number;
  size: number;
  rotation: number;
  delay: number;
};

export const HeartBurst = () => {
  const [hearts, setHearts] = useState<Heart[]>([]);

  const trigger = useCallback((x: number, y: number) => {
    const newHearts: Heart[] = Array.from({ length: 12 }).map((_, i) => ({
      id: Date.now() + i,
      x: x + (Math.random() - 0.5) * 100,
      y: y + (Math.random() - 0.5) * 100,
      size: Math.random() * 20 + 10,
      rotation: Math.random() * 360,
      delay: Math.random() * 0.2,
    }));
    
    setHearts(prev => [...prev, ...newHearts]);
    
    // Clear hearts after animation
    setTimeout(() => {
      setHearts(prev => prev.filter(h => !newHearts.find(nh => nh.id === h.id)));
    }, 1500);

    if (navigator.vibrate) {
      navigator.vibrate([100]);
    }
  }, []);

  return (
    <>
      <div className="fixed inset-0 pointer-events-none z-[60]">
        {hearts.map(heart => (
          <div
            key={heart.id}
            className="absolute transition-all duration-1000 ease-out animate-in fade-out zoom-out"
            style={{
              left: heart.x,
              top: heart.y,
              transform: `rotate(${heart.rotation}deg)`,
              opacity: 0,
            }}
          >
            <svg
              width={heart.size}
              height={heart.size}
              viewBox="0 0 24 24"
              fill="#E8A0A0"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
          </div>
        ))}
      </div>
      <style jsx global>{`
        .trigger-burst {
          cursor: pointer;
        }
      `}</style>
    </>
  );
};

export default trigger;
