'use client';
import React from 'react';

import { Reveal } from './reveal';
import DomeGallery from '@/components/DomeGallery';

const galleryImages = [
  '/1.jpg',
  '/2.jpg',
  '/3.jpg',
  '/4.jpg',
  '/5.jpg',
  '/6.jpg',
  '/7.jpg',
  '/10.jpg',
  '/11.jpg',
  '/12.jpg',
  '/13.jpg',
  '/14.jpg',
  '/15.jpg',
  '/16.jpg',
];

export function GallerySection() {
  return (
    <section
      id="gallery"
      className="relative py-[90px] md:py-[140px] bg-[#020817] overflow-hidden"
    >
      {/* Background Abstract Effects */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#1b4fa8]/10 rounded-full blur-[150px]" />

        {/* Subtle dot grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)',
            backgroundSize: '40px 40px',
          }}
        />
      </div>

      <div className="relative z-10 w-full">
        <Reveal className="text-center mb-[60px] max-w-[1240px] mx-auto px-5 md:px-[40px]">
          <div className="inline-flex items-center gap-[10px] border border-[#5bb8e8]/30 px-5 py-2 rounded-full mb-[24px] backdrop-blur-md bg-white/5 shadow-[0_0_15px_rgba(91,184,232,0.15)]">
            <div className="w-1.5 h-1.5 rounded-full bg-[#5bb8e8] animate-[pulse_2s_infinite]"></div>
            <span className="font-montserrat text-[11px] font-semibold tracking-[4px] uppercase text-[#5bb8e8]">
              Mission In Focus
            </span>
          </div>
          <h2 className="font-cormorant text-[clamp(40px,5vw,64px)] font-bold leading-[1.1] text-white drop-shadow-lg">
            Photo Gallery
          </h2>
          <div className="w-[80px] h-px bg-linear-to-r from-transparent via-[#5bb8e8] to-transparent mx-auto my-[24px]"></div>
          <p className="font-lato text-[18px] md:text-[20px] leading-[1.8] text-[#a0b0c6] max-w-[600px] mx-auto drop-shadow-md">
            A glimpse into the daily lives, ministries, and transformative
            impact of the Handmaids of the Holy Child Jesus.
          </p>
        </Reveal>

        <Reveal delay={200} className="w-full h-[600px] md:h-[800px] relative">
          <div className="absolute inset-0 -mx-[20vw] md:mx-0">
            <DomeGallery
              images={galleryImages}
              grayscale={false}
              overlayBlurColor="#020817"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
