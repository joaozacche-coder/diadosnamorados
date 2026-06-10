
"use client"

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

const photos = Array.from({ length: 8 }).map((_, i) => ({
  id: i + 1,
  rotate: Math.random() * 8 - 4,
  radius: i % 3 === 0 ? 'rounded-full' : i % 2 === 0 ? 'rounded-none' : 'rounded-3xl'
}));

export default function PhotoDump() {
  const [selected, setSelected] = useState<number | null>(null);

  return (
    <div className="max-w-7xl mx-auto px-6">
      <div className="mb-16 text-center md:text-left">
        <h2 className="font-accent text-6xl md:text-8xl text-coral leading-none mb-2">
          foto dump 📸
        </h2>
        <p className="font-body text-xl text-muted-foreground">
          momentos aleatórios que eu amo
        </p>
      </div>

      <div className="columns-2 md:columns-3 lg:columns-4 gap-8 space-y-8">
        {photos.map((item) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            whileHover={{
              rotate: 0,
              scale: 1.06,
              border: "4px solid #0D0D0D",
              zIndex: 10,
              filter: "hue-rotate(15deg)"
            }}
            transition={{ type: "spring", stiffness: 300 }}
            style={{ rotate: `${item.rotate}deg` }}
            onClick={() => setSelected(item.id)}
            className={`aspect-square bg-muted border-2 border-black flex items-center justify-center cursor-pointer overflow-hidden relative ${item.radius} box-shadow-hard`}
          >
            <div className="text-center p-4">
              <span className="font-meme text-4xl text-black/20">#{item.id}</span>
              <div className="text-[10px] font-body text-black/10">/PHOTOS/FOTO-{item.id}.JPG</div>
            </div>
            {/* Glitch Effect on hover is handled by filter transition in tailwind */}
          </motion.div>
        ))}
      </div>

      <AnimatePresence>
        {selected !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-[200] bg-black/90 backdrop-blur-md flex items-center justify-center p-4 md:p-12"
          >
            <button
              onClick={() => setSelected(null)}
              className="absolute top-8 right-8 text-white hover:scale-110 transition-transform"
            >
              <X className="w-12 h-12" />
            </button>

            <motion.div
              initial={{ scale: 0.8, rotate: -5 }}
              animate={{ scale: 1, rotate: 0 }}
              exit={{ scale: 0.8, rotate: 5 }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-4xl w-full aspect-square bg-muted border-8 border-white box-shadow-hard flex items-center justify-center"
            >
              <div className="text-center">
                <span className="font-meme text-9xl text-black/10">#{selected}</span>
                <p className="font-headline font-bold text-white/40 mt-4 uppercase">momentos memoráveis</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
