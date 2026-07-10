import { Link } from '@tanstack/react-router';
import { useEffect, useState } from 'react';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 60);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      id="navbar"
      className={`fixed top-0 left-0 right-0 z-1000 px-5 md:px-[40px] transition-all duration-400 ${
        scrolled
          ? 'bg-[#0a2255] shadow-[0_4px_30px_rgba(0,0,0,0.35)]'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-[1240px] mx-auto flex items-center justify-between h-[80px]">
        <Link to="/" className="nav-logo transition-opacity duration-300">
          <img
            src="/logo-white-bg.png"
            alt="HHCJ Logo"
            width={120}
            height={50}
            className="h-[50px] w-auto object-contain"
          />
        </Link>
        <ul className="nav-links hidden md:flex items-center gap-[34px] list-none m-0 p-0">
          <li>
            <a
              href="#mission"
              className="nav-link font-montserrat text-[13px] font-medium tracking-[0.5px] text-white/90 no-underline relative pb-1 transition-colors duration-300 hover:text-white"
            >
              About Us
            </a>
          </li>
          <li>
            <a
              href="#serve"
              className="nav-link font-montserrat text-[13px] font-medium tracking-[0.5px] text-white/90 no-underline relative pb-1 transition-colors duration-300 hover:text-white"
            >
              Where We Serve
            </a>
          </li>
          <li>
            <a
              href="#apostolates"
              className="nav-link font-montserrat text-[13px] font-medium tracking-[0.5px] text-white/90 no-underline relative pb-1 transition-colors duration-300 hover:text-white"
            >
              Apostolates
            </a>
          </li>
          <li>
            <a
              href="#events"
              className="nav-link font-montserrat text-[13px] font-medium tracking-[0.5px] text-white/90 no-underline relative pb-1 transition-colors duration-300 hover:text-white"
            >
              Events
            </a>
          </li>
          <li>
            <a
              href="#news"
              className="nav-link font-montserrat text-[13px] font-medium tracking-[0.5px] text-white/90 no-underline relative pb-1 transition-colors duration-300 hover:text-white"
            >
              News
            </a>
          </li>
          <li>
            <a
              href="#prayer"
              className="nav-link font-montserrat text-[13px] font-medium tracking-[0.5px] text-white/90 no-underline relative pb-1 transition-colors duration-300 hover:text-white"
            >
              Vocations
            </a>
          </li>
        </ul>
        <a
          href="#donate"
          className="btn-sky inline-flex items-center gap-2 py-[15px] px-[34px] rounded-full font-montserrat text-[13px] font-bold tracking-[2px] uppercase no-underline cursor-pointer transition-all duration-300 ez-cubic"
        >
          Donate Now
        </a>
      </div>
    </nav>
  );
}
