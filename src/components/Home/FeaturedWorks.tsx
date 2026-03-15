'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { SectionHeading } from '@/components/UI/SectionHeading';
import Image from 'next/image';
import Link from 'next/link';

const featuredProjects = [
  {
    id: 1,
    title: 'Editorial Noir',
    category: 'Fashion',
    image: '/Users/nikhilprasad/Downloads/gen-0n6so9xmmqq94i0.png',
    link: '/portfolio/editorial-noir',
  },
  {
    id: 2,
    title: 'Silent Echoes',
    category: 'Landscape',
    image: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?q=80&w=1500&auto=format&fit=crop',
    link: '/portfolio/silent-echoes',
  },
  {
    id: 3,
    title: 'Urban Geometry',
    category: 'Architecture',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1500&auto=format&fit=crop',
    link: '/portfolio/urban-geometry',
  },
  {
    id: 4,
    title: 'The Golden Hour',
    category: 'Portrait',
    image: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?q=80&w=1500&auto=format&fit=crop',
    link: '/portfolio/golden-hour',
  },
];

export default function FeaturedWorks() {
  return (
    <section className="py-24 md:py-32 bg-background relative z-20">
      <div className="container mx-auto px-6 md:px-12">
        <SectionHeading
          title="Selected Works"
          subtitle="A curated collection of recent photography projects exploring light, shadow, and human connection."
          align="left"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 lg:gap-16 mt-16">
          {featuredProjects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              className={`group flex flex-col ${index % 2 !== 0 ? 'md:mt-24' : ''}`}
            >
              <Link href={project.link} className="relative aspect-[4/5] overflow-hidden bg-zinc-900 w-full rounded-sm">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105 group-hover:opacity-80"
                />
              </Link>

              <div className="mt-6 flex flex-col gap-2">
                <p className="text-xs uppercase tracking-widest text-zinc-500">{project.category}</p>
                <div className="flex justify-between items-center border-b border-white/10 pb-4">
                  <h3 className="text-2xl font-serif text-white group-hover:text-zinc-300 transition-colors">
                    {project.title}
                  </h3>
                  <motion.span
                    className="text-zinc-500 group-hover:text-white transition-colors"
                    initial={{ x: -10, opacity: 0 }}
                    whileInView={{ x: 0, opacity: 1 }}
                    transition={{ delay: 0.5 }}
                  >
                    →
                  </motion.span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-24 flex justify-center">
          <Link
            href="/portfolio"
            className="group relative inline-flex items-center justify-center px-8 py-4 font-serif text-lg text-white before:absolute before:inset-0 before:border before:border-white/20 before:rounded-sm before:transition-all hover:before:bg-white hover:text-black hover:before:scale-x-105 hover:before:scale-y-110 duration-500"
          >
            <span className="relative z-10 transition-colors">View Complete Portfolio</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
