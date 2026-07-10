import React from 'react';
import { Reveal } from './reveal';

export function PrayerSection() {
  return (
    <section
      id="prayer"
      className="py-[70px] md:py-[110px] bg-[#1b4fa8] bg-[radial-gradient(ellipse_at_10%_80%,rgba(91,184,232,0.09)_0%,transparent_50%),radial-gradient(ellipse_at_90%_20%,rgba(10,34,85,0.6)_0%,transparent_50%)]"
    >
      <div className="max-w-[1240px] mx-auto px-5 md:px-[40px]">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-[40px] lg:gap-[80px] items-center">
          <Reveal direction="left">
            <span className="font-montserrat text-[11px] font-semibold tracking-[4px] uppercase text-[#5bb8e8] block mb-4">
              Intercession
            </span>
            <h2 className="font-cormorant text-[clamp(32px,4vw,52px)] font-semibold leading-[1.1] text-white mb-[18px]">
              We Pray{' '}
              <em className="text-[#87ceeb] italic font-cormorant">With You</em>
            </h2>
            <div className="w-[60px] h-[2px] bg-[#5bb8e8] my-[18px]"></div>
            <p className="font-lato text-[17px] leading-[1.85] text-white/70 mb-[20px]">
              Our sisters lift up every prayer request in daily Mass and
              communal prayer. Submit your intention and know that you are not
              alone — you are held in the hearts of our entire congregation.
            </p>
            <p className="font-lato text-[17px] leading-[1.85] text-white/70">
              All submissions are treated with complete confidentiality and
              lifted in prayer by our community of sisters across all our
              locations.
            </p>

            <div className="flex flex-col gap-[18px] mt-[32px]">
              <div className="p-[18px_18px_18px_24px] border-l-2 border-l-[#5bb8e8] bg-white/4 rounded-r-[10px]">
                <p className="font-cormorant text-[17px] italic text-white/80 mb-[6px] leading-[1.6]">
                  &quot;Ask and it shall be given to you; seek and you shall
                  find.&quot;
                </p>
                <cite className="font-montserrat text-[11px] tracking-[2px] uppercase text-[#5bb8e8] not-italic">
                  Matthew 7:7
                </cite>
              </div>
              <div className="p-[18px_18px_18px_24px] border-l-2 border-l-[#5bb8e8] bg-white/4 rounded-r-[10px]">
                <p className="font-cormorant text-[17px] italic text-white/80 mb-[6px] leading-[1.6]">
                  &quot;Do not be anxious about anything, but in every
                  situation, by prayer and petition, present your requests to
                  God.&quot;
                </p>
                <cite className="font-montserrat text-[11px] tracking-[2px] uppercase text-[#5bb8e8] not-italic">
                  Philippians 4:6
                </cite>
              </div>
            </div>
          </Reveal>

          <Reveal
            direction="right"
            className="bg-white/6 backdrop-blur-[20px] border border-white/12 rounded-[20px] p-[30px] md:p-[42px]"
          >
            <span className="font-montserrat text-[11px] font-semibold tracking-[4px] uppercase text-[#5bb8e8] block mb-6">
              Submit Your Intention
            </span>

            <div className="mb-[16px]">
              <label className="block font-montserrat text-[11px] font-semibold tracking-[1.5px] uppercase text-white/55 mb-[8px]">
                Your Name
              </label>
              <input
                type="text"
                placeholder="Your full name"
                className="w-full bg-white/8 border border-white/15 rounded-[10px] p-[13px_16px] font-lato text-[15px] text-white outline-none transition-all duration-300 placeholder:text-white/35 focus:border-[#5bb8e8] focus:shadow-[0_0_0_3px_rgba(91,184,232,0.2)]"
              />
            </div>

            <div className="mb-[16px]">
              <label className="block font-montserrat text-[11px] font-semibold tracking-[1.5px] uppercase text-white/55 mb-[8px]">
                Email Address
              </label>
              <input
                type="email"
                placeholder="your@email.com"
                className="w-full bg-white/8 border border-white/15 rounded-[10px] p-[13px_16px] font-lato text-[15px] text-white outline-none transition-all duration-300 placeholder:text-white/35 focus:border-[#5bb8e8] focus:shadow-[0_0_0_3px_rgba(91,184,232,0.2)]"
              />
            </div>

            <div className="mb-[16px]">
              <label className="block font-montserrat text-[11px] font-semibold tracking-[1.5px] uppercase text-white/55 mb-[8px]">
                Prayer Intention
              </label>
              <textarea
                placeholder="Share your prayer intention with our sisters..."
                className="w-full min-h-[120px] resize-y bg-white/8 border border-white/15 rounded-[10px] p-[13px_16px] font-lato text-[15px] text-white outline-none transition-all duration-300 placeholder:text-white/35 focus:border-[#5bb8e8] focus:shadow-[0_0_0_3px_rgba(91,184,232,0.2)]"
              ></textarea>
            </div>

            <button className="btn-sky w-full justify-center flex items-center gap-2 py-[15px] px-[34px] rounded-full font-montserrat text-[13px] font-bold tracking-[2px] uppercase no-underline cursor-pointer transition-all duration-300">
              Submit Prayer Request
            </button>

            <p className="font-lato italic text-[13px] text-white/40 mt-[14px] leading-[1.6]">
              All submissions are treated with complete confidentiality and
              lifted in prayer by our community.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
