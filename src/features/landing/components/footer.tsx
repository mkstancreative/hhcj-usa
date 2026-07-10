'use client';

import { Link } from '@tanstack/react-router';

export function Footer() {
  return (
    <footer className="bg-[#0a2255] pt-[80px] px-5 border-t border-[#5bb8e8]/20">
      <div className="max-w-[1240px] mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1.5fr] gap-[40px] lg:gap-[56px] pb-[56px]">
        <div>
          <Link
            to="/"
            className="inline-block transition-opacity duration-300"
          >
            <img
              src="/hhcj.png"
              alt="HHCJ Logo"
              width={120}
              height={50}
              className="h-[50px] w-auto object-contain"
            />
          </Link>
          <p className="font-lato text-[14px] italic text-white/50 leading-[1.75] my-[16px] mb-[22px]">
            Handmaids of the Holy Child Jesus — transforming lives through
            faith, service, and compassion since 1931.
          </p>
          <div className="flex flex-col gap-[10px]">
            <span className="font-lato text-[14px] text-white/60 flex items-center gap-[10px]">
              📍 HHCJ Ancilla Convent 3614 Englewood Drive Pearland, Texas 77584
            </span>
            <span className="font-lato text-[14px] text-white/60 flex items-center gap-[10px]">
              📞 (281) 692-0049
            </span>
            <span className="font-lato text-[14px] text-white/60 flex items-center gap-[10px]">
              📞 (281) 692-0098
            </span>
            <span className="font-lato text-[14px] text-white/60 flex items-center gap-[10px]">
              ✉ usa@hhcj.org
            </span>
          </div>
          <div className="flex gap-[10px] mt-[22px]">
            <a
              href="https://www.facebook.com/profile.php?id=100085330871661"
              target="_blank"
              rel="noopener noreferrer"
              className="w-[38px] h-[38px] rounded-full border border-[#5bb8e8]/40 flex items-center justify-center text-white/60 text-[13px] no-underline font-montserrat font-bold transition-all duration-300 hover:bg-[#3a9ed4] hover:border-[#3a9ed4] hover:text-white hover:-translate-y-[2px]"
            >
              f
            </a>
            {/* <Link
              to="#"
              className="w-[38px] h-[38px] rounded-full border border-[#5bb8e8]/40 flex items-center justify-center text-white/60 text-[13px] no-underline font-montserrat font-bold transition-all duration-300 hover:bg-[#3a9ed4] hover:border-[#3a9ed4] hover:text-white hover:-translate-y-[2px]"
            >˝
              in
            </Link>
            <Link
              to="#"
              className="w-[38px] h-[38px] rounded-full border border-[#5bb8e8]/40 flex items-center justify-center text-white/60 text-[13px] no-underline font-montserrat font-bold transition-all duration-300 hover:bg-[#3a9ed4] hover:border-[#3a9ed4] hover:text-white hover:-translate-y-[2px]"
            >
              ▶
            </Link> */}
          </div>
        </div>

        <div>
          <h4 className="font-montserrat text-[11px] font-semibold tracking-[3px] uppercase text-[#5bb8e8] mb-[20px]">
            Explore
          </h4>
          <ul className="list-none flex flex-col gap-[10px] p-0 m-0">
            <li>
              <Link
                to="/about/mission"
                className="font-lato text-[14px] text-white/60 no-underline transition-all duration-300 block hover:text-[#87ceeb] hover:pl-1.5"
              >
                Our Mission
              </Link>
            </li>
            <li>
              <Link
                to="/about/history"
                className="font-lato text-[14px] text-white/60 no-underline transition-all duration-300 block hover:text-[#87ceeb] hover:pl-1.5"
              >
                History
              </Link>
            </li>

            <li>
              <Link
                to="/events"
                className="font-lato text-[14px] text-white/60 no-underline transition-all duration-300 block hover:text-[#87ceeb] hover:pl-1.5"
              >
                Events
              </Link>
            </li>
            <li>
              <Link
                to="/contact"
                className="font-lato text-[14px] text-white/60 no-underline transition-all duration-300 block hover:text-[#87ceeb] hover:pl-1.5"
              >
                Contact
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="font-montserrat text-[11px] font-semibold tracking-[3px] uppercase text-[#5bb8e8] mb-[20px]">
            Ministry
          </h4>
          <ul className="list-none flex flex-col gap-[10px] p-0 m-0">
            <li>
              <Link
                to="/request-prayer"
                className="font-lato text-[14px] text-white/60 no-underline transition-all duration-300 block hover:text-[#87ceeb] hover:pl-1.5"
              >
                Request Prayer
              </Link>
            </li>
            <li>
              <Link
                to="/donate"
                className="font-lato text-[14px] text-white/60 no-underline transition-all duration-300 block hover:text-[#87ceeb] hover:pl-1.5"
              >
                Donate
              </Link>
            </li>

            <li>
              <Link
                to="/photo-gallery"
                className="font-lato text-[14px] text-white/60 no-underline transition-all duration-300 block hover:text-[#87ceeb] hover:pl-1.5"
              >
                Photo Gallery
              </Link>
            </li>
            <li>
              <Link
                to="/where-we-serve"
                className="font-lato text-[14px] text-white/60 no-underline transition-all duration-300 block hover:text-[#87ceeb] hover:pl-1.5"
              >
                Where We Serve
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="font-montserrat text-[11px] font-semibold tracking-[3px] uppercase text-[#5bb8e8] mb-[20px]">
            Every Gift Matters
          </h4>
          <p className="font-lato text-[14px] text-white/60 leading-[1.7] mb-[18px]">
            Your donation transforms lives and spreads the Gospel mission
            worldwide. Choose an amount to get started.
          </p>

          <Link
            to="/donate"
            className="btn-sky w-full justify-center flex items-center gap-2 py-[15px] px-[34px] rounded-full font-montserrat text-[13px] font-bold tracking-[2px] uppercase no-underline cursor-pointer transition-all duration-300"
          >
            Donate Now ↗
          </Link>
        </div>
      </div>

      <div className="max-w-[1240px] mx-auto border-t border-white/10 py-[24px] flex justify-between items-center flex-wrap gap-[12px]">
        <p className="font-lato text-[13px] text-white/30 leading-none">
          © 2026 HHCJ USA Province. All rights reserved.
        </p>
        <div className="flex gap-[20px]">
          <a
            href="#"
            className="font-lato text-[12px] text-white/30 no-underline transition-colors duration-300 hover:text-[#87ceeb]"
          >
            Privacy Policy
          </a>
          <a
            href="#"
            className="font-lato text-[12px] text-white/30 no-underline transition-colors duration-300 hover:text-[#87ceeb]"
          >
            Terms
          </a>
          <a
            href="/sitemap.xml"
            className="font-lato text-[12px] text-white/30 no-underline transition-colors duration-300 hover:text-[#87ceeb]"
          >
            Sitemap
          </a>
        </div>
        <p className="font-lato text-[13px] text-white/30 leading-none">
          Made with ❤️ for the mission
        </p>
      </div>
    </footer>
  );
}
