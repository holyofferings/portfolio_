'use client';

import React from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { Download } from 'lucide-react';

export default function AboutSnippet() {
  return (
    <section className="py-24 md:py-32 bg-[#050505] border-t border-white/5 relative overflow-hidden">
      <div className="container mx-auto px-6 md:px-12 flex flex-col lg:flex-row items-center gap-12 lg:gap-24">

        {/* Abstract shape/image placeholder */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1 }}
          className="w-full lg:w-5/12 aspect-[4/5] bg-zinc-900 overflow-hidden relative"
        >
          <div
            className="absolute inset-0 bg-cover bg-center opacity-80 mix-blend-luminosity hover:mix-blend-normal transition-all duration-700"
            style={{ backgroundImage: "url('https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=1500&auto=format&fit=crop')" }}
          />
        </motion.div>

        {/* Content */}
        <div className="w-full lg:w-7/12 flex flex-col items-start text-left">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-5xl lg:text-6xl font-serif text-white mb-8 tracking-tight"
          >
            Behind the <span className="italic text-zinc-400">lens</span>.
          </motion.h2>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-zinc-400 text-lg md:text-xl leading-relaxed mb-12 max-w-xl space-y-6"
          >
            <p>
              I am an AI visual artist and storyteller creating high-end imagery,
              promotional visuals, and campaign content designed for modern digital platforms.
            </p>
            <p className="text-base text-zinc-500">
              My work blends the language of photography, cinema, and design — using
              AI as a creative instrument to build visuals that feel authentic,
              intentional, and commercially powerful.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="w-full grid grid-cols-1 md:grid-cols-2 gap-8 border-t border-white/10 pt-10 mb-12"
          >
            <div>
              <h4 className="text-xs uppercase tracking-widest text-zinc-500 mb-2">Location</h4>
              <p className="text-lg text-white font-serif">New Delhi, India</p>
            </div>
            <div>
              <h4 className="text-xs uppercase tracking-widest text-zinc-500 mb-2">Direct Inquiry</h4>
              <a href="mailto:holyofferings22@gmail.com" className="text-lg text-white font-serif hover:text-zinc-400 transition-colors">
                holyofferings22@gmail.com
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <Link
              href="/about"
              className="group relative inline-flex items-center justify-center px-8 py-4 font-serif text-lg text-white before:absolute before:inset-0 before:border before:border-white/20 before:transition-all hover:before:bg-white hover:text-black hover:before:scale-105 duration-500"
            >
              <span className="relative z-10 transition-colors">Read Full Story</span>
            </Link>

            <a
              href="/NikhilPrasad_AI_DEV.pdf"
              download
              className="group relative inline-flex items-center justify-center gap-2 px-8 py-4 font-serif text-lg text-white border border-transparent hover:border-white/20 transition-all duration-500"
            >
              <Download size={18} className="text-zinc-400 group-hover:text-white transition-colors" />
              <span className="relative z-10 transition-colors text-zinc-400 group-hover:text-white">Download CV</span>
            </a>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
