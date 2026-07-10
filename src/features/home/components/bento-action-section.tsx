'use client';

import { motion } from 'framer-motion';
import { Container } from '@/components/layout/container';
import { Link } from '@tanstack/react-router';
import { Heart, ArrowRight, Sparkles, Users } from 'lucide-react';
import { staggerContainer, fadeInUp } from '@/lib/animations';
import { DonateCard } from './donate-section';
import { BecomeMemberCard } from './become-member-section';

/**
 * BentoActionSection — combines DonateCard and BecomeMemberCard
 * in a futuristic asymmetric bento grid layout.
 */
export function BentoActionSection() {
  return (
    <section className="relative py-24 overflow-hidden section-white">
      {/* Subtle top edge accent */}
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{
          background:
            'linear-gradient(90deg, transparent, #2572de40, transparent)',
        }}
      />

      <Container className="relative z-10">
        {/* Section label */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          variants={staggerContainer}
          className="mb-10"
        >
          <motion.div
            variants={fadeInUp}
            className="flex items-center gap-3 mb-2"
          >
            <div className="h-px w-8 bg-[#2572de]" />
            <span className="text-xs font-bold tracking-[0.25em] uppercase text-[#2572de]">
              Get Involved
            </span>
          </motion.div>
          <motion.h2
            variants={fadeInUp}
            className="font-sans font-extrabold text-4xl md:text-5xl tracking-tight text-[#1e1e1e] leading-[1.05]"
          >
            Two ways to make a<br className="hidden md:block" /> difference
            today
          </motion.h2>
        </motion.div>

        {/*
          ── Bento Grid ──
          Mobile: stacked (1 col)
          Tablet: 2 equal cols
          Desktop: Asymmetric — Donate takes 3/5, Member takes 2/5
        */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          variants={staggerContainer}
          className="grid grid-cols-1 md:grid-cols-5 gap-5"
        >
          {/* Donate — wide card (3/5) */}
          <motion.div variants={fadeInUp} className="md:col-span-3">
            <DonateCard />
          </motion.div>

          {/* Become Member — tall card (2/5) */}
          <motion.div variants={fadeInUp} className="md:col-span-2">
            <BecomeMemberCard />
          </motion.div>
        </motion.div>
      </Container>
    </section>
  );
}
