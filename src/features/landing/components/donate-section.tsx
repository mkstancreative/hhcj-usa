'use client';
import { BookOpen, HeartPulse, Utensils } from 'lucide-react';
import { Reveal } from './reveal';
import { Link } from '@tanstack/react-router';

export function DonateSection() {
  // const [activeChip, setActiveChip] = useState('$50');
  // const chips = ['$25', '$50', '$100', '$250', 'Custom'];

  return (
    <section id="donate" className="py-17.5 md:py-27.5 bg-white">
      <div className="max-w-310 mx-auto px-5 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-20 items-center">
          <Reveal direction="left">
            <span className="font-montserrat text-[11px] font-semibold tracking-[4px] uppercase text-[#5bb8e8] block mb-4">
              Make a Difference
            </span>
            <h2 className="font-cormorant text-[clamp(32px,4vw,52px)] font-semibold leading-[1.1] text-[#1b4fa8]">
              Every Gift Changes{' '}
              <em className="text-[#3a9ed4] italic font-cormorant">Lives</em>
            </h2>
            <div className="w-15 h-0.5 bg-[#5bb8e8] my-4.5"></div>

            <p className="font-lato text-[17px] leading-[1.85] text-[#5a6a80]">
              Your generous donation directly funds the education, healthcare,
              and pastoral programs that our sisters carry out daily — in
              Houston, Washington DC, and across 20+ countries worldwide.
            </p>
            <p className="font-lato text-[17px] leading-[1.85] text-[#5a6a80] mt-4">
              Whether it is a one-time gift or monthly giving, every
              contribution matters. Together, we are the hands and feet of
              Christ in the world.
            </p>

            <div className="flex flex-col gap-4 mt-8">
              <div className="flex items-center gap-3.5 p-[16px_20px] bg-[#eef4fb] rounded-2xl border-l-[3px] border-l-[#3a9ed4]">
                <div className="w-10 h-10 rounded-full bg-[#1b4fa8]/10 flex items-center justify-center shrink-0">
                  <Utensils className="w-5 h-5 text-[#1b4fa8]" />
                </div>
                <div>
                  <span className="text-[14px] text-[#5a6a80] ml-2 font-lato">
                    Feed a family for a full week
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-3.5 p-[16px_20px] bg-[#eef4fb] rounded-2xl border-l-[3px] border-l-[#3a9ed4]">
                <div className="w-10 h-10 rounded-full bg-[#1b4fa8]/10 flex items-center justify-center shrink-0">
                  <BookOpen className="w-5 h-5 text-[#1b4fa8]" />
                </div>
                <div>
                  <span className="text-[14px] text-[#5a6a80] ml-2 font-lato">
                    Buy school supplies for 5 children
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-3.5 p-[16px_20px] bg-[#eef4fb] rounded-2xl border-l-[3px] border-l-[#3a9ed4]">
                <div className="w-10 h-10 rounded-full bg-[#1b4fa8]/10 flex items-center justify-center shrink-0">
                  <HeartPulse className="w-5 h-5 text-[#1b4fa8]" />
                </div>
                <div>
                  <span className="text-[14px] text-[#5a6a80] ml-2 font-lato">
                    Provide medical care for a month
                  </span>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal
            direction="right"
            className="bg-[#1b4fa8] rounded-4xl p-7.5 md:p-12 bg-[radial-gradient(circle_at_80%_20%,rgba(91,184,232,0.12)_0%,transparent_60%)]"
          >
            <Link to="/donate" className="mt-10 flex flex-col gap-4">
              <button className="group relative w-full flex items-center justify-center bg-linear-to-r from-[#5bb8e8] to-[#3a9ed4] text-white py-5 px-8.5 rounded-full font-montserrat text-[14px] font-bold tracking-[2px] uppercase transition-all duration-300 shadow-[0_4px_15px_rgba(58,158,212,0.4)] hover:shadow-[0_8px_30px_rgba(58,158,212,0.6)] hover:-translate-y-1 overflow-hidden">
                <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out rounded-full" />
                <span className="relative z-10 flex items-center justify-center gap-2">
                  Donate Now
                  <HeartPulse className="w-5 h-5" />
                </span>
              </button>
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
