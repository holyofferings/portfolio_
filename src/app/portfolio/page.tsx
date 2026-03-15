'use client';

import React from 'react';
import { SectionHeading } from '@/components/UI/SectionHeading';
import { MasonryGrid } from '@/components/Gallery/MasonryGrid';

const portfolioImages = [
  { id: '1', src: 'https://images.unsplash.com/photo-1542385151-efd9000785a0?q=80&w=1500&auto=format&fit=crop', alt: 'Fashion Editorial 1', aspectRatio: 0.75 },
  { id: '2', src: 'https://images.unsplash.com/photo-1510166089176-b57564a542b1?q=80&w=1500&auto=format&fit=crop', alt: 'Portraiture 1', aspectRatio: 1.5 },
  { id: '3', src: 'https://images.unsplash.com/photo-1506744626753-1fa44df31c7f?q=80&w=1500&auto=format&fit=crop', alt: 'Landscape 1', aspectRatio: 0.66 },
  { id: '4', src: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?q=80&w=1500&auto=format&fit=crop', alt: 'Landscape 2', aspectRatio: 1.33 },
  { id: '5', src: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1500&auto=format&fit=crop', alt: 'Architecture 1', aspectRatio: 0.8 },
  { id: '6', src: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?q=80&w=1500&auto=format&fit=crop', alt: 'Portraiture 2', aspectRatio: 1.25 },
  { id: '7', src: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1500&auto=format&fit=crop', alt: 'Portraiture 3', aspectRatio: 0.75 },
  { id: '8', src: 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?q=80&w=1500&auto=format&fit=crop', alt: 'Travel 1', aspectRatio: 1.5 },
  { id: '9', src: 'https://images.unsplash.com/photo-1554046920-90dcac471c26?q=80&w=1400&auto=format&fit=crop', alt: 'Abstract 1', aspectRatio: 1.0 },
];

export default function PortfolioPage() {
  return (
    <div className="pt-32 pb-24 md:pt-40 md:pb-32 container mx-auto px-6 md:px-12">
      <SectionHeading 
        title="Portfolio" 
        subtitle="An ongoing exploration of light, forms, and vulnerability. Selected works from 2018–Present."
        align="center"
        className="mb-20"
      />
      
      {/* Filters (Mockup for now) */}
      <div className="flex justify-center gap-6 mb-16 overflow-x-auto pb-4 hide-scrollbar">
        {['All', 'Editorial', 'Portrait', 'Landscape', 'Architecture'].map((category, i) => (
          <button 
            key={category}
            className={`text-sm uppercase tracking-widest px-4 py-2 whitespace-nowrap transition-colors ${i === 0 ? 'text-white border-b border-white' : 'text-zinc-500 hover:text-zinc-300'}`}
          >
            {category}
          </button>
        ))}
      </div>

      <MasonryGrid images={portfolioImages} />
    </div>
  );
}
