import React from 'react';
import { Link } from '@tanstack/react-router';
import { Reveal } from './reveal';

export function GetInvolvedSection() {
  return (
    <section id="get-involved" className="py-[70px] md:py-[110px] bg-[#eef4fb]">
      <div className="max-w-[1240px] mx-auto px-5 md:px-[40px]">
        <Reveal className="text-center mb-[60px]">
          <span className="font-montserrat text-[11px] font-semibold tracking-[4px] uppercase text-[#5bb8e8] block mb-4">
            Get Involved
          </span>
          <h2 className="font-cormorant text-[clamp(32px,4vw,52px)] font-semibold leading-[1.1] text-[#1b4fa8]">
            Two Ways to Make a Difference
          </h2>
          <div className="w-[60px] h-[2px] bg-[#5bb8e8] mx-auto my-[18px]"></div>
          <p className="font-lato text-[17px] leading-[1.85] text-[#5a6a80]">
            Every act of generosity and every vocation shapes the world God
            envisions for all of us.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-[28px]">
          <Reveal
            delay={100}
            className="rounded-[20px] p-8 md:p-[52px_46px] relative overflow-hidden bg-[#1b4fa8] bg-[radial-gradient(circle_at_80%_20%,rgba(91,184,232,0.13)_0%,transparent_60%)]"
          >
            <div className="w-[56px] h-[56px] mb-[26px]">
              <svg viewBox="0 0 56 56" fill="none" className="w-full h-full">
                <path
                  d="M28 8C20 8 14 14 14 22C14 30 28 48 28 48S42 30 42 22C42 14 36 8 28 8Z"
                  stroke="#87CEEB"
                  strokeWidth="2"
                  fill="rgba(91,184,232,0.18)"
                />
                <circle cx="28" cy="22" r="6" fill="#87CEEB" />
              </svg>
            </div>
            <span className="font-montserrat text-[11px] font-semibold tracking-[4px] uppercase text-white/65 block mb-[16px]">
              Support the Mission
            </span>
            <h3 className="font-cormorant text-[clamp(20px,2.5vw,27px)] font-semibold leading-[1.1] text-white mb-[14px]">
              Your Gift Transforms Lives
            </h3>
            <p className="font-lato text-[17px] leading-[1.85] text-white/70">
              For over 90 years, your generosity has fueled our mission —
              feeding the hungry, educating children, and empowering women
              across 20+ countries. No gift is too small to change a life.
            </p>

            <Link
              to="/donate"
              className="btn-sky inline-flex items-center gap-2 py-[15px] px-[34px] rounded-full font-montserrat text-[13px] font-bold tracking-[2px] uppercase no-underline cursor-pointer transition-all duration-300 mt-6"
            >
              Donate Now ↗
            </Link>
          </Reveal>

          <Reveal
            delay={200}
            className="rounded-[20px] p-8 md:p-[52px_46px] relative overflow-hidden bg-white border-[1.5px] border-[#5bb8e8]/30 shadow-[0_8px_40px_rgba(27,79,168,0.08)]"
          >
            <div className="w-[56px] h-[56px] mb-[26px]">
              <svg viewBox="0 0 56 56" fill="none" className="w-full h-full">
                <path
                  d="M28 4L28 52M4 28L52 28"
                  stroke="#1B4FA8"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
                <circle
                  cx="28"
                  cy="28"
                  r="22"
                  stroke="#3A9ED4"
                  strokeWidth="1.5"
                />
              </svg>
            </div>
            <span className="font-montserrat text-[11px] font-semibold tracking-[4px] uppercase text-[#1b4fa8] block mb-[16px]">
              Answer the Call
            </span>
            <h3 className="font-cormorant text-[clamp(20px,2.5vw,27px)] font-semibold leading-[1.1] text-[#1b4fa8] mb-[14px]">
              Discover Your Vocation
            </h3>
            <p className="font-lato text-[17px] leading-[1.85] text-[#5a6a80]">
              Are you being called to serve? Life as a Handmaid of the Holy
              Child Jesus is a journey of profound purpose, joyful community,
              and transformative mission. Come and see.
            </p>
            <div className="my-[22px] pl-5 border-l-[3px] border-[#1b4fa8]/30 font-cormorant text-[19px] italic text-[#5a6a80] leading-[1.65]">
              &quot;Behold the Handmaid of the Lord, be it done unto me
              according to your word.&quot;
            </div>
            <a
              href="https://hhcj.netpro.software"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-navy inline-flex items-center gap-2 py-[15px] px-[34px] rounded-full font-montserrat text-[13px] font-bold tracking-[2px] uppercase no-underline cursor-pointer transition-all duration-300 mt-6"
            >
              Become a Member
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
