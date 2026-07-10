import React from 'react';
import { Reveal } from './reveal';

export function QuoteSection() {
  return (
    <section
      id="quote-strip"
      className="bg-[#1b4fa8] py-[72px] px-5 md:px-[40px] text-center relative overflow-hidden quote-strip-before"
    >
      <div className="max-w-[1240px] mx-auto w-full">
        <Reveal>
          <span className="font-cormorant text-[80px] text-[#5bb8e8] leading-[0.5] block mb-[18px] opacity-55">
            &quot;
          </span>
          <blockquote className="font-cormorant text-[clamp(19px,2.5vw,30px)] italic font-light text-white max-w-[740px] mx-auto leading-[1.75]">
            Your life and action all through the day should reflect God&apos;s
            presence in you.
          </blockquote>
          <div className="w-[50px] h-[1.5px] bg-[#5bb8e8] mx-auto mt-[16px]"></div>
          <cite className="block mt-[22px] font-montserrat text-[11px] font-medium tracking-[3px] uppercase text-white/40 not-italic">
            — Mother Mary Charles Magdalen Walker, Foundress
          </cite>
        </Reveal>
      </div>
    </section>
  );
}
