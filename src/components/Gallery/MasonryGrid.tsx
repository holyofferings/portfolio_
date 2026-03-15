'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';

interface MasonryImage {
  id: string;
  src: string;
  alt: string;
  aspectRatio: number; // e.g., 1.5, 0.75
}

interface MasonryGridProps {
  images: MasonryImage[];
}

export function MasonryGrid({ images }: MasonryGridProps) {
  const [columns, setColumns] = useState(3);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 640) setColumns(1);
      else if (window.innerWidth < 1024) setColumns(2);
      else setColumns(3);
    };

    handleResize(); // Initial setup
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Distribute images into columns
  const columnData: MasonryImage[][] = Array.from({ length: columns }, () => []);
  
  images.forEach((img, index) => {
    columnData[index % columns].push(img);
  });

  return (
    <div className="flex gap-4 md:gap-6 lg:gap-8 w-full">
      {columnData.map((column, colIndex) => (
        <div key={colIndex} className="flex flex-col gap-4 md:gap-6 lg:gap-8 flex-1">
          {column.map((img, imgIndex) => {
             const globalIndex = images.findIndex(i => i.id === img.id)
             return (
            <motion.div
              key={img.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "50px" }}
              transition={{ 
                duration: 0.7, 
                delay: (colIndex * 0.1) + (imgIndex * 0.1),
                ease: "easeOut" 
              }}
              className="relative w-full overflow-hidden group rounded-sm bg-zinc-900 cursor-zoom-in"
              style={{ aspectRatio: img.aspectRatio }}
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover transition-all duration-700 md:group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/0 md:group-hover:bg-black/20 transition-colors duration-500" />
            </motion.div>
          )})}
        </div>
      ))}
    </div>
  );
}
