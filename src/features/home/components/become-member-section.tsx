'use client';

import { motion } from 'framer-motion';
import { Link } from '@tanstack/react-router';
import { ArrowRight, Users, Star } from 'lucide-react';

/**
 * BecomeMemberCard — tall bento tile.
 * Background: #1E1E1E near-black (dark contrast to blue Donate card).
 * Features: quote, animated particles, outlined CTA.
 */
export function BecomeMemberCard() {
  return (
    <motion.div
      whileHover={{ scale: 1.015 }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
      className="relative h-full min-h-[360px] rounded-[2rem] overflow-hidden flex flex-col"
      style={{ background: '#1e1e1e' }}
    >
      {/* Diagonal stripe texture */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.04]"
        style={{
          backgroundImage:
            'repeating-linear-gradient(45deg, #fff 0, #fff 1px, transparent 0, transparent 50%)',
          backgroundSize: '18px 18px',
        }}
      />

      {/* Blue glow — top right */}
      <div
        className="absolute top-0 right-0 w-[250px] h-[250px] pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse at top right, rgba(37,114,222,0.3) 0%, transparent 65%)',
        }}
      />

      {/* Animated floating particles */}
      {[
        { x: '18%', delay: 0, size: 3 },
        { x: '72%', delay: 1.5, size: 2 },
        { x: '42%', delay: 0.8, size: 4 },
        { x: '85%', delay: 2.2, size: 2 },
      ].map((p, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full bg-[#2572de] pointer-events-none"
          style={{
            left: p.x,
            bottom: '10%',
            width: p.size,
            height: p.size,
          }}
          animate={{
            y: [0, -80, 0],
            opacity: [0, 0.7, 0],
          }}
          transition={{
            duration: 4,
            delay: p.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}

      {/* Content */}
      <div className="relative z-10 flex flex-col h-full p-9 md:p-11">
        {/* Badge */}
        <div className="flex items-center gap-2 mb-8">
          <div
            className="w-9 h-9 rounded-xl flex items-center justify-center"
            style={{
              background: 'rgba(37,114,222,0.15)',
              border: '1px solid rgba(37,114,222,0.25)',
            }}
          >
            <Users className="w-5 h-5 text-[#2572de]" strokeWidth={1.5} />
          </div>
          <span className="text-xs font-bold tracking-[0.2em] uppercase text-white/40">
            Join Us
          </span>
        </div>

        {/* Quote */}
        <blockquote className="mb-8 grow">
          <p className="font-serif text-2xl md:text-3xl text-white/90 leading-relaxed italic font-medium">
            &quot;Behold the Handmaid of the Lord, be it done unto me according
            to your word.&quot;
          </p>
        </blockquote>

        {/* Stars row — decorative */}
        <div className="flex gap-1 mb-8">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star key={i} className="w-4 h-4 fill-[#2572de] text-[#2572de]" />
          ))}
        </div>

        {/* CTA */}
        <a
          href="https://hhcj.netpro.software"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 self-start px-7 py-3.5 rounded-full font-semibold text-sm text-white border-2 border-white/20 hover:border-[#2572de] hover:bg-[#2572de]/10 transition-all duration-250 group"
        >
          Become a Member
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform text-[#2572de]" />
        </a>
      </div>
    </motion.div>
  );
}

/**
 * BecomeMemberSection — standalone page section (kept for backward compat).
 */
export function BecomeMemberSection() {
  return (
    <section className="py-20 section-white">
      <div className="container mx-auto px-4">
        <BecomeMemberCard />
      </div>
    </section>
  );
}
