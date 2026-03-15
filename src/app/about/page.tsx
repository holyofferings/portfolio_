'use client';

import React from 'react';
import Image from 'next/image';
import { SectionHeading } from '@/components/UI/SectionHeading';
import { Button } from '@/components/UI/Button';
import Link from 'next/link';
import { JourneyTimeline } from '@/components/About/JourneyTimeline';
import { ClientFeedback } from '@/components/About/ClientFeedback';

export default function AboutPage() {
  return (
    <div className="pt-32 pb-24 md:pt-40 md:pb-32 bg-background">
      <div className="container mx-auto px-6 md:px-12">

        {/* Hero Section of About Page */}
        <div className="flex flex-col md:flex-row gap-16 items-start">

          <div className="w-full md:w-5/12 sticky top-32">
            <div className="aspect-[3/4] relative rounded-sm overflow-hidden bg-zinc-900 w-full mb-8">
              <Image
                src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=1500&auto=format&fit=crop"
                alt="Portrait of the Photographer"
                fill
                sizes="(max-width: 768px) 100vw, 40vw"
                className="object-cover"
              />
            </div>
            <p className="text-sm uppercase tracking-widest text-zinc-500 text-center md:text-left">
              © 2018—2024 / Studio Portrait
            </p>
          </div>

          <div className="w-full md:w-7/12 flex flex-col pt-8 md:pt-0">
            <h1 className="text-5xl md:text-6xl font-serif text-white mb-12 tracking-tight">
              A decade behind the <span className="italic text-zinc-400">Storytelling</span>.
            </h1>

            <div className="prose prose-invert prose-lg text-zinc-400">
              <p>
                My journey into imagery didn’t begin behind a traditional camera — it began with a
                fascination for how ideas can become visuals.
                I became deeply interested in how light, composition, and emotion shape a story,
                and how emerging AI tools could transform imagination into cinematic imagery.
              </p>
              <br />
              <p>
                Over the years, that curiosity evolved into a craft.
                Today, I work as an AI visual artist creating high-end imagery,
                promotional visuals, and AI-driven campaign content designed for brands, agencies,
                and modern digital platforms. My work blends the language of photography, cinema, and
                design — using AI as a creative instrument to build visuals that feel authentic,
                intentional, and commercially powerful.
              </p>
              <br />
              <h3 className="text-2xl font-serif text-white mt-8 mb-4">Philosophy</h3>
              <p>
                Great visuals are not just generated — they are designed.

                They require an understanding of composition, light behavior, human emotion, and
                narrative clarity. I approach AI creation the same way a photographer approaches a frame or a director
                approaches a scene: carefully crafting every detail so the final image feels natural, believable, and
                meaningful.
              </p>
            </div>

            <div className="mt-16 border-t border-white/10 pt-16">
              <h3 className="text-xl font-serif text-white mb-8 tracking-wide uppercase">Select Clients & Publications</h3>
              <ul className="grid grid-cols-2 md:grid-cols-3 gap-2 text-zinc-500 font-medium">
                <li>Prao</li>
                <li>Images Bazaar</li>
                <li>Travel Friend</li>
              </ul>
            </div>

            <div className="mt-20">
              <Button asChild size="lg" className="rounded-full bg-white text-black hover:bg-zinc-200">
                <Link href="/contact">Send Message</Link>
              </Button>
            </div>
            
            <JourneyTimeline />
            <ClientFeedback />

          </div>

        </div>

      </div>
    </div>
  );
}
