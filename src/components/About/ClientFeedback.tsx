'use client';

import React from 'react';
import { motion } from 'framer-motion';

const feedbacks = [
  {
    text: "Nikhil has an incredible eye for detail. The AI-generated campaigns felt as authentic and emotionally resonant as a live shoot.",
    author: "Creative Director",
    company: "Images Bazaar",
  },
  {
    text: "Working with Nikhil completely transformed how we approach our visual storytelling. The resulting imagery was stunning and perfectly aligned with our brand.",
    author: "Marketing Lead",
    company: "Prao",
  },
  {
    text: "A true visionary. The ability to manipulate light and narrative through AI tools is unmatched. Delivered beyond our expectations.",
    author: "Founder",
    company: "Travel Friend",
  }
];

export function ClientFeedback() {
  return (
    <section className="py-24 border-t border-white/5 mt-16">
      <div className="flex flex-col md:flex-row gap-12 md:gap-24">
        
        <div className="md:w-1/3">
          <motion.h3 
             initial={{ opacity: 0, y: 20 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             className="text-2xl font-serif text-white mb-4"
          >
            What They Say
          </motion.h3>
          <motion.p 
             initial={{ opacity: 0, y: 20 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             transition={{ delay: 0.1 }}
             className="text-zinc-500"
          >
            Feedback from trusted partners and agencies worldwide.
          </motion.p>
        </div>

        <div className="md:w-2/3 grid grid-cols-1 gap-12">
          {feedbacks.map((item, index) => (
             <motion.div 
               key={index}
               initial={{ opacity: 0, y: 30 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true, margin: "-50px" }}
               transition={{ duration: 0.6, delay: index * 0.15 }}
               className="flex flex-col"
             >
                <div className="text-xl md:text-2xl text-zinc-300 font-serif italic mb-6 leading-relaxed relative border-l border-zinc-800 pl-6">
                  {item.text}
                </div>
                <div className="pl-6">
                  <p className="text-sm font-medium text-white tracking-widest uppercase">{item.company}</p>
                  <p className="text-xs text-zinc-600 tracking-wider uppercase mt-1">{item.author}</p>
                </div>
             </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
