import React from 'react';
import HeroSection from '@/components/Home/HeroSection';
import FeaturedWorks from '@/components/Home/FeaturedWorks';
import AboutSnippet from '@/components/Home/AboutSnippet';

export default function Home() {
  return (
    <div className="flex flex-col flex-1 w-full bg-background">
      <HeroSection />
      
      {/* Decorative transition line */}
      <div className="w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent my-12" />
      
      <FeaturedWorks />
      
      <div className="w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent my-12" />
      
      <AboutSnippet />
    </div>
  );
}
