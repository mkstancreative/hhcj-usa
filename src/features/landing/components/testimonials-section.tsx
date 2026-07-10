import React from 'react';
import { Reveal } from './reveal';

export function TestimonialsSection() {
  return (
    <section
      id="testimonials"
      className="py-[70px] md:py-[110px] bg-[#0a2255] bg-[radial-gradient(ellipse_at_30%_50%,rgba(10,34,85,0.7)_0%,transparent_60%),radial-gradient(ellipse_at_80%_30%,rgba(91,184,232,0.07)_0%,transparent_50%)]"
    >
      <div className="max-w-[1240px] mx-auto px-5 md:px-[40px]">
        <Reveal className="text-center mb-[60px]">
          <span className="font-montserrat text-[11px] font-semibold tracking-[4px] uppercase text-white/65 block mb-4">
            Stories of Transformation
          </span>
          <h2 className="font-cormorant text-[clamp(32px,4vw,52px)] font-semibold leading-[1.1] text-white">
            Voices From Our Mission
          </h2>
          <div className="w-[60px] h-[2px] bg-[#5bb8e8] mx-auto my-[18px]"></div>
          <p className="font-lato text-[17px] leading-[1.85] text-white/60">
            Real people. Real transformation. God&apos;s work through our
            sisters and community.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-[22px] mt-[52px]">
          <Reveal
            delay={100}
            className="bg-white/10 border border-white/15 rounded-[16px] p-[38px_34px] transition-all duration-300 hover:-translate-y-[6px] hover:border-[#5bb8e8]/35 relative overflow-hidden t-card-outer"
          >
            <span className="font-cormorant text-[78px] leading-[0.6] text-[#5bb8e8] opacity-45 mb-[18px] block">
              &quot;
            </span>
            <p className="font-cormorant text-[18px] italic font-light text-white/90 leading-[1.75] mb-[26px]">
              Serving in Houston has shown me that every meal shared is a prayer
              answered. I have watched God&apos;s love multiply through the
              simplest acts of kindness — and I have never felt more alive in my
              vocation.
            </p>
            <div className="w-[36px] h-px bg-[#5bb8e8] mb-[22px]"></div>
            <div className="flex items-center gap-[14px]">
              <div className="w-[46px] h-[46px] rounded-full border-2 border-[#5bb8e8] bg-linear-to-br from-[#1b4fa8] to-[#3a9ed4] flex items-center justify-center font-cormorant text-[17px] font-bold text-white shrink-0">
                SM
              </div>
              <div>
                <div className="font-lato text-[14px] font-bold text-white">
                  Sister Mary Amaka
                </div>
                <div className="font-lato text-[12px] text-[#5bb8e8] mt-[2px]">
                  Mission Sister · Houston, TX
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal
            delay={200}
            className="bg-white/10 border border-white/15 rounded-[16px] p-[38px_34px] transition-all duration-300 hover:-translate-y-[6px] hover:border-[#5bb8e8]/35 relative overflow-hidden t-card-outer"
          >
            <span className="font-cormorant text-[78px] leading-[0.6] text-[#5bb8e8] opacity-45 mb-[18px] block">
              &quot;
            </span>
            <p className="font-cormorant text-[18px] italic font-light text-white/90 leading-[1.75] mb-[26px]">
              The children we teach are not just students — they are the future
              the Church is building. Every classroom is a sanctuary and every
              lesson a seed planted in the Kingdom of God.
            </p>
            <div className="w-[36px] h-px bg-[#5bb8e8] mb-[22px]"></div>
            <div className="flex items-center gap-[14px]">
              <div className="w-[46px] h-[46px] rounded-full border-2 border-[#5bb8e8] bg-linear-to-br from-[#1b4fa8] to-[#3a9ed4] flex items-center justify-center font-cormorant text-[17px] font-bold text-white shrink-0">
                SG
              </div>
              <div>
                <div className="font-lato text-[14px] font-bold text-white">
                  Sister Grace Okafor
                </div>
                <div className="font-lato text-[12px] text-[#5bb8e8] mt-[2px]">
                  Education Apostolate · Washington, DC
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal
            delay={300}
            className="bg-white/10 border border-white/15 rounded-[16px] p-[38px_34px] transition-all duration-300 hover:-translate-y-[6px] hover:border-[#5bb8e8]/35 relative overflow-hidden t-card-outer"
          >
            <span className="font-cormorant text-[78px] leading-[0.6] text-[#5bb8e8] opacity-45 mb-[18px] block">
              &quot;
            </span>
            <p className="font-cormorant text-[18px] italic font-light text-white/90 leading-[1.75] mb-[26px]">
              I gave because I believed. I stayed because I witnessed miracles
              every month. The HHCJ sisters embody everything I pray my own life
              could reflect — courage, love, and absolute trust in Providence.
            </p>
            <div className="w-[36px] h-px bg-[#5bb8e8] mb-[22px]"></div>
            <div className="flex items-center gap-[14px]">
              <div className="w-[46px] h-[46px] rounded-full border-2 border-[#5bb8e8] bg-linear-to-br from-[#1b4fa8] to-[#3a9ed4] flex items-center justify-center font-cormorant text-[17px] font-bold text-white shrink-0">
                JA
              </div>
              <div>
                <div className="font-lato text-[14px] font-bold text-white">
                  James Adeyemi
                </div>
                <div className="font-lato text-[12px] text-[#5bb8e8] mt-[2px]">
                  Mission Donor &amp; Supporter
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
