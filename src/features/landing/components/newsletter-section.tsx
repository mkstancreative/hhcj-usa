import React from 'react';
import { Reveal } from './reveal';

export function NewsletterSection() {
  return (
    <section
      id="newsletter"
      className="relative py-[100px] md:py-[140px] px-5 md:px-[40px] text-center overflow-hidden bg-white"
    >
      {/* Background Dots on White */}
      <div className="absolute inset-0 z-0 pointer-events-none flex items-center justify-center">
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: 'radial-gradient(#1b4fa8 1px, transparent 1px)',
            backgroundSize: '40px 40px',
          }}
        />
      </div>

      <div className="relative z-10 max-w-[800px] mx-auto bg-[#061230] rounded-[32px] p-[40px] md:p-[70px] shadow-[0_20px_60px_rgba(27,79,168,0.15)] overflow-hidden">
        {/* Inner Card Glows */}
        <div className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-[#5bb8e8]/50 to-transparent" />
        <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[300px] h-[200px] bg-[#5bb8e8]/20 rounded-full blur-[60px]" />
        <div className="absolute -bottom-32 right-0 w-[400px] h-[300px] bg-[#1b4fa8]/30 rounded-full blur-[80px]" />

        {/* Abstract pattern inside dark card */}
        <div
          className="absolute inset-0 opacity-[0.03] pointer-events-none"
          style={{
            backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)',
            backgroundSize: '20px 20px',
          }}
        />

        <div className="w-[72px] h-[72px] rounded-full bg-linear-to-br from-[#1b4fa8] to-[#040d21] border border-[#5bb8e8]/30 flex items-center justify-center mx-auto mb-[32px] shadow-[0_0_25px_rgba(91,184,232,0.2)] relative z-10">
          <svg
            className="w-8 h-8 text-[#5bb8e8]"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
            />
          </svg>
        </div>

        <Reveal>
          <h2 className="font-cormorant text-[clamp(36px,5vw,56px)] font-bold leading-[1.1] text-white drop-shadow-md mb-[18px] relative z-10">
            Join Our Mission Community
          </h2>
        </Reveal>

        <Reveal delay={100}>
          <p className="font-lato text-[18px] md:text-[20px] leading-[1.7] text-[#87ceeb] max-w-[520px] mx-auto mb-[46px] drop-shadow-sm relative z-10">
            Receive inspiring stories, mission updates, prayer intentions, and
            ways to make a difference — straight to your inbox.
          </p>
        </Reveal>

        <Reveal delay={200}>
          <div className="flex flex-col sm:flex-row w-full max-w-[560px] mx-auto relative z-10 rounded-xl sm:rounded-full overflow-hidden shadow-2xl bg-[#030919]/80 backdrop-blur-xl border border-[#5bb8e8]/30 group transition-all duration-300 focus-within:border-[#5bb8e8]/80 focus-within:shadow-[0_0_25px_rgba(91,184,232,0.25)]">
            <input
              type="email"
              placeholder="Enter your email address"
              className="flex-1 w-full min-w-0 p-[20px_32px] font-lato text-[16px] text-white bg-transparent outline-none placeholder:text-[#5a6a80] sm:rounded-l-full"
            />
            <button className="relative overflow-hidden p-[20px_36px] bg-[#1b4fa8] text-white font-montserrat text-[14px] font-bold tracking-[2px] uppercase border-none cursor-pointer hover:bg-[#3a9ed4] transition-colors duration-500 whitespace-nowrap sm:rounded-r-full">
              <span className="relative z-10 flex items-center gap-2">
                Subscribe
                <span className="group-hover:translate-x-1 transition-transform duration-300">
                  →
                </span>
              </span>
            </button>
          </div>
        </Reveal>

        <Reveal delay={300}>
          <p className="font-lato text-[13px] text-[#5a6a80] mt-[24px] uppercase tracking-[1px] relative z-10">
            No spam. Unsubscribe anytime. Your data is safe.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
