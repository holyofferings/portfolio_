'use client';

import React from 'react';
import { motion } from 'framer-motion';

const journeySteps = [
  {
    year: "2024 — Present",
    role: "AI Visual Artist & AI Creative Director",
    description: "Leading visual storytelling concepts using advanced generative AI workflows for global ad campaigns, high-end editorial shoots, and brand identities."
  },
  {
    year: "2021 — 2023",
    role: "Senior Retoucher & Compositor",
    description: "Specialized in high-end photo manipulation, color grading, and complex compositing for major commercial photography studios."
  },
  {
    year: "2018 — 2020",
    role: "Digital Artist & Visual Designer",
    description: "Began focusing heavily on digital post-production, blending traditional photography aesthetics with emergent digital rendering techniques."
  }
];

export function JourneyTimeline() {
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
            The Journey
          </motion.h3>
          <motion.p 
             initial={{ opacity: 0, y: 20 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             transition={{ delay: 0.1 }}
             className="text-zinc-500"
          >
            A timeline of creative evolution.
          </motion.p>
        </div>

        <div className="md:w-2/3 flex flex-col gap-16">
          {journeySteps.map((step, index) => (
             <motion.div 
               key={index}
               initial={{ opacity: 0, y: 30 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true, margin: "-50px" }}
               transition={{ duration: 0.6, delay: index * 0.15 }}
               className="relative grid grid-cols-1 md:grid-cols-[150px_1fr] gap-4 md:gap-12"
             >
                <div className="text-sm font-medium text-zinc-500 tracking-widest pt-1">
                  {step.year}
                </div>
                
                <div className="flex flex-col">
                  <h4 className="text-xl text-white font-serif mb-3">
                    {step.role}
                  </h4>
                  <p className="text-zinc-400 leading-relaxed max-w-lg">
                    {step.description}
                  </p>
                </div>
             </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
