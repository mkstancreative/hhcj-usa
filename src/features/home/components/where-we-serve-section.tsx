'use client';

import { motion } from 'framer-motion';
import { Container } from '@/components/layout/container';
import { staggerContainer, fadeInUp } from '@/lib/animations';
import { MapPin, ArrowRight } from 'lucide-react';
import { Link } from '@tanstack/react-router';

/**
 * Color themes for each location card.
 * Alternating between the 5-color palette for visual rhythm without repetition.
 */
const locations = [
  {
    id: 1,
    name: 'Pearland, TX',
    state: 'Texas',
    tag: 'Gulf Coast',
    // Electric blue fill
    bg: 'linear-gradient(135deg, #2572de 0%, #1a5bbf 100%)',
    badge: 'rgba(255,255,255,0.15)',
    badgeText: '#ffffff',
    text: '#ffffff',
    muted: 'rgba(255,255,255,0.6)',
    dot: 'rgba(255,255,255,0.3)',
    border: 'rgba(255,255,255,0.12)',
  },
  {
    id: 2,
    name: 'Houston, TX',
    state: 'Texas',
    tag: 'Metropolitan',
    // Near-black
    bg: '#1e1e1e',
    badge: 'rgba(37,114,222,0.18)',
    badgeText: '#2572de',
    text: '#ffffff',
    muted: 'rgba(255,255,255,0.45)',
    dot: 'rgba(37,114,222,0.5)',
    border: 'rgba(255,255,255,0.08)',
  },
  {
    id: 3,
    name: 'South Houston, TX',
    state: 'Texas',
    tag: 'Southern District',
    // Deep navy
    bg: 'linear-gradient(135deg, #2424ae 0%, #1a1a8a 100%)',
    badge: 'rgba(255,255,255,0.12)',
    badgeText: '#ffffff',
    text: '#ffffff',
    muted: 'rgba(255,255,255,0.55)',
    dot: 'rgba(255,255,255,0.25)',
    border: 'rgba(255,255,255,0.1)',
  },
  {
    id: 4,
    name: 'Galveston, TX',
    state: 'Texas',
    tag: 'Island City',
    // White with blue accents
    bg: '#ffffff',
    badge: 'rgba(37,114,222,0.08)',
    badgeText: '#2572de',
    text: '#1e1e1e',
    muted: 'rgba(30,30,30,0.5)',
    dot: '#2572de',
    border: 'rgba(37,114,222,0.15)',
  },
  {
    id: 5,
    name: '5114 Pheasant Wood Dr.Lutz FL 33558',
    state: 'Florida',
    tag: 'Gulf Shore',
    // Light electric blue (tinted white)
    bg: 'linear-gradient(135deg, #eff6ff 0%, #dbeafe 100%)',
    badge: 'rgba(37,114,222,0.12)',
    badgeText: '#2572de',
    text: '#1e1e1e',
    muted: 'rgba(30,30,30,0.5)',
    dot: '#2572de',
    border: 'rgba(37,114,222,0.18)',
  },
  {
    id: 6,
    name: 'Washington, DC',
    state: 'D.C.',
    tag: 'The Capital',
    // Black
    bg: '#000000',
    badge: 'rgba(37,114,222,0.2)',
    badgeText: '#60a5fa',
    text: '#ffffff',
    muted: 'rgba(255,255,255,0.4)',
    dot: 'rgba(37,114,222,0.6)',
    border: 'rgba(255,255,255,0.06)',
  },
];

export function WhereWeServeSection() {
  return (
    <section className="relative py-24 overflow-hidden section-white">
      {/* Faint grid guide lines */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.035]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(37,114,222,1) 1px, transparent 1px), linear-gradient(90deg, rgba(37,114,222,1) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />

      <Container className="relative z-10">
        {/* Header */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          variants={staggerContainer}
          className="mb-14"
        >
          <motion.div
            variants={fadeInUp}
            className="flex items-center gap-3 mb-3"
          >
            <div className="h-px w-8 bg-[#2572de]" />
            <span className="text-xs font-bold tracking-[0.25em] uppercase text-[#2572de] flex items-center gap-2">
              <MapPin className="w-3.5 h-3.5" />
              Our Presence
            </span>
          </motion.div>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <motion.h2
              variants={fadeInUp}
              className="font-sans font-extrabold text-4xl md:text-5xl xl:text-6xl tracking-tight text-[#1e1e1e] leading-[1.05] max-w-xl"
            >
              Where We
              <br />
              <span className="text-gradient">Serve</span>
            </motion.h2>

            <motion.p
              variants={fadeInUp}
              className="text-base text-[#1e1e1e]/55 max-w-xs leading-relaxed hidden md:block"
            >
              Spreading the mission across the United States — from the Gulf
              Coast to the nation&apos;s capital.
            </motion.p>
          </div>
        </motion.div>

        {/* Bento grid — 3 cols desktop */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          variants={staggerContainer}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          {locations.map((loc) => (
            <motion.div
              key={loc.id}
              variants={fadeInUp}
              whileHover={{
                y: -6,
                scale: 1.02,
                transition: { duration: 0.25, ease: 'easeOut' },
              }}
              className="relative rounded-2xl overflow-hidden cursor-default group"
              style={{
                background: loc.bg,
                border: `1px solid ${loc.border}`,
                boxShadow: '0 4px 20px rgba(0,0,0,0.07)',
              }}
            >
              {/* Animated dot pattern overlay */}
              <motion.div
                className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{
                  backgroundImage: `radial-gradient(circle, ${loc.dot} 1px, transparent 1px)`,
                  backgroundSize: '20px 20px',
                }}
              />

              {/* Glow on hover */}
              <motion.div
                className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl"
                style={{
                  boxShadow: `inset 0 0 40px rgba(37,114,222,0.08)`,
                }}
              />

              <div className="relative z-10 p-7">
                {/* Top row: number + tag */}
                <div className="flex items-start justify-between mb-8">
                  {/* Index number */}
                  <span
                    className="font-extrabold text-5xl leading-none tracking-tight select-none"
                    style={{ color: loc.dot, opacity: 0.35 }}
                  >
                    {String(loc.id).padStart(2, '0')}
                  </span>

                  {/* Tag badge */}
                  <span
                    className="text-xs font-bold tracking-[0.15em] uppercase px-3 py-1.5 rounded-full"
                    style={{
                      background: loc.badge,
                      color: loc.badgeText,
                    }}
                  >
                    {loc.tag}
                  </span>
                </div>

                {/* Location name */}
                <div className="mb-6">
                  <p
                    className="text-xs font-semibold uppercase tracking-widest mb-1.5"
                    style={{ color: loc.muted }}
                  >
                    {loc.state}
                  </p>
                  <h3
                    className="font-sans font-extrabold text-2xl tracking-tight leading-tight"
                    style={{ color: loc.text }}
                  >
                    {loc.name}
                  </h3>
                </div>

                {/* Bottom: map pin icon + animated arrow */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <MapPin
                      className="w-4 h-4"
                      style={{ color: loc.badgeText }}
                      strokeWidth={2}
                    />
                    <span
                      className="text-xs font-medium"
                      style={{ color: loc.muted }}
                    >
                      USA Province
                    </span>
                  </div>

                  {/* Arrow appears on hover */}
                  <motion.div
                    initial={{ opacity: 0, x: -6 }}
                    whileHover={{ opacity: 1, x: 0 }}
                    className="opacity-0 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300"
                  >
                    <ArrowRight
                      className="w-4 h-4"
                      style={{ color: loc.badgeText }}
                    />
                  </motion.div>
                </div>
              </div>

              {/* Bottom accent bar — slides in on hover */}
              <motion.div
                className="absolute bottom-0 left-0 right-0 h-[3px] origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-400"
                style={{
                  background: 'linear-gradient(90deg, #2572de, #2424ae)',
                }}
              />
            </motion.div>
          ))}
        </motion.div>

        {/* Footer CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.55 }}
          className="mt-12 text-center"
        >
          <Link
            to="/where-we-serve"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full font-semibold text-sm text-white bg-gradient-primary btn-glow btn-shimmer shadow-md group"
          >
            View All Locations
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </motion.div>
      </Container>
    </section>
  );
}
