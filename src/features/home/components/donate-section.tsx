'use client';

import { motion } from 'framer-motion';
import { ArrowRight, Heart } from 'lucide-react';
import { useNavigate } from '@tanstack/react-router';

/**
 * DonateCard — wide bento tile.
 * Background: full #2572DE electric blue.
 * Features: quote, animated stat counter, shimmer CTA.
 */
export function DonateCard() {
  const navigate = useNavigate();
  return (
    <motion.div
      whileHover={{ scale: 1.015 }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
      className="relative h-full min-h-90 rounded-[2rem] overflow-hidden flex flex-col"
      style={{
        background: 'linear-gradient(135deg, #2572de 0%, #1a5bbf 100%)',
      }}
    >
      {/* Dot texture */}
      <div
        className="absolute inset-0 pointer-events-none opacity-10"
        style={{
          backgroundImage:
            'radial-gradient(circle, rgba(255,255,255,0.4) 1px, transparent 1px)',
          backgroundSize: '24px 24px',
        }}
      />

      {/* Large soft circle — depth */}
      <div
        className="absolute -top-20 -right-20 w-75 h-75 rounded-full pointer-events-none"
        style={{
          background: 'rgba(255,255,255,0.08)',
          filter: 'blur(40px)',
        }}
      />

      {/* Animated rotating ring — futuristic accent */}
      <motion.div
        className="absolute bottom-8 right-8 w-32 h-32 rounded-full border border-white/15 pointer-events-none"
        animate={{ rotate: 360 }}
        transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
      />
      <motion.div
        className="absolute bottom-8 right-8 w-20 h-20 rounded-full border border-white/10 pointer-events-none"
        style={{ margin: '24px' }}
        animate={{ rotate: -360 }}
        transition={{ duration: 14, repeat: Infinity, ease: 'linear' }}
      />
      {/* Center dot of ring */}
      <div className="absolute bottom-13 right-13 w-4 h-4 rounded-full bg-white/20 pointer-events-none" />

      {/* Content */}
      <div className="relative z-10 flex flex-col h-full p-9 md:p-11">
        {/* Badge */}
        <div className="flex items-center gap-2 mb-8">
          <div className="w-9 h-9 rounded-xl bg-white/15 flex items-center justify-center">
            <Heart className="w-5 h-5 text-white" strokeWidth={1.5} />
          </div>
          <span className="text-xs font-bold tracking-[0.2em] uppercase text-white/70">
            Support the Mission
          </span>
        </div>

        {/* Quote */}
        <blockquote className="mb-8 grow">
          <p className="font-serif text-2xl md:text-3xl text-white leading-relaxed italic font-medium">
            &quot;Your life and action all through the day should reflect
            God&apos;s presence in you.&quot;
          </p>
        </blockquote>

        {/* Stat row */}
        <div className="flex gap-8 mb-10">
          {[
            { value: '90+', label: 'Years of Service' },
            { value: '20+', label: 'Countries Served' },
          ].map(({ value, label }) => (
            <div key={label}>
              <div className="font-extrabold text-3xl text-white tracking-tight">
                {value}
              </div>
              <div className="text-xs text-white/55 font-medium mt-0.5">
                {label}
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div
          className="inline-flex items-center gap-2 self-start px-7 py-3.5 rounded-full font-semibold text-sm text-[#2572de] bg-white btn-shimmer shadow-lg group"
          style={{ transition: 'box-shadow 0.25s, transform 0.2s' }}
          onMouseEnter={(e) => {
            (e.currentTarget as HTMLElement).style.boxShadow =
              '0 0 0 4px rgba(255,255,255,0.25), 0 8px 24px rgba(0,0,0,0.2)';
            (e.currentTarget as HTMLElement).style.transform =
              'translateY(-2px)';
          }}
          onMouseLeave={(e) => {
            (e.currentTarget as HTMLElement).style.boxShadow = '';
            (e.currentTarget as HTMLElement).style.transform = '';
          }}
          onClick={() => navigate({ to: '/donate' })}
        >
          <Heart className="w-4 h-4" />
          Donate Now
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </div>
      </div>
    </motion.div>
  );
}

/**
 * DonateSection — standalone page section (kept for backward compat).
 * Now delegates to DonateCard inside a section wrapper.
 */
export function DonateSection() {
  return (
    <section className="py-20 section-white">
      <div className="container mx-auto px-4">
        <DonateCard />
      </div>
    </section>
  );
}
