'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-black py-16 md:py-24 border-t border-white/10 mt-auto">
      <div className="container mx-auto px-6 md:px-12 flex flex-col items-center text-center">

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-12"
        >
          <span className="font-serif text-3xl md:text-5xl tracking-widest text-white select-none relative inline-block group mb-6">
            Nikhil Prasad
            <span className="absolute -bottom-2 left-0 w-0 h-[1px] bg-white transition-all duration-500 group-hover:w-full"></span>
          </span>
          <p className="text-zinc-500 max-w-sm mx-auto">
            Capturing light, emotion, and architectural beauty across the globe.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex gap-8 mb-16"
        >
          {['Instagram', 'Twitter', 'Behance', 'LinkedIn'].map((social) => (
            <a
              key={social}
              href="#"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm uppercase tracking-widest text-zinc-400 hover:text-white transition-colors"
            >
              {social}
            </a>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="w-full flex flex-col md:flex-row justify-between items-center pt-8 border-t border-white/5 text-xs tracking-wider text-zinc-600"
        >
          <p>© {currentYear} Nikhil Prasad. All rights reserved.</p>
          <div className="flex gap-4 mt-4 md:mt-0">
            <Link href="/privacy" className="hover:text-zinc-400 transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-zinc-400 transition-colors">Terms of Service</Link>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
