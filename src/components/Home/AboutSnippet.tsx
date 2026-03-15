'use client';

import React from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';

export default function AboutSnippet() {
  return (
    <section className="py-24 md:py-32 bg-[#050505] border-t border-white/5 relative overflow-hidden">
      <div className="container mx-auto px-6 md:px-12 flex flex-col md:flex-row items-center gap-12 md:gap-24">
        
        {/* Abstract shape/image placeholder */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1 }}
          className="w-full md:w-1/2 aspect-square max-w-md bg-zinc-900 rounded-full overflow-hidden relative"
        >
          <div 
            className="absolute inset-0 bg-cover bg-center opacity-80 mix-blend-luminosity hover:mix-blend-normal transition-all duration-700"
            style={{ backgroundImage: "url('https://images.unsplash.com/photo-1554046920-90dcac471c26?q=80&w=1400&auto=format&fit=crop')" }}
          />
        </motion.div>

        {/* Content */}
        <div className="w-full md:w-1/2 flex flex-col items-start text-left">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-3xl md:text-5xl font-serif text-white mb-6"
          >
            The art of <span className="italic text-zinc-400">seeing</span>.
          </motion.h2>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-zinc-400 text-lg md:text-xl leading-relaxed mb-8 max-w-lg"
          >
            I am a visual artist based in New York, specializing in capturing raw emotion 
            and fleeting moments. With over a decade of experience, my work explores the 
            intersection between light, shadow, and human connection.
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
             <Link 
              href="/about" 
              className="text-white border-b border-white hover:text-zinc-400 hover:border-zinc-400 pb-1 transition-colors uppercase tracking-widest text-sm font-medium inline-block"
            >
              Read Full Story
            </Link>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
