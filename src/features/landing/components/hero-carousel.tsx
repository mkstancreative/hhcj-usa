'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from '@tanstack/react-router';

export interface CarouselSlide {
  id: number;
  title: string;
  quote: string;
  author: string;
  image: string;
}

export function HeroCarousel({ slides }: { slides: CarouselSlide[] }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [isPaused, setIsPaused] = useState(false);

  const activeSlide = slides[activeIndex];

  const nextSlide = useCallback(() => {
    setDirection(1);
    setActiveIndex((prev) => (prev + 1) % slides.length);
  }, [slides.length]);

  const prevSlide = () => {
    setDirection(-1);
    setActiveIndex((prev) => (prev - 1 + slides.length) % slides.length);
  };

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(nextSlide, 6000);
    return () => clearInterval(timer);
  }, [isPaused, nextSlide]);

  const bgVariants = {
    enter: () => ({
      scale: 1.15,
      filter: 'blur(10px)',
      opacity: 0,
    }),
    center: {
      scale: 1,
      filter: 'blur(0px)',
      opacity: 1,
      transition: { duration: 1.2, ease: [0.22, 1, 0.36, 1] as const },
    },
    exit: () => ({
      scale: 1.1,
      filter: 'blur(10px)',
      opacity: 0,
      transition: { duration: 1.2, ease: [0.22, 1, 0.36, 1] as const },
    }),
  };

  const textVariants = {
    enter: (dir: number) => ({
      y: dir > 0 ? 40 : -40,
      opacity: 0,
      filter: 'blur(8px)',
    }),
    center: {
      y: 0,
      opacity: 1,
      filter: 'blur(0px)',
      transition: {
        duration: 0.8,
        ease: [0.22, 1, 0.36, 1] as const,
        delay: 0.2,
      },
    },
    exit: (dir: number) => ({
      y: dir < 0 ? 40 : -40,
      opacity: 0,
      filter: 'blur(8px)',
      transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const },
    }),
  };

  return (
    <div
      className="absolute inset-0 w-full h-full overflow-hidden flex flex-col justify-center"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <AnimatePresence mode="popLayout" custom={direction}>
        <motion.div
          key={activeIndex}
          custom={direction}
          variants={bgVariants}
          initial="enter"
          animate="center"
          exit="exit"
          className="absolute inset-0 z-0 bg-[#0a2255]"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={activeSlide.image}
            alt={activeSlide.title}
            className="w-full h-full object-cover opacity-80"
          />
          <div className="absolute inset-0 bg-linear-to-r from-[#0a2255] via-[#0a2255]/70 to-transparent mix-blend-multiply" />
          <div className="absolute inset-0 bg-linear-to-t from-[#0a2255]/90 via-transparent to-transparent opacity-80" />
          <div className="absolute inset-0 bg-black/10 mix-blend-overlay" />
        </motion.div>
      </AnimatePresence>

      <div className="relative z-10 w-full h-full max-w-310 mx-auto px-5 md:px-10 flex items-center pt-20">
        <div className="flex-1 relative min-h-100 flex flex-col justify-center">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={activeIndex}
              custom={direction}
              variants={textVariants}
              initial="enter"
              animate="center"
              exit="exit"
              className="w-full relative z-10"
            >
              <div className="inline-flex items-center gap-2.5 border border-[#5bb8e8]/40 px-5 py-2 rounded-full mb-7.5 w-fit backdrop-blur-md bg-white/5 shadow-[0_0_15px_rgba(91,184,232,0.15)]">
                <div className="w-1.5 h-1.5 rounded-full bg-[#5bb8e8] animate-[pulse_2s_infinite]"></div>
                <span className="font-montserrat text-[11px] font-semibold tracking-[4px] uppercase text-[#5bb8e8]">
                  HHCJ USA Province
                </span>
              </div>

              <h1 className="font-cormorant text-white max-w-180 text-[clamp(44px,6vw,96px)] font-bold leading-[1.05] drop-shadow-2xl">
                Handmaids of the Holy Child Jesus
              </h1>

              <p className="font-montserrat text-[14px] md:text-[16px] uppercase tracking-[3px] text-[#87ceeb] mt-5.5">
                {activeSlide.title}
              </p>

              <p className="font-lato text-[18px] md:text-[22px] leading-[1.7] text-white/90 max-w-190 my-6 mb-8 drop-shadow-lg">
                Catholic sisters serving through prayer, education, healthcare,
                pastoral ministry, missionary apostolates, and care for the
                poor, women, and children in the USA and beyond.
              </p>

              <p className="font-lato text-[20px] md:text-[24px] leading-[1.6] text-white/90 max-w-150 mb-12 italic drop-shadow-lg border-l-2 border-[#5bb8e8]/50 pl-6">
                {activeSlide.quote}
                <span className="block not-italic font-montserrat text-[12px] font-bold tracking-[2px] uppercase text-[#5bb8e8] mt-4">
                  — {activeSlide.author}
                </span>
              </p>

              <div className="flex gap-4 flex-wrap">
                <Link
                  to="/donate"
                  className="group relative inline-flex items-center gap-3 py-4 px-9 rounded-full font-montserrat text-[13px] font-bold tracking-[2px] uppercase text-white overflow-hidden shadow-xl"
                >
                  <div className="absolute inset-0 bg-linear-to-r from-[#1b4fa8] to-[#0f3278] transition-transform duration-500 group-hover:scale-105" />
                  <div className="absolute -inset-1 bg-linear-to-r from-[#5bb8e8] to-[#1b4fa8] blur opacity-40 group-hover:opacity-70 transition duration-500 -z-1" />
                  <span className="relative z-10 flex items-center gap-2">
                    Donate Now{' '}
                    <span className="group-hover:translate-x-1 transition-transform">
                      →
                    </span>
                  </span>
                </Link>
                <Link
                  to="/request-prayer"
                  className="inline-flex items-center gap-2 py-4 px-9 rounded-full font-montserrat text-[13px] font-bold tracking-[2px] uppercase text-white border border-white/20 backdrop-blur-md bg-white/5 hover:bg-white/10 hover:border-white/40 transition-all duration-300 shadow-xl"
                >
                  Request Prayer
                </Link>
              </div>
            </motion.div>
          </AnimatePresence>
          {/* Mobile horizontal controls - Now positioned relatively within the flow */}
          <div className="lg:hidden flex items-center justify-between w-full max-w-[320px] mx-auto mt-8 relative z-20">
            <button
              onClick={prevSlide}
              className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center text-white/70 hover:text-white hover:bg-white/10 transition-all backdrop-blur-md"
            >
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M15 18L9 12L15 6" />
              </svg>
            </button>

            <div className="flex gap-3">
              {slides.map((_, i) => (
                <button
                  key={i}
                  onClick={() => {
                    setDirection(i > activeIndex ? 1 : -1);
                    setActiveIndex(i);
                  }}
                  className={`h-2 rounded-full transition-all duration-500 ${i === activeIndex ? 'w-10 bg-[#5bb8e8] shadow-[0_0_15px_#5bb8e8]' : 'w-2 bg-white/30'}`}
                />
              ))}
            </div>

            <button
              onClick={nextSlide}
              className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center text-white/70 hover:text-white hover:bg-white/10 transition-all backdrop-blur-md"
            >
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="transform rotate-180"
              >
                <path d="M15 18L9 12L15 6" />
              </svg>
            </button>
          </div>
        </div>

        {/* Right side vertical controls (Desktop Only) */}
        <div className="hidden lg:flex w-30 h-75 flex-col items-end justify-center gap-6 relative z-20">
          <button
            onClick={prevSlide}
            className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center text-white/70 hover:text-white hover:bg-white/10 transition-all backdrop-blur-md hover:border-white/50"
            aria-label="Previous Slide"
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="transform -rotate-90"
            >
              <path d="M15 18L9 12L15 6" />
            </svg>
          </button>

          <div className="flex flex-col gap-3 py-2 mr-5">
            {slides.map((_, i) => (
              <button
                key={i}
                onClick={() => {
                  setDirection(i > activeIndex ? 1 : -1);
                  setActiveIndex(i);
                }}
                className={`w-2 rounded-full transition-all duration-500 ${i === activeIndex ? 'h-10 bg-[#5bb8e8] shadow-[0_0_15px_#5bb8e8]' : 'h-2 bg-white/30 hover:bg-white/70'}`}
                aria-label={`Go to slide ${i + 1}`}
              />
            ))}
          </div>

          <button
            onClick={nextSlide}
            className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center text-white/70 hover:text-white hover:bg-white/10 transition-all backdrop-blur-md hover:border-white/50"
            aria-label="Next Slide"
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="transform rotate-90"
            >
              <path d="M15 18L9 12L15 6" />
            </svg>
          </button>
        </div>

        {/* Mobile horizontal controls */}
        {/* This block was moved and modified */}
      </div>
    </div>
  );
}
