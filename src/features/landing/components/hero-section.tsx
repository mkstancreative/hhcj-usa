'use client';
import React from 'react';
import { HeroCarousel } from './hero-carousel'; // Import the new carousel
import { HeroGlobe } from './hero-globe';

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

export function HeroSection() {
  // Reveal animation logic has been migrated to the Reveal component using framer-motion

  return (
    <section
      id="hero"
      className="min-h-screen flex flex-col relative overflow-hidden bg-[#0a2255]"
    >
      <div className="flex-1 relative min-h-[calc(100vh-140px)] flex flex-col pb-10 items-center">
        <HeroCarousel slides={heroSlides} />

        {/* Globe Overlay */}
        <div className="absolute inset-0 z-5 pointer-events-none opacity-40 mix-blend-screen overflow-hidden">
          <HeroGlobe />
        </div>
      </div>

      <div className="flex items-stretch bg-white/5 backdrop-blur-[20px] border-t border-white/10 relative z-20 flex-wrap md:flex-nowrap shadow-[0_-10px_40px_rgba(0,0,0,0.2)]">
        <div className="flex-1 min-w-[50%] md:min-w-0 p-[28px_20px] text-center relative after:hidden md:after:block after:absolute after:right-0 after:top-[20%] after:bottom-[20%] after:w-px after:bg-[#5bb8e8]/30">
          <span className="font-cormorant text-[44px] font-bold text-[#87ceeb] leading-none block drop-shadow-md">
            90+
          </span>
          <span className="font-montserrat text-[11px] font-medium tracking-[2px] uppercase text-white/55 mt-1.5 block">
            Years of Service
          </span>
        </div>
        <div className="flex-1 min-w-[50%] md:min-w-0 p-[28px_20px] text-center relative after:hidden md:after:block after:absolute after:right-0 after:top-[20%] after:bottom-[20%] after:w-px after:bg-[#5bb8e8]/30">
          <span className="font-cormorant text-[44px] font-bold text-[#87ceeb] leading-none block drop-shadow-md">
            13
          </span>
          <span className="font-montserrat text-[11px] font-medium tracking-[2px] uppercase text-white/55 mt-1.5 block">
            Countries Served
          </span>
        </div>
        <div className="flex-1 min-w-[50%] md:min-w-0 p-[28px_20px] text-center relative after:hidden md:after:block after:absolute after:right-0 after:top-[20%] after:bottom-[20%] after:w-px after:bg-[#5bb8e8]/30">
          <span className="font-cormorant text-[44px] font-bold text-[#87ceeb] leading-none block drop-shadow-md">
            900+
          </span>
          <span className="font-montserrat text-[11px] font-medium tracking-[2px] uppercase text-white/55 mt-1.5 block">
            Sisters Worldwide
          </span>
        </div>
        <div className="flex-1 min-w-[50%] md:min-w-0 p-[28px_20px] text-center relative">
          <span className="font-cormorant text-[44px] font-bold text-[#87ceeb] leading-none block drop-shadow-md">
            1931
          </span>
          <span className="font-montserrat text-[11px] font-medium tracking-[2px] uppercase text-white/55 mt-1.5 block">
            Year Founded
          </span>
        </div>
      </div>
    </section>
  );
}
