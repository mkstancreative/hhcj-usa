import React from 'react';
import { Reveal } from './reveal';

export function HistorySection() {
  return (
    <section id="history" className="py-[70px] md:py-[110px] bg-[#eef4fb]">
      <div className="max-w-[1240px] mx-auto px-5 md:px-[40px]">
        <Reveal className="text-center mb-[60px]">
          <span className="font-montserrat text-[11px] font-semibold tracking-[4px] uppercase text-[#5bb8e8] block mb-4">
            How It Started
          </span>
          <h2 className="font-cormorant text-[clamp(32px,4vw,52px)] font-semibold leading-[1.1] text-[#1b4fa8]">
            A Legacy of Faith Since 1931
          </h2>
          <div className="w-[60px] h-[2px] bg-[#5bb8e8] mx-auto my-[18px]"></div>
          <p className="font-lato text-[17px] leading-[1.85] text-[#5a6a80]">
            From a single act of courage in Nigeria to a global congregation
            serving across 20+ nations — this is our story.
          </p>
        </Reveal>

        <div className="relative my-[56px] pb-[32px] timeline-center-line">
          <Reveal className="flex flex-col lg:flex-row gap-[12px] lg:gap-[60px] mb-[44px] items-start">
            <div className="flex-1 bg-white rounded-[14px] p-[26px_30px] shadow-[0_4px_20px_rgba(27,79,168,0.08)] border border-[#5bb8e8]/15 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_36px_rgba(27,79,168,0.14)] w-full block">
              <div className="font-cormorant text-[36px] font-bold text-[#3a9ed4] mb-1.5">
                1931
              </div>
              <div className="font-montserrat text-[13px] font-semibold text-[#1b4fa8] mb-2 uppercase tracking-[1px]">
                The Founding
              </div>
              <p className="text-[14px] text-[#5a6a80] leading-[1.7] font-lato">
                Mother Mary Charles Magdalen Walker founds the Congregation in
                Nigeria — driven by a vision to serve the most vulnerable with
                unwavering love and faith.
              </p>
            </div>
            <div className="hidden lg:block w-[16px] h-[16px] rounded-full bg-[#3a9ed4] border-[3px] border-[#eef4fb] shadow-[0_0_0_3px_#3a9ed4] shrink-0 mt-[30px] relative z-1"></div>
            <div className="hidden lg:block flex-1"></div>
          </Reveal>

          <Reveal
            delay={100}
            className="flex flex-col lg:flex-row-reverse gap-[12px] lg:gap-[60px] mb-[44px] items-start"
          >
            <div className="flex-1 bg-white rounded-[14px] p-[26px_30px] shadow-[0_4px_20px_rgba(27,79,168,0.08)] border border-[#5bb8e8]/15 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_36px_rgba(27,79,168,0.14)] w-full block">
              <div className="font-cormorant text-[36px] font-bold text-[#3a9ed4] mb-1.5">
                1950s
              </div>
              <div className="font-montserrat text-[13px] font-semibold text-[#1b4fa8] mb-2 uppercase tracking-[1px]">
                Expansion Across West Africa
              </div>
              <p className="text-[14px] text-[#5a6a80] leading-[1.7] font-lato">
                The congregation grows rapidly across Nigeria and neighboring
                countries, establishing schools, clinics, and apostolates
                serving thousands of families.
              </p>
            </div>
            <div className="hidden lg:block w-[16px] h-[16px] rounded-full bg-[#3a9ed4] border-[3px] border-[#eef4fb] shadow-[0_0_0_3px_#3a9ed4] shrink-0 mt-[30px] relative z-1"></div>
            <div className="hidden lg:block flex-1"></div>
          </Reveal>

          <Reveal
            delay={200}
            className="flex flex-col lg:flex-row gap-[12px] lg:gap-[60px] mb-[44px] items-start"
          >
            <div className="flex-1 bg-white rounded-[14px] p-[26px_30px] shadow-[0_4px_20px_rgba(27,79,168,0.08)] border border-[#5bb8e8]/15 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_36px_rgba(27,79,168,0.14)] w-full block">
              <div className="font-cormorant text-[36px] font-bold text-[#3a9ed4] mb-1.5">
                1970s
              </div>
              <div className="font-montserrat text-[13px] font-semibold text-[#1b4fa8] mb-2 uppercase tracking-[1px]">
                International Mission Begins
              </div>
              <p className="text-[14px] text-[#5a6a80] leading-[1.7] font-lato">
                HHCJ&apos;s mission extends beyond Africa, reaching new
                continents with the same spirit of service and the Gospel values
                that define the congregation&apos;s identity.
              </p>
            </div>
            <div className="hidden lg:block w-[16px] h-[16px] rounded-full bg-[#3a9ed4] border-[3px] border-[#eef4fb] shadow-[0_0_0_3px_#3a9ed4] shrink-0 mt-[30px] relative z-1"></div>
            <div className="hidden lg:block flex-1"></div>
          </Reveal>

          <Reveal
            delay={300}
            className="flex flex-col lg:flex-row-reverse gap-[12px] lg:gap-[60px] mb-[44px] items-start"
          >
            <div className="flex-1 bg-white rounded-[14px] p-[26px_30px] shadow-[0_4px_20px_rgba(27,79,168,0.08)] border border-[#5bb8e8]/15 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_36px_rgba(27,79,168,0.14)] w-full block">
              <div className="font-cormorant text-[36px] font-bold text-[#3a9ed4] mb-1.5">
                Today
              </div>
              <div className="font-montserrat text-[13px] font-semibold text-[#1b4fa8] mb-2 uppercase tracking-[1px]">
                USA Province &amp; Beyond
              </div>
              <p className="text-[14px] text-[#5a6a80] leading-[1.7] font-lato">
                With 6 active communities across Texas, Florida, and Washington
                DC, and sisters serving in 20+ countries, the mission continues
                to grow — one transformed life at a time.
              </p>
            </div>
            <div className="hidden lg:block w-[16px] h-[16px] rounded-full bg-[#3a9ed4] border-[3px] border-[#eef4fb] shadow-[0_0_0_3px_#3a9ed4] shrink-0 mt-[30px] relative z-1"></div>
            <div className="hidden lg:block flex-1"></div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
