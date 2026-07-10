'use client';

import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from '@tanstack/react-router';

import { ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';

const heroSlides = [
  {
    id: 1,
    title: 'Transforming Lives',
    quote: '"IT IS BETTER TO HAVE NO WORKER THAN TO HAVE THE WRONG ONES"',
    author: 'MCW',
    image: '/1.jpg',
  },
  {
    id: 2,
    title: 'Abiding Love',
    quote: '"LOVE ONE ANOTHER, WHERE THERE IS LOVE, THERE GOD ABIDES"',
    author: 'MCW',
    image: '/2.jpg',
  },
  {
    id: 3,
    title: 'Divine Purpose',
    quote: '"HAVE YOU EVER WONDERED WHY GOD SPECIALLY LOVES YOU?"',
    author: 'MCW',
    image: '/3.jpg',
  },
  {
    id: 4,
    title: 'Unwavering Faith',
    quote: '"PRAY PRAY PRAY: THE WORK OF GOD MUST BE DONE AT ANY COST"',
    author: 'MCW',
    image: '/4.jpg',
  },
];

const slideVariants = {
  enter: (d: number) => ({ x: d > 0 ? '100%' : '-100%', opacity: 0 }),
  center: {
    x: 0,
    opacity: 1,
    transition: { duration: 0.65, ease: 'easeOut' as const },
  },
  exit: (d: number) => ({
    x: d > 0 ? '-60%' : '60%',
    opacity: 0,
    transition: { duration: 0.45, ease: 'easeIn' as const },
  }),
};

export function HeroSection() {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(0);
  const [paused, setPaused] = useState(false);

  const paginate = useCallback((dir: number) => {
    setDirection(dir);
    setCurrent((p) => (p + dir + heroSlides.length) % heroSlides.length);
  }, []);

  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => paginate(1), 6000);
    return () => clearInterval(t);
  }, [current, paused, paginate]);

  return (
    <section
      className="relative overflow-hidden section-white"
      style={{ minHeight: '92vh' }}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/*
        ─── Large blue shape fills the right 55% of the viewport ───
        This prevents the hero from reading as an "all-white" section.
      */}
      <div
        className="absolute top-0 right-0 bottom-0 w-[55%] pointer-events-none"
        style={{
          background: 'linear-gradient(160deg, #2572de 0%, #2424ae 100%)',
          clipPath: 'polygon(8% 0%, 100% 0%, 100% 100%, 0% 100%)',
        }}
      />
      {/* subtle dot texture on blue half */}
      <div
        className="absolute top-0 right-0 bottom-0 w-[55%] pointer-events-none opacity-10"
        style={{
          backgroundImage: 'radial-gradient(circle, #fff 1px, transparent 1px)',
          backgroundSize: '28px 28px',
          clipPath: 'polygon(8% 0%, 100% 0%, 100% 100%, 0% 100%)',
        }}
      />

      {/* ─── Slide Content ─── */}
      <div className="relative z-10 h-full flex items-center pt-24 pb-12 min-h-[92vh]">
        <div className="container mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-0 h-full items-center">
          {/* Left — Text Content (white bg area) */}
          <AnimatePresence initial={false} custom={direction} mode="wait">
            <motion.div
              key={`text-${current}`}
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.55, ease: 'easeOut' }}
              className="pr-0 lg:pr-16 py-12"
            >
              {/* Section label */}
              <div className="flex items-center gap-3 mb-8">
                <div className="h-px w-10 bg-[#2572de]" />
                <span className="text-xs font-bold tracking-[0.25em] uppercase text-[#2572de]">
                  Inspirational
                </span>
              </div>

              <h1 className="font-sans font-extrabold text-5xl md:text-6xl xl:text-7xl tracking-tight leading-[1.05] text-[#1e1e1e] mb-8">
                {heroSlides[current].title}
              </h1>

              <blockquote className="relative pl-6 mb-10 border-l-4 border-[#2572de]">
                <p className="font-serif text-xl md:text-2xl text-[#1e1e1e]/70 leading-relaxed italic mb-3">
                  {heroSlides[current].quote}
                </p>
                <cite className="text-xs font-bold tracking-[0.2em] uppercase text-[#2572de] not-italic">
                  — {heroSlides[current].author}
                </cite>
              </blockquote>

              <div className="flex flex-wrap gap-4">
                <Link
                  to="/request-prayer"
                  className="inline-flex items-center gap-2 px-8 py-4 rounded-full font-semibold text-sm text-white bg-gradient-primary btn-glow btn-shimmer shadow-md"
                >
                  Request Prayer
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/about/history"
                  className="inline-flex items-center gap-2 px-8 py-4 rounded-full font-semibold text-sm text-[#2572de] border-2 border-[#2572de]/25 hover:border-[#2572de] hover:bg-[#2572de]/5 transition-all duration-250"
                >
                  Learn More
                </Link>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Right — Image (floats over the blue shape) */}
          <AnimatePresence initial={false} custom={direction} mode="popLayout">
            <motion.div
              key={`img-${current}`}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              className="relative h-130 lg:h-160 rounded-[2rem] overflow-hidden shadow-[0_32px_64px_rgba(0,0,0,0.25)]"
            >
              <img
                src={heroSlides[current].image}
                alt={heroSlides[current].title}
                className="absolute inset-0 w-full h-full object-cover object-top"
              />
              {/* Subtle bottom fade */}
              <div className="absolute inset-0 bg-linear-to-t from-[#2424ae]/30 via-transparent to-transparent" />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* ─── Slide Controls ─── */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 lg:left-auto lg:translate-x-0 lg:right-12 z-20 flex items-center gap-4 px-5 py-2.5 rounded-full glass shadow-md border border-white/50">
        <button
          onClick={() => paginate(-1)}
          className="w-9 h-9 rounded-full flex items-center justify-center text-[#1e1e1e]/50 hover:text-[#2572de] hover:bg-[#2572de]/8 transition-all"
          aria-label="Previous"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        <div className="flex gap-2 items-center">
          {heroSlides.map((_, i) => (
            <button
              key={i}
              onClick={() => {
                setDirection(i > current ? 1 : -1);
                setCurrent(i);
              }}
              className={`rounded-full transition-all duration-300 ${
                i === current
                  ? 'w-7 h-2.5 bg-[#2572de]'
                  : 'w-2.5 h-2.5 bg-[#1e1e1e]/15 hover:bg-[#2572de]/40'
              }`}
              aria-label={`Slide ${i + 1}`}
            />
          ))}
        </div>

        <button
          onClick={() => paginate(1)}
          className="w-9 h-9 rounded-full flex items-center justify-center text-[#1e1e1e]/50 hover:text-[#2572de] hover:bg-[#2572de]/8 transition-all"
          aria-label="Next"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>
    </section>
  );
}
