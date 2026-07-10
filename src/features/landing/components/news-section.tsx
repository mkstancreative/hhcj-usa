import React from 'react';
import { Link } from '@tanstack/react-router';

import { Reveal } from './reveal';

export function NewsSection() {
  const newsItems = [
    {
      id: 1,
      category: 'Mission Update',
      date: 'March 1, 2026',
      title: 'Sisters Launch New Youth Ministry in Houston',
      excerpt:
        'A new after-school program in South Houston is already serving over 120 children with tutoring, mentorship, and faith formation guided by our sisters.',
      image: '/16.jpg',
      delay: 100,
      glowColor: '#5bb8e8',
    },
    {
      id: 2,
      category: 'Vocations',
      date: 'February 14, 2026',
      title: 'Sister Agnes Shares Her Vocation Story',
      excerpt:
        "In a moving interview, Sister Agnes reflects on the moment she heard God's call, the joy of community life, and what she wishes more young women knew about religious vocation.",
      image: '/14.jpg',
      delay: 200,
      glowColor: '#3a9ed4',
    },
    {
      id: 3,
      category: 'Events',
      date: 'January 28, 2026',
      title: 'Annual Gala Raises Record Funds for Mission',
      excerpt:
        "This year's Annual Mission Gala exceeded all expectations, raising over $180,000 to fund education, healthcare, and community development programs across our apostolates.",
      image: '/13.jpg',
      delay: 300,
      glowColor: '#87ceeb',
    },
  ];

  return (
    <section
      id="news"
      className="relative py-[90px] md:py-[140px] bg-[#040d21] overflow-hidden"
    >
      {/* Background Abstract Effects */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-[#1b4fa8]/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 right-1/4 w-[600px] h-[600px] bg-[#3a9ed4]/5 rounded-full blur-[150px]" />

        {/* Subtle dot grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)',
            backgroundSize: '40px 40px',
          }}
        />
      </div>

      <div className="relative z-10 max-w-[1240px] mx-auto px-5 md:px-[40px]">
        <Reveal className="text-center mb-[80px]">
          <div className="inline-flex items-center gap-[10px] border border-[#5bb8e8]/30 px-5 py-2 rounded-full mb-[24px] backdrop-blur-md bg-white/5 shadow-[0_0_15px_rgba(91,184,232,0.15)]">
            <div className="w-1.5 h-1.5 rounded-full bg-[#5bb8e8] animate-[pulse_2s_infinite]"></div>
            <span className="font-montserrat text-[11px] font-semibold tracking-[4px] uppercase text-[#5bb8e8]">
              Latest From HHCJ
            </span>
          </div>
          <h2 className="font-cormorant text-[clamp(40px,5vw,64px)] font-bold leading-[1.1] text-white drop-shadow-lg">
            News, Stories &amp; Mission Updates
          </h2>
          <div className="w-[80px] h-px bg-linear-to-r from-transparent via-[#5bb8e8] to-transparent mx-auto my-[24px]"></div>
          <p className="font-lato text-[18px] md:text-[20px] leading-[1.8] text-[#a0b0c6] max-w-[600px] mx-auto drop-shadow-md">
            Stay informed about the work being done in God&apos;s name across
            our apostolates and communities.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[30px] mt-[50px] perspective-distant">
          {newsItems.map((item) => (
            <Reveal
              key={item.id}
              delay={item.delay}
              className="group relative rounded-[24px] p-px overflow-hidden transition-all duration-500 hover:-translate-y-[8px] hover:scale-[1.02] cursor-pointer"
            >
              {/* Animated Glowing Border */}
              <div
                className="absolute inset-0 opacity-20 group-hover:opacity-100 transition-opacity duration-700"
                style={{
                  background: `linear-gradient(135deg, ${item.glowColor} 0%, transparent 40%, transparent 60%, ${item.glowColor}80 100%)`,
                }}
              />
              <div className="absolute inset-0 bg-[#1b4fa8]/20 blur-2xl opacity-0 group-hover:opacity-40 transition-opacity duration-700 rounded-[24px]" />

              {/* Card Content Container */}
              <div className="relative flex flex-col h-full rounded-[23px] bg-[#08183a]/90 backdrop-blur-xl border border-white/5 overflow-hidden z-10">
                {/* Image Section */}
                <div className="relative h-[240px] w-full overflow-hidden">
                  <div className="absolute inset-0 bg-[#0a2255] z-0" />
                  <img
                    src={item.image}
                    alt={item.title}
                    className="absolute inset-0 w-full h-full object-cover opacity-80 mix-blend-lighten group-hover:opacity-100 group-hover:mix-blend-normal transition-all duration-700 group-hover:scale-110"
                  />
                  {/* Image Overlays */}
                  <div className="absolute inset-0 bg-linear-to-t from-[#08183a] via-transparent to-transparent z-10" />
                  <div className="absolute inset-0 bg-[#1b4fa8]/20 group-hover:bg-transparent transition-colors duration-500 z-10" />

                  {/* Category Badge on Image */}
                  <div className="absolute top-[20px] left-[20px] z-20">
                    <div className="inline-block bg-[#08183a]/80 backdrop-blur-md border border-white/10 text-white px-[14px] py-[6px] rounded-full font-montserrat text-[10px] font-bold tracking-[1.5px] uppercase shadow-lg">
                      {item.category}
                    </div>
                  </div>
                </div>

                {/* Text Section */}
                <div className="p-[32px] flex flex-col flex-1 relative z-20">
                  <div className="flex items-center gap-2 mb-[12px]">
                    <div
                      className="w-1.5 h-1.5 rounded-full"
                      style={{
                        backgroundColor: item.glowColor,
                        boxShadow: `0 0 8px ${item.glowColor}`,
                      }}
                    />
                    <div className="text-[12px] text-[#a0b0c6] font-montserrat tracking-[1px] uppercase">
                      {item.date}
                    </div>
                  </div>

                  <h3 className="font-cormorant text-[24px] font-bold text-white leading-tight mb-[16px] transition-colors duration-300 group-hover:text-[#5bb8e8]">
                    {item.title}
                  </h3>

                  <p className="text-[15px] text-[#5a6a80] leading-[1.7] mb-[24px] font-lato flex-1">
                    {item.excerpt}
                  </p>

                  {/* Read Story Link */}
                  <div className="mt-auto pt-[20px] border-t border-white/5 flex items-center justify-between">
                    <span className="font-montserrat text-[12px] font-bold tracking-[2px] uppercase text-[#a0b0c6] group-hover:text-white transition-colors duration-300">
                      Read Story
                    </span>
                    <div className="w-[36px] h-[36px] rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-[#5bb8e8] group-hover:bg-[#5bb8e8] group-hover:text-[#08183a] group-hover:scale-110 transition-all duration-300">
                      →
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="text-center mt-[70px]">
          <Link
            to="/events"
            className="group relative inline-flex items-center gap-3 py-[18px] px-[42px] rounded-full font-montserrat text-[13px] font-bold tracking-[2px] uppercase text-white overflow-hidden"
          >
            {/* Button Background Gradient */}
            <div className="absolute inset-0 bg-linear-to-r from-[#1b4fa8] to-[#0f3278] transition-transform duration-500 group-hover:scale-105" />

            {/* Button Glow */}
            <div className="absolute -inset-1 bg-linear-to-r from-[#5bb8e8] to-[#1b4fa8] blur opacity-30 group-hover:opacity-60 transition duration-500 -z-1" />

            {/* Button Content */}
            <span className="relative z-10 flex items-center gap-2">
              Read All Stories
              <span className="group-hover:translate-x-1 transition-transform duration-300">
                →
              </span>
            </span>
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
