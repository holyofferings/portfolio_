'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/UI/Button';

export function ContactForm() {
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');
    // Simulate network request
    setTimeout(() => setStatus('success'), 2000);
  };

  if (status === 'success') {
    return (
      <motion.div 
        initial={{ opacity: 0 }} 
        animate={{ opacity: 1 }} 
        className="p-8 border border-white/10 bg-zinc-900/50 rounded-sm text-center"
      >
        <h3 className="text-2xl font-serif text-white mb-4">Message Sent</h3>
        <p className="text-zinc-400">Thank you for reaching out. I will get back to you within 48 hours.</p>
        <Button 
          variant="outline" 
          onClick={() => setStatus('idle')} 
          className="mt-8 border-white/20 text-white hover:bg-white/10"
        >
          Send Another Message
        </Button>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-6 w-full max-w-2xl">
      <div className="flex flex-col md:flex-row gap-6">
        <div className="flex flex-col gap-2 flex-1 relative group">
          <input
            type="text"
            id="name"
            required
            className="w-full bg-transparent border-b border-white/20 px-0 py-3 text-white placeholder:text-zinc-600 focus:outline-none focus:border-white transition-colors peer"
            placeholder="Your Name"
          />
        </div>
        <div className="flex flex-col gap-2 flex-1 relative group">
          <input
            type="email"
            id="email"
            required
            className="w-full bg-transparent border-b border-white/20 px-0 py-3 text-white placeholder:text-zinc-600 focus:outline-none focus:border-white transition-colors peer"
            placeholder="Your Email"
          />
        </div>
      </div>
      
      <div className="flex flex-col gap-2 relative group mt-4">
        <input
          type="text"
          id="subject"
          className="w-full bg-transparent border-b border-white/20 px-0 py-3 text-white placeholder:text-zinc-600 focus:outline-none focus:border-white transition-colors peer"
          placeholder="Subject / Project Type"
        />
      </div>

      <div className="flex flex-col gap-2 relative group mt-4">
        <textarea
          id="message"
          required
          rows={5}
          className="w-full bg-transparent border-b border-white/20 px-0 py-3 text-white placeholder:text-zinc-600 focus:outline-none focus:border-white transition-colors resize-none peer"
          placeholder="Tell me about your project..."
        />
      </div>

      <div className="mt-8">
        <Button
          type="submit"
          size="lg"
          disabled={status === 'submitting'}
          className="w-full sm:w-auto rounded-none bg-white text-black hover:bg-zinc-200 uppercase tracking-widest text-xs font-semibold px-12"
        >
          {status === 'submitting' ? 'Sending...' : 'Send Message'}
        </Button>
      </div>
    </form>
  );
}
