import React from 'react';
import { Link } from '@tanstack/react-router';
import { Reveal } from './reveal';

export function EventsSection() {
  return (
    <section id="events" className="py-[70px] md:py-[110px] bg-white">
      <div className="max-w-[1240px] mx-auto px-5 md:px-[40px]">
        <Reveal className="text-center mb-[60px]">
          <span className="font-montserrat text-[11px] font-semibold tracking-[4px] uppercase text-[#5bb8e8] block mb-4">
            Upcoming Events
          </span>
          <h2 className="font-cormorant text-[clamp(32px,4vw,52px)] font-semibold leading-[1.1] text-[#1b4fa8]">
            Join Us in Mission and Prayer
          </h2>
          <div className="w-[60px] h-[2px] bg-[#5bb8e8] mx-auto my-[18px]"></div>
          <p className="font-lato text-[17px] leading-[1.85] text-[#5a6a80]">
            Be part of our gatherings, fundraisers, prayer vigils, and community
            celebrations.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[24px] mt-[50px]">
          <Reveal
            delay={100}
            className="bg-white rounded-[16px] border-l-4 border-l-[#3a9ed4] p-[30px_26px] shadow-[0_4px_16px_rgba(27,79,168,0.07)] transition-all duration-300 hover:-translate-y-[6px] hover:shadow-[0_16px_48px_rgba(27,79,168,0.14)] overflow-hidden"
          >
            <div className="inline-flex flex-col items-center bg-[#1b4fa8] text-white w-[54px] h-[62px] rounded-[10px] justify-center mb-[18px]">
              <span className="font-montserrat text-[9px] font-semibold tracking-[1.5px] uppercase text-[#87ceeb]">
                Apr
              </span>
              <span className="font-cormorant text-[28px] font-bold leading-none text-white">
                12
              </span>
            </div>
            <div className="inline-block mb-[12px] bg-[#1b4fa8]/10 text-[#1b4fa8] p-[4px_12px] rounded-full font-montserrat text-[10px] font-bold tracking-[1.5px] uppercase">
              Fundraiser
            </div>
            <div className="font-cormorant text-[22px] font-semibold text-[#1b4fa8] mb-[8px] leading-[1.3]">
              Annual Mission Gala
            </div>
            <div className="text-[13px] text-[#5a6a80] mb-[10px] flex items-center gap-[5px] font-lato">
              📍 Houston, TX
            </div>
            <p className="text-[14px] text-[#5a6a80] leading-[1.65] mb-[18px] font-lato">
              An elegant evening celebrating 90+ years of mission, community,
              and transformed lives — with dinner, awards, and stories from the
              field.
            </p>
            <a
              href="#"
              className="font-montserrat text-[13px] font-semibold tracking-[1.5px] uppercase text-[#3a9ed4] no-underline inline-flex items-center gap-2 transition-all duration-300 hover:gap-[14px]"
            >
              View Details →
            </a>
          </Reveal>

          <Reveal
            delay={200}
            className="bg-white rounded-[16px] border-l-4 border-l-[#3a9ed4] p-[30px_26px] shadow-[0_4px_16px_rgba(27,79,168,0.07)] transition-all duration-300 hover:-translate-y-[6px] hover:shadow-[0_16px_48px_rgba(27,79,168,0.14)] overflow-hidden"
          >
            <div className="inline-flex flex-col items-center bg-[#1b4fa8] text-white w-[54px] h-[62px] rounded-[10px] justify-center mb-[18px]">
              <span className="font-montserrat text-[9px] font-semibold tracking-[1.5px] uppercase text-[#87ceeb]">
                May
              </span>
              <span className="font-cormorant text-[28px] font-bold leading-none text-white">
                03
              </span>
            </div>
            <div className="inline-block mb-[12px] bg-[#1b4fa8]/10 text-[#1b4fa8] p-[4px_12px] rounded-full font-montserrat text-[10px] font-bold tracking-[1.5px] uppercase">
              Vocations
            </div>
            <div className="font-cormorant text-[22px] font-semibold text-[#1b4fa8] mb-[8px] leading-[1.3]">
              Vocations Open Day
            </div>
            <div className="text-[13px] text-[#5a6a80] mb-[10px] flex items-center gap-[5px] font-lato">
              📍 Washington, DC
            </div>
            <p className="text-[14px] text-[#5a6a80] leading-[1.65] mb-[18px] font-lato">
              A discernment retreat for young women feeling called to religious
              life. Meet our sisters, pray with us, and discover God&apos;s plan
              for your life.
            </p>
            <a
              href="#"
              className="font-montserrat text-[13px] font-semibold tracking-[1.5px] uppercase text-[#3a9ed4] no-underline inline-flex items-center gap-2 transition-all duration-300 hover:gap-[14px]"
            >
              View Details →
            </a>
          </Reveal>

          <Reveal
            delay={300}
            className="bg-white rounded-[16px] border-l-4 border-l-[#3a9ed4] p-[30px_26px] shadow-[0_4px_16px_rgba(27,79,168,0.07)] transition-all duration-300 hover:-translate-y-[6px] hover:shadow-[0_16px_48px_rgba(27,79,168,0.14)] overflow-hidden"
          >
            <div className="inline-flex flex-col items-center bg-[#1b4fa8] text-white w-[54px] h-[62px] rounded-[10px] justify-center mb-[18px]">
              <span className="font-montserrat text-[9px] font-semibold tracking-[1.5px] uppercase text-[#87ceeb]">
                May
              </span>
              <span className="font-cormorant text-[28px] font-bold leading-none text-white">
                24
              </span>
            </div>
            <div className="inline-block mb-[12px] bg-[#1b4fa8]/10 text-[#1b4fa8] p-[4px_12px] rounded-full font-montserrat text-[10px] font-bold tracking-[1.5px] uppercase">
              Prayer
            </div>
            <div className="font-cormorant text-[22px] font-semibold text-[#1b4fa8] mb-[8px] leading-[1.3]">
              Community Prayer Vigil
            </div>
            <div className="text-[13px] text-[#5a6a80] mb-[10px] flex items-center gap-[5px] font-lato">
              📍 Galveston, TX
            </div>
            <p className="text-[14px] text-[#5a6a80] leading-[1.65] mb-[18px] font-lato">
              Our monthly intercessory prayer gathering open to the entire
              community. Submit your intentions in advance and join us for Mass
              and adoration.
            </p>
            <a
              href="#"
              className="font-montserrat text-[13px] font-semibold tracking-[1.5px] uppercase text-[#3a9ed4] no-underline inline-flex items-center gap-2 transition-all duration-300 hover:gap-[14px]"
            >
              View Details →
            </a>
          </Reveal>
        </div>

        <Reveal className="text-center mt-[40px]">
          <Link
            to="/events"
            className="btn-outline-navy inline-flex items-center gap-2 py-[15px] px-[34px] rounded-full font-montserrat text-[13px] font-bold tracking-[2px] uppercase no-underline cursor-pointer transition-all duration-300"
          >
            View All Events
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
