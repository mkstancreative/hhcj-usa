'use client';

import { Reveal } from './reveal';
import { ServeGlobe } from './serve-globe';

export function WhereWeServeSection() {
  const locations = [
    {
      num: '01',
      city: 'Pearland',
      state: 'Texas · USA Province',
      region: 'Gulf Coast Community',
      d: 100,
      glowColor: '#5bb8e8',
    },
    {
      num: '02',
      city: 'Houston',
      state: 'Texas · USA Province',
      region: 'Metropolitan Community',
      d: 200,
      glowColor: '#3a9ed4',
    },
    {
      num: '03',
      city: 'South Houston',
      state: 'Texas · USA Province',
      region: 'Southern District',
      d: 300,
      glowColor: '#87ceeb',
    },
    {
      num: '04',
      city: 'Galveston',
      state: 'Texas · USA Province',
      region: 'Island City Community',
      d: 400,
      glowColor: '#5bb8e8',
    },
    {
      num: '05',
      city: 'New Port Richey',
      state: 'Florida · USA Province',
      region: 'Gulf Shore Community',
      d: 500,
      glowColor: '#3a9ed4',
    },
    {
      num: '06',
      city: 'Washington',
      state: 'D.C. · USA Province',
      region: 'The Capital Community',
      d: 600,
      glowColor: '#87ceeb',
    },
  ];

  return (
    <section
      id="serve"
      className="relative py-[90px] md:py-[140px] bg-[#061230] overflow-hidden"
    >
      {/* 3D Background Globe */}
      <div className="absolute inset-0 z-0">
        <ServeGlobe />
        <div className="absolute inset-0 bg-linear-to-b from-[#061230] via-transparent to-[#061230] pointer-events-none" />
        <div className="absolute inset-0 bg-linear-to-r from-[#061230]/90 via-transparent to-[#061230]/90 pointer-events-none" />
      </div>

      <div className="relative z-10 max-w-[1240px] mx-auto px-5 md:px-[40px]">
        <Reveal className="text-center mb-[80px]">
          <div className="inline-flex items-center gap-[10px] border border-[#5bb8e8]/30 px-5 py-2 rounded-full mb-[24px] backdrop-blur-md bg-white/5 shadow-[0_0_15px_rgba(91,184,232,0.15)]">
            <div className="w-1.5 h-1.5 rounded-full bg-[#5bb8e8] animate-[pulse_2s_infinite]"></div>
            <span className="font-montserrat text-[11px] font-semibold tracking-[4px] uppercase text-[#5bb8e8]">
              Our Presence
            </span>
          </div>
          <h2 className="font-cormorant text-[clamp(40px,5vw,64px)] font-bold leading-[1.1] text-white drop-shadow-lg">
            Serving Across America
          </h2>
          <div className="w-[80px] h-px bg-linear-to-r from-transparent via-[#5bb8e8] to-transparent mx-auto my-[24px]"></div>
          <p className="font-lato text-[18px] md:text-[20px] leading-[1.8] text-[#a0b0c6] max-w-[600px] mx-auto drop-shadow-md">
            From the Gulf Coast to the nation&apos;s capital, our sisters bring
            the mission to every community they touch.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-[24px] mt-[50px] perspective-distant">
          {locations.map((loc) => (
            <Reveal
              key={loc.num}
              delay={loc.d}
              className="group relative rounded-[20px] p-px overflow-hidden transition-all duration-500 hover:-translate-y-[8px] hover:scale-[1.02] cursor-pointer"
            >
              {/* Animated Gradient Border */}
              <div
                className="absolute inset-0 opacity-20 group-hover:opacity-100 transition-opacity duration-500"
                style={{
                  background: `linear-gradient(135deg, ${loc.glowColor} 0%, transparent 50%, ${loc.glowColor}80 100%)`,
                }}
              />
              <div className="absolute inset-0 bg-[#3a9ed4]/20 blur-xl opacity-0 group-hover:opacity-30 transition-opacity duration-500 rounded-[20px]" />

              {/* Glass Card Content */}
              <div className="relative h-full rounded-[19px] p-[32px] bg-[#08183a]/80 backdrop-blur-lg border border-white/5">
                {/* Floating Numeral */}
                <div className="absolute -top-3 right-4 font-cormorant text-[80px] font-black text-white/3 leading-none group-hover:text-white/8 transition-colors duration-500 pointer-events-none">
                  {loc.num}
                </div>

                <div className="font-cormorant text-[36px] font-bold text-white mb-[8px] drop-shadow-md transition-colors duration-300 group-hover:text-[#5bb8e8]">
                  {loc.city}
                </div>

                <div className="flex items-center gap-3 my-[12px]">
                  <div
                    className="w-1.5 h-1.5 rounded-full"
                    style={{
                      backgroundColor: loc.glowColor,
                      boxShadow: `0 0 8px ${loc.glowColor}`,
                    }}
                  ></div>
                  <div className="font-montserrat text-[11px] font-semibold tracking-[2px] uppercase text-[#a0b0c6]">
                    {loc.state}
                  </div>
                </div>

                <div className="text-[14px] text-[#5a6a80] font-lato mt-[8px]">
                  {loc.region}
                </div>

                <div className="mt-[20px] w-full h-px bg-linear-to-r from-white/10 to-transparent"></div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
