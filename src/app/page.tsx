
"use client"

import React, { useState, useEffect } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import LoadingScreen from '@/components/LoadingScreen';
import HeroSection from '@/components/HeroSection';
import FactCards from '@/components/FactCards';
import LetterSection from '@/components/LetterSection';
import Timeline from '@/components/Timeline';
import PhotoDump from '@/components/PhotoDump';
import ClosingSection from '@/components/ClosingSection';
import ReactionBar from '@/components/ReactionBar';

export default function Home() {
  const [isLoading, setIsLoading] = useState(true);
  const [name] = useState('Jessica'); // USER: Troque pelo nome dela
  const [sender] = useState('Seu Amor'); // USER: Troque pelo seu nome

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <main className="relative min-h-screen flex flex-col overflow-x-hidden">
      <AnimatePresence mode="wait">
        {isLoading ? (
          <LoadingScreen key="loading" onFinished={() => setIsLoading(false)} />
        ) : (
          <motion.div
            key="content"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col flex-grow"
          >
            {/* Scroll Progress Bar */}
            <motion.div
              className="fixed top-0 left-0 right-0 h-1.5 bg-coral z-[100] origin-left"
              style={{ scaleX }}
            />

            <section id="hero">
              <HeroSection recipientName={name} />
            </section>

            <section id="facts" className="bg-background py-20">
              <FactCards />
            </section>

            <section id="letter">
              <LetterSection senderName={sender} />
            </section>

            <section id="timeline" className="bg-background py-20 overflow-hidden">
              <Timeline />
            </section>

            <section id="gallery" className="bg-background py-20">
              <PhotoDump />
            </section>

            <section id="closing">
              <ClosingSection senderName={sender} />
            </section>

            {/* Agora o ReactionBar é o rodapé final da página */}
            <ReactionBar />
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
