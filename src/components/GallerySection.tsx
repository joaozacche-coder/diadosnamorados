"use client"

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import { Heart, X } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const GallerySection = () => {
  const [selectedImage, setSelectedImage] = useState<typeof PlaceHolderImages[0] | null>(null);

  return (
    <section className="py-24 px-6 md:px-12 bg-transparent max-w-6xl mx-auto">
      <div className="text-center mb-16">
        <h2 className="font-headline italic text-4xl md:text-5xl text-[#2C1810]">nossos momentos</h2>
      </div>

      <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
        {PlaceHolderImages.map((img, idx) => (
          <motion.div
            key={img.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1 }}
            className="relative group cursor-pointer overflow-hidden rounded-2xl shadow-lg break-inside-avoid"
            onClick={() => setSelectedImage(img)}
          >
            <Image
              src={img.imageUrl}
              alt={img.description}
              width={600}
              height={800}
              className="w-full h-auto transition-transform duration-700 group-hover:scale-110"
              data-ai-hint={img.imageHint}
            />
            <div className="absolute inset-0 bg-[#E8A0A0]/0 group-hover:bg-[#E8A0A0]/20 transition-all duration-500 flex items-center justify-center opacity-0 group-hover:opacity-100">
              <div className="bg-white/80 p-3 rounded-full backdrop-blur-sm">
                <Heart className="w-6 h-6 text-[#E8A0A0] fill-[#E8A0A0]" />
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-[#FDF6EE]/95 backdrop-blur-md flex items-center justify-center p-6"
            onClick={() => setSelectedImage(null)}
          >
            <button 
              className="absolute top-8 right-8 text-[#2C1810] hover:scale-110 transition-transform"
              onClick={() => setSelectedImage(null)}
            >
              <X className="w-10 h-10" />
            </button>
            
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative max-w-4xl w-full flex flex-col items-center"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="bg-white p-4 rounded-xl shadow-2xl">
                <Image
                  src={selectedImage.imageUrl}
                  alt={selectedImage.description}
                  width={1200}
                  height={800}
                  className="rounded-lg max-h-[70vh] w-auto object-contain"
                  data-ai-hint={selectedImage.imageHint}
                />
              </div>
              <p className="mt-8 font-headline italic text-3xl text-[#2C1810]">
                {selectedImage.description}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default GallerySection;
