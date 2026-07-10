'use client';

import { motion } from 'framer-motion';
import { Container } from '@/components/layout/container';
import { Link } from '@tanstack/react-router';
import { ArrowRight, Target, Heart, Users, Globe } from 'lucide-react';
import { fadeInUp, staggerContainer } from '@/lib/animations';

const pillars = [
  { icon: Target, label: 'Prophetic Witness' },
  { icon: Heart, label: 'Option for the Poor' },
  { icon: Users, label: 'Community Living' },
  { icon: Globe, label: 'Apostolic Ministry' },
];

/**
 * Mission section — full-bleed #2572DE electric blue.
 * Creates the first strong color moment after the white hero.
 */
export function MissionSection() {
  return (
    <section className="relative py-28 overflow-hidden section-blue">
      {/* Subtle dot pattern texture */}
      <div
        className="absolute inset-0 pointer-events-none opacity-8"
        style={{
          backgroundImage:
            'radial-gradient(circle, rgba(255,255,255,0.35) 1px, transparent 1px)',
          backgroundSize: '30px 30px',
        }}
      />

      {/* Large soft circle — depth element */}
      <div
        className="absolute -top-32 -right-32 w-[600px] h-[600px] rounded-full pointer-events-none"
        style={{ background: 'rgba(255,255,255,0.07)', filter: 'blur(80px)' }}
      />
      <div
        className="absolute -bottom-40 -left-20 w-[500px] h-[500px] rounded-full pointer-events-none"
        style={{ background: 'rgba(36,36,174,0.5)', filter: 'blur(80px)' }}
      />

      <Container size="default" className="relative z-10">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          variants={staggerContainer}
          className="max-w-4xl mx-auto text-center"
        >
          {/* Label */}
          <motion.div
            variants={fadeInUp}
            className="flex items-center justify-center gap-3 mb-8"
          >
            <div className="h-px w-10 bg-white/50" />
            <span className="text-xs font-bold tracking-[0.25em] uppercase text-white/70">
              Who We Are
            </span>
            <div className="h-px w-10 bg-white/50" />
          </motion.div>

          {/* Headline */}
          <motion.h2
            variants={fadeInUp}
            className="font-sans font-extrabold text-5xl md:text-6xl xl:text-7xl tracking-tight text-white leading-[1.05] mb-10"
          >
            Our Mission
          </motion.h2>

          {/* Body text */}
          <motion.p
            variants={fadeInUp}
            className="text-xl md:text-2xl text-white/80 leading-relaxed font-medium mb-14 max-w-3xl mx-auto"
          >
            Faithful to Gospel values and the charism of our Foundress, we
            commit ourselves to the transformation of lives through prophetic
            witness, community living, participatory leadership, and apostolic
            ministry — with a special option for the poor, women, and children.
          </motion.p>

          {/* 4-pillar grid */}
          <motion.div
            variants={staggerContainer}
            className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-14"
          >
            {pillars.map(({ icon: Icon, label }) => (
              <motion.div
                key={label}
                variants={fadeInUp}
                className="glass-white rounded-2xl px-4 py-6 flex flex-col items-center gap-3 hover:bg-white/20 transition-colors duration-300"
              >
                <div className="w-12 h-12 rounded-xl bg-white/15 flex items-center justify-center">
                  <Icon className="w-6 h-6 text-white" strokeWidth={1.5} />
                </div>
                <span className="text-sm font-semibold text-white/90 text-center leading-tight">
                  {label}
                </span>
              </motion.div>
            ))}
          </motion.div>

          {/* CTA */}
          <motion.div variants={fadeInUp}>
            <Link
              to="/about/history"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full font-semibold text-sm text-[#2572de] bg-white btn-glow btn-shimmer shadow-lg group"
            >
              Learn Our History
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>
        </motion.div>
      </Container>
    </section>
  );
}
