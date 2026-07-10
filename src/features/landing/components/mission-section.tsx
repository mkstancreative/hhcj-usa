import { Link } from '@tanstack/react-router';

import { Reveal } from './reveal';

export function MissionSection() {
  return (
    <section id="mission" className="py-[70px] md:py-[110px] bg-white">
      <div className="max-w-[1240px] mx-auto px-5 md:px-[40px]">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-[40px] md:gap-[80px] items-center">
          <Reveal direction="left" className="relative">
            <div className="absolute -top-5 -left-5 right-5 bottom-5 border-2 border-[#5bb8e8]/25 rounded-[16px] z-0 hidden md:block"></div>
            <div className="w-full aspect-4/5 rounded-[14px] overflow-hidden relative z-1 bg-[#1b4fa8]/10 shadow-2xl">
              <img
                src="/15.jpg"
                alt="Community and Mission"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 hover:scale-105"
              />
            </div>
            <div className="absolute -bottom-[18px] -right-[18px] z-2 bg-[#1b4fa8] text-white p-[16px_22px] rounded-[12px] shadow-[0_8px_24px_rgba(27,79,168,0.4)] text-center font-montserrat text-[11px] font-bold tracking-[2px]">
              <strong className="block font-cormorant text-[28px] font-bold tracking-normal text-[#87ceeb]">
                1931
              </strong>
              FOUNDED
            </div>
          </Reveal>

          <Reveal direction="right">
            <span className="font-montserrat text-[11px] font-semibold tracking-[4px] uppercase text-[#5bb8e8] block mb-4">
              Who We Are
            </span>
            <h2 className="font-cormorant text-[clamp(32px,4vw,52px)] font-semibold leading-[1.1] text-[#1b4fa8] mb-[18px]">
              Faithful to the Gospel.
              <br />
              Committed to the{' '}
              <em className="text-[#3a9ed4] italic font-cormorant">
                Vulnerable.
              </em>
            </h2>
            <div className="w-[60px] h-[2px] bg-[#5bb8e8] my-[18px]"></div>

            <p className="font-lato text-[17px] leading-[1.85] text-[#5a6a80] mb-[18px]">
              Faithful to Gospel values and the charism of our Foundress, we
              commit ourselves to the transformation of lives through prophetic
              witness, community living, participatory leadership, and apostolic
              ministry — with a special option for the poor, women, and
              children.
            </p>
            <p className="font-lato text-[17px] leading-[1.85] text-[#5a6a80]">
              The Congregation was founded by Mother Mary Charles Magdalen
              Walker, a Religious Sister of Charity dedicated to transforming
              lives through faith and unwavering service to the most vulnerable.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-[18px] my-[32px]">
              <div className="flex gap-[14px] items-start p-[18px] rounded-[12px] bg-[#eef4fb] border border-[#5bb8e8]/20 transition-all duration-300 hover:-translate-y-[3px] hover:shadow-[0_8px_24px_rgba(27,79,168,0.1)]">
                <div className="w-[34px] h-[34px] shrink-0 bg-[#1b4fa8] rounded-[8px] flex items-center justify-center text-white text-[15px]">
                  ✦
                </div>
                <div>
                  <strong className="block font-montserrat text-[13px] font-semibold text-[#1b4fa8] mb-[3px]">
                    Prophetic Witness
                  </strong>
                  <span className="text-[13px] text-[#5a6a80] leading-normal">
                    Speaking truth through action and presence
                  </span>
                </div>
              </div>

              <div className="flex gap-[14px] items-start p-[18px] rounded-[12px] bg-[#eef4fb] border border-[#5bb8e8]/20 transition-all duration-300 hover:-translate-y-[3px] hover:shadow-[0_8px_24px_rgba(27,79,168,0.1)]">
                <div className="w-[34px] h-[34px] shrink-0 bg-[#1b4fa8] rounded-[8px] flex items-center justify-center text-white text-[15px]">
                  🤲
                </div>
                <div>
                  <strong className="block font-montserrat text-[13px] font-semibold text-[#1b4fa8] mb-[3px]">
                    Option for the Poor
                  </strong>
                  <span className="text-[13px] text-[#5a6a80] leading-normal">
                    Centering the marginalized in all we do
                  </span>
                </div>
              </div>

              <div className="flex gap-[14px] items-start p-[18px] rounded-[12px] bg-[#eef4fb] border border-[#5bb8e8]/20 transition-all duration-300 hover:-translate-y-[3px] hover:shadow-[0_8px_24px_rgba(27,79,168,0.1)]">
                <div className="w-[34px] h-[34px] shrink-0 bg-[#1b4fa8] rounded-[8px] flex items-center justify-center text-white text-[15px]">
                  🏘
                </div>
                <div>
                  <strong className="block font-montserrat text-[13px] font-semibold text-[#1b4fa8] mb-[3px]">
                    Community Living
                  </strong>
                  <span className="text-[13px] text-[#5a6a80] leading-normal">
                    Strength through shared purpose and joy
                  </span>
                </div>
              </div>

              <div className="flex gap-[14px] items-start p-[18px] rounded-[12px] bg-[#eef4fb] border border-[#5bb8e8]/20 transition-all duration-300 hover:-translate-y-[3px] hover:shadow-[0_8px_24px_rgba(27,79,168,0.1)]">
                <div className="w-[34px] h-[34px] shrink-0 bg-[#1b4fa8] rounded-[8px] flex items-center justify-center text-white text-[15px]">
                  ✝
                </div>
                <div>
                  <strong className="block font-montserrat text-[13px] font-semibold text-[#1b4fa8] mb-[3px]">
                    Apostolic Ministry
                  </strong>
                  <span className="text-[13px] text-[#5a6a80] leading-normal">
                    Serving God through serving others
                  </span>
                </div>
              </div>
            </div>

            <Link
              to="/about/history"
              className="font-montserrat text-[13px] font-semibold tracking-[1.5px] uppercase text-[#3a9ed4] no-underline inline-flex items-center gap-2 transition-all duration-300 hover:gap-[14px]"
            >
              Learn Our Full History →
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
