'use client';

import React from 'react';
import { SectionHeading } from '@/components/UI/SectionHeading';
import { ContactForm } from '@/components/Forms/ContactForm';
import Image from 'next/image';

export default function ContactPage() {
  return (
    <div className="pt-32 pb-24 md:pt-40 md:pb-32 bg-background flex-1">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex flex-col lg:flex-row gap-16 xl:gap-24">

          {/* Contact Info & Image */}
          <div className="w-full lg:w-5/12 flex flex-col items-start text-left">
            <SectionHeading
              title="Let's create together."
              align="left"
              className="mb-8"
            />

            <p className="text-zinc-400 text-lg md:text-xl leading-relaxed mb-12 max-w-md">
              Continuously exploring new creative directions and collaborations with brands, studios, and storytellers around the world.
            </p>

            <div className="flex flex-col gap-8 mb-16 text-zinc-300">
              <div>
                <h4 className="text-sm uppercase tracking-widest text-zinc-500 mb-2">Email Inquiries</h4>
                <a href="mailto:studio@nocturne.com" className="text-xl font-serif text-white hover:text-zinc-400 transition-colors">
                  holyofferings22@gmail.com
                </a>
              </div>
              <div>
                <h4 className="text-sm uppercase tracking-widest text-zinc-500 mb-2">Current Company</h4>
                <p className="text-lg">Images Bazaar</p>
              </div>
            </div>

            <div className="relative w-full aspect-[4/3] bg-zinc-900 overflow-hidden rounded-sm hidden lg:block grayscale pt-64">
              <Image
                src="https://images.unsplash.com/photo-1517409080517-10499e4693a1?q=80&w=1500&auto=format&fit=crop"
                alt="Contact studio abstract"
                fill
                sizes="(max-width: 1024px) 100vw, 30vw"
                className="object-cover opacity-60"
              />
            </div>
          </div>

          {/* Form */}
          <div className="w-full lg:w-7/12 mt-8 lg:mt-32">
            <h3 className="text-2xl font-serif text-white mb-8 border-b border-white/10 pb-4">
              Direct Inquiry
            </h3>
            <ContactForm />
          </div>

        </div>
      </div>
    </div>
  );
}
