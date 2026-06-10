"use client"

import React, { useEffect, useState } from 'react';

const PetalCursor = () => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    setIsMobile(window.innerWidth < 768);
    if (window.innerWidth < 768) return;

    const petals: HTMLDivElement[] = [];
    const petalCount = 8;
    
    for (let i = 0; i < petalCount; i++) {
      const petal = document.createElement('div');
      petal.className = 'petal fixed pointer-events-none opacity-0 transition-opacity duration-300';
      petal.innerHTML = `<svg width="15" height="15" viewBox="0 0 100 100" fill="#E8A0A0"><path d="M50,0 C70,30 100,50 100,75 C100,90 85,100 50,100 C15,100 0,90 0,75 C0,50 30,30 50,0 Z" /></svg>`;
      document.body.appendChild(petal);
      petals.push(petal);
    }

    let mouseX = 0;
    let mouseY = 0;
    let petalPositions = petals.map(() => ({ x: 0, y: 0 }));

    const handleMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };

    const animate = () => {
      petalPositions.forEach((pos, i) => {
        const targetX = i === 0 ? mouseX : petalPositions[i - 1].x;
        const targetY = i === 0 ? mouseY : petalPositions[i - 1].y;
        
        pos.x += (targetX - pos.x) * 0.15;
        pos.y += (targetY - pos.y) * 0.15;
        
        const petal = petals[i];
        if (petal) {
          petal.style.transform = `translate(${pos.x + 10}px, ${pos.y + 10}px) rotate(${i * 15}deg)`;
          petal.style.opacity = '0.4';
        }
      });
      requestAnimationFrame(animate);
    };

    window.addEventListener('mousemove', handleMouseMove);
    animate();

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      petals.forEach(p => p.remove());
    };
  }, []);

  return null;
};

export default PetalCursor;
