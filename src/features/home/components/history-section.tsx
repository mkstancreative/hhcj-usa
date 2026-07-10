'use client';

import { motion } from 'framer-motion';
import { Container } from '@/components/layout/container';
import { Link } from '@tanstack/react-router';
import { ArrowRight, BookOpen } from 'lucide-react';
import { fadeInUp, staggerContainer } from '@/lib/animations';

/**
 * History section — full-bleed #1E1E1E near-black.
 * Dark contrast moment that follows the electric blue mission section.
 */
export function HistorySection() {
  return (
    <section className="relative py-28 overflow-hidden section-dark">
      {/* Subtle diagonal stripe texture */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage:
            'repeating-linear-gradient(45deg, #fff 0, #fff 1px, transparent 0, transparent 50%)',
          backgroundSize: '20px 20px',
        }}
      />

      {/* Blue accent glow — top left */}
      <div
        className="absolute top-0 left-0 w-[500px] h-[400px] pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse at top left, rgba(37,114,222,0.25) 0%, transparent 65%)',
        }}
      />

      <Container size="default" className="relative z-10">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          variants={staggerContainer}
          className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center"
        >
          {/* Left — text */}
          <div>
            <motion.div
              variants={fadeInUp}
              className="flex items-center gap-3 mb-8"
            >
              <div className="h-px w-10 bg-[#2572de]" />
              <span className="text-xs font-bold tracking-[0.25em] uppercase text-[#2572de]">
                How It Started
              </span>
            </motion.div>

            <motion.h2
              variants={fadeInUp}
              className="font-sans font-extrabold text-5xl md:text-6xl tracking-tight text-white leading-[1.05] mb-8"
            >
              History of our
              <br />
              <span className="text-[#2572de]">Congregation</span>
            </motion.h2>

            <motion.p
              variants={fadeInUp}
              className="text-lg text-white/60 leading-relaxed mb-10 max-w-lg"
            >
              The Congregation of the Handmaids of the Holy Child Jesus
              (H.H.C.J) was founded by Mother Mary Charles Magdalen Walker, a
              Religious Sister of Charity, dedicated to transforming lives
              through faith and unwavering service to the most vulnerable.
            </motion.p>

            <motion.div variants={fadeInUp}>
              <Link
                to="/about/history"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-full font-semibold text-sm text-white border-2 border-white/20 hover:border-[#2572de] hover:bg-[#2572de]/10 transition-all duration-300 group"
              >
                Read Full History
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform text-[#2572de]" />
              </Link>
            </motion.div>
          </div>

          {/* Right — decorative stat cards */}
          <motion.div
            variants={staggerContainer}
            className="grid grid-cols-2 gap-5"
          >
            {[
              { value: '1931', label: 'Year Founded', accent: '#2572de' },
              { value: '20+', label: 'Countries Served', accent: '#2424ae' },
              { value: '500+', label: 'Sisters Worldwide', accent: '#2572de' },
              { value: '90+', label: 'Years of Mission', accent: '#2424ae' },
            ].map(({ value, label, accent }) => (
              <motion.div
                key={label}
                variants={fadeInUp}
                whileHover={{
                  y: -4,
                  scale: 1.02,
                  transition: { duration: 0.2 },
                }}
                className="rounded-2xl p-6 flex flex-col gap-2 cursor-default"
                style={{
                  background: 'rgba(255,255,255,0.04)',
                  border: '1px solid rgba(255,255,255,0.08)',
                }}
              >
                <span
                  className="font-extrabold text-4xl tracking-tight"
                  style={{ color: accent }}
                >
                  {value}
                </span>
                <span className="text-sm text-white/50 font-medium">
                  {label}
                </span>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </Container>
    </section>
  );
}
