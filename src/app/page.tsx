"use client"

import React, { useState, useRef } from 'react';
import dynamic from 'next/dynamic';
import HeroSection from '@/components/HeroSection';
import LetterSection from '@/components/LetterSection';
import TimelineSection from '@/components/TimelineSection';
import GallerySection from '@/components/GallerySection';
import ClosingSection from '@/components/ClosingSection';
import ScrollTracker from '@/components/ScrollTracker';
import { HeartBurst } from '@/components/HeartBurst';

// Dynamic import for client-only components
const PetalCursor = dynamic(() => import('@/components/PetalCursor'), { ssr: false });

export default function Home() {
  const [recipientName] = useState('Mariana'); // USER: Replace with your loved one's name
  const [senderName] = useState('Teu Amor'); // USER: Replace with your name
  
  const [hearts, setHearts] = useState<{ id: number; x: number; y: number; size: number; rotation: number }[]>([]);

  const handleHeartBurst = (x: number, y: number) => {
    const newHearts = Array.from({ length: 12 }).map((_, i) => ({
      id: Date.now() + i,
      x: x + (Math.random() - 0.5) * 200,
      y: y + (Math.random() - 0.5) * 200,
      size: Math.random() * 20 + 20,
      rotation: Math.random() * 360,
    }));
    
    setHearts(prev => [...prev, ...newHearts]);
    
    if (navigator.vibrate) {
      navigator.vibrate([100]);
    }

    setTimeout(() => {
      setHearts(prev => prev.filter(h => !newHearts.find(nh => nh.id === h.id)));
    }, 1500);
  };

  return (
    <main className="relative min-h-screen">
      <div className="noise-overlay" />
      <PetalCursor />
      <ScrollTracker />

      {/* Heart Burst Container */}
      <div className="fixed inset-0 pointer-events-none z-[100]">
        {hearts.map(heart => (
          <div
            key={heart.id}
            className="absolute animate-in fade-out zoom-out transition-all duration-1000 ease-out"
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
              className="drop-shadow-sm"
            >
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
          </div>
        ))}
      </div>

      <div id="hero">
        <HeroSection recipientName={recipientName} onHeartClick={handleHeartBurst} />
      </div>

      <div id="letter">
        <LetterSection senderName={senderName} />
      </div>

      <div id="timeline">
        <TimelineSection />
      </div>

      <div id="gallery">
        <GallerySection />
      </div>

      <div id="closing">
        <ClosingSection senderName={senderName} />
      </div>
    </main>
  );
}
