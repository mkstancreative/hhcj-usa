'use client';

import { Link } from '@tanstack/react-router';
import { useLocation } from '@tanstack/react-router';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

import { Menu, X, ChevronDown } from 'lucide-react';
import { navigationLinks } from '@/lib/navigation';
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from '@/components/ui/navigation-menu';
import { cn } from '@/lib/utils';

/**
 * Header — Bold, futuristic, always-present dark nav.
 *
 * Design principles:
 * - Always dark (#1E1E1E → black gradient) — maximum contrast against any page bg
 * - Blue (#2572DE) glow hover on all nav items — electric feel
 * - Active link: blue underline bar + glow
 * - CTA: electric blue pill with pulse ring animation
 * - Compact on scroll with a translucent blur effect
 */
export function Header() {
  const { pathname } = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 30);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="fixed top-0 left-0 right-0 z-50"
    >
      {/* ── Main bar ── */}
      <div
        className={`transition-all duration-500 ${
          isScrolled ? 'py-0 shadow-[0_8px_32px_rgba(0,0,0,0.35)]' : 'py-0'
        }`}
        style={{
          background: isScrolled
            ? 'rgba(10,34,85,0.92)'
            : 'linear-gradient(180deg, #0a2255 0%, #061638 100%)',
          backdropFilter: isScrolled ? 'blur(20px)' : 'none',
          borderBottom: '1px solid rgba(91,184,232,0.20)',
        }}
      >
        <div className="container mx-auto px-4">
          <nav className="flex items-center justify-between h-[68px] gap-4">
            {/* ── Logo ── */}
            <Link to="/" className="flex items-center gap-2 shrink-0 group">
              <img
                src="/hhcj.png"
                alt="HHCJ Logo"
                width={280}
                height={120}
                className="w-[200px] xl:w-[270px] h-auto object-contain"
              />
            </Link>

            {/* ── Desktop Nav ── */}
            <div className="hidden xl:flex items-center gap-1">
              <NavigationMenu viewport={false}>
                <NavigationMenuList className="gap-0.5">
                  {navigationLinks.map((link) => {
                    const isActive = link.subLinks
                      ? link.subLinks.some(
                          (sub) => sub.href && pathname.startsWith(sub.href),
                        )
                      : pathname === link.href;

                    return (
                      <NavigationMenuItem key={link.label}>
                        {link.subLinks ? (
                          <>
                            <NavigationMenuTrigger
                              className={cn(
                                'relative h-10 px-4 text-sm font-medium rounded-lg transition-all duration-200',
                                'bg-transparent text-white/80 hover:text-black hover:bg-white/8',
                                'data-[state=open]:bg-white/8 data-[state=open]:text-white',
                                isActive && 'text-white',
                              )}
                            >
                              {link.label}
                              {isActive && (
                                <motion.span
                                  layoutId="nav-underline"
                                  className="absolute bottom-0 left-3 right-3 h-[2px] rounded-full"
                                  style={{
                                    background:
                                      'linear-gradient(90deg, #2572de, #2424ae)',
                                    boxShadow: '0 0 8px rgba(37,114,222,0.7)',
                                  }}
                                />
                              )}
                            </NavigationMenuTrigger>

                            <NavigationMenuContent>
                              <ul
                                className="grid w-[200px] gap-1 p-2 rounded-xl border shadow-[0_20px_60px_rgba(0,0,0,0.5)]"
                                style={{
                                  background: 'rgba(10,34,85,0.97)',
                                  backdropFilter: 'blur(20px)',
                                  borderColor: 'rgba(91,184,232,0.20)',
                                }}
                              >
                                {link.subLinks.map((sub) => (
                                  <li key={sub.label}>
                                    <NavigationMenuLink asChild>
                                      <Link
                                        to={sub.href || '#'}
                                        className={cn(
                                          'group flex items-center gap-2.5 select-none rounded-lg px-4 py-2.5 text-sm font-medium outline-none transition-all duration-200',
                                          'text-white/75 hover:text-black hover:bg-[#2572de]/20',
                                          pathname === sub.href &&
                                            'text-[#2572de] bg-[#2572de]/15 font-semibold',
                                        )}
                                      >
                                        {/* Blue dot accent */}
                                        <span
                                          className={cn(
                                            'w-1.5 h-1.5 rounded-full shrink-0 transition-colors',
                                            pathname === sub.href
                                              ? 'bg-[#2572de]'
                                              : 'bg-white/15 group-hover:bg-[#2572de]/60',
                                          )}
                                        />
                                        {sub.label}
                                      </Link>
                                    </NavigationMenuLink>
                                  </li>
                                ))}
                              </ul>
                            </NavigationMenuContent>
                          </>
                        ) : (
                          <Link to={link.href || '#'}>
                            <div
                              className={cn(
                                'relative h-10 px-4 text-sm font-medium rounded-lg transition-all duration-200 flex items-center',
                                'text-white/55 hover:text-white hover:bg-white/5 cursor-pointer',
                                isActive && 'text-white',
                              )}
                            >
                              {link.label}
                              {isActive && (
                                <motion.span
                                  layoutId="nav-underline"
                                  className="absolute bottom-0 left-3 right-3 h-[2px] rounded-full"
                                  style={{
                                    background:
                                      'linear-gradient(90deg, #2572de, #2424ae)',
                                    boxShadow: '0 0 8px rgba(37,114,222,0.7)',
                                  }}
                                />
                              )}
                            </div>
                          </Link>
                        )}
                      </NavigationMenuItem>
                    );
                  })}
                </NavigationMenuList>
              </NavigationMenu>
            </div>

            {/* ── CTA + Hamburger ── */}
            <div className="flex items-center gap-3">
              {/* Donate Now — pulsing ring button */}
              <div className="hidden xl:block relative">
                {/* Pulse ring */}
                <span
                  className="absolute inset-0 rounded-full animate-ping opacity-20"
                  style={{ background: '#2572de', animationDuration: '2.5s' }}
                />
                <Link
                  to="/donate"
                  className="relative inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-sm font-bold text-white tracking-wide btn-shimmer"
                  style={{
                    background:
                      'linear-gradient(135deg, #2572de 0%, #2424ae 100%)',
                    boxShadow:
                      '0 0 20px rgba(37,114,222,0.45), inset 0 1px 0 rgba(255,255,255,0.15)',
                    transition: 'box-shadow 0.25s, transform 0.2s',
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.boxShadow =
                      '0 0 32px rgba(37,114,222,0.7), 0 0 8px rgba(37,114,222,0.5), inset 0 1px 0 rgba(255,255,255,0.2)';
                    (e.currentTarget as HTMLElement).style.transform =
                      'translateY(-1px)';
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.boxShadow =
                      '0 0 20px rgba(37,114,222,0.45), inset 0 1px 0 rgba(255,255,255,0.15)';
                    (e.currentTarget as HTMLElement).style.transform = '';
                  }}
                >
                  Donate Now
                </Link>
              </div>

              {/* Mobile hamburger */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="xl:hidden w-10 h-10 rounded-lg flex items-center justify-center text-white/60 hover:text-white hover:bg-white/8 transition-all focus:outline-none"
                aria-label="Toggle menu"
              >
                <AnimatePresence mode="wait" initial={false}>
                  {mobileMenuOpen ? (
                    <motion.div
                      key="x"
                      initial={{ rotate: -90, opacity: 0 }}
                      animate={{ rotate: 0, opacity: 1 }}
                      exit={{ rotate: 90, opacity: 0 }}
                      transition={{ duration: 0.15 }}
                    >
                      <X className="w-5 h-5" />
                    </motion.div>
                  ) : (
                    <motion.div
                      key="menu"
                      initial={{ rotate: 90, opacity: 0 }}
                      animate={{ rotate: 0, opacity: 1 }}
                      exit={{ rotate: -90, opacity: 0 }}
                      transition={{ duration: 0.15 }}
                    >
                      <Menu className="w-5 h-5" />
                    </motion.div>
                  )}
                </AnimatePresence>
              </button>
            </div>
          </nav>
        </div>

        {/* ── Bottom glow line ── */}
        <div
          className="h-px w-full"
          style={{
            background:
              'linear-gradient(90deg, transparent 0%, rgba(37,114,222,0.5) 30%, rgba(36,36,174,0.5) 70%, transparent 100%)',
          }}
        />
      </div>

      {/* ── Mobile menu ── */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="xl:hidden overflow-hidden"
            style={{
              background: 'rgba(10,34,85,0.98)',
              backdropFilter: 'blur(20px)',
              borderBottom: '1px solid rgba(91,184,232,0.20)',
              boxShadow: '0 20px 40px rgba(0,0,0,0.5)',
            }}
          >
            <div className="container mx-auto px-4 py-4 space-y-1 max-h-[calc(100vh-70px)] overflow-y-auto">
              {navigationLinks.map((link) => {
                const isActive = link.subLinks
                  ? link.subLinks.some(
                      (sub) => sub.href && pathname.startsWith(sub.href),
                    )
                  : pathname === link.href;
                return (
                  <div key={link.label}>
                    <div className="flex items-center justify-between">
                      <Link
                        to={link.href || '#'}
                        onClick={(e) => {
                          if (!link.href) e.preventDefault();
                          if (!link.subLinks) setMobileMenuOpen(false);
                        }}
                        className={cn(
                          'flex-1 flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-xl transition-all',
                          isActive
                            ? 'text-[#2572de] bg-[#2572de]/10'
                            : 'text-white/55 hover:text-white hover:bg-white/5',
                        )}
                      >
                        {isActive && (
                          <span className="w-1.5 h-1.5 rounded-full bg-[#2572de] shrink-0" />
                        )}
                        {link.label}
                      </Link>

                      {link.subLinks && (
                        <button
                          onClick={() =>
                            setOpenDropdown(
                              openDropdown === link.label ? null : link.label,
                            )
                          }
                          className={cn(
                            'p-3 rounded-xl transition-all',
                            openDropdown === link.label
                              ? 'text-[#2572de] bg-[#2572de]/10'
                              : 'text-white/30 hover:text-white hover:bg-white/5',
                          )}
                        >
                          <ChevronDown
                            className={cn(
                              'w-4 h-4 transition-transform duration-300',
                              openDropdown === link.label && 'rotate-180',
                            )}
                          />
                        </button>
                      )}
                    </div>

                    <AnimatePresence>
                      {link.subLinks && openDropdown === link.label && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          className="ml-6 mt-1 space-y-1 overflow-hidden"
                        >
                          {link.subLinks.map((sub) => (
                            <Link
                              key={sub.label}
                              to={sub.href || '#'}
                              onClick={() => setMobileMenuOpen(false)}
                              className={cn(
                                'flex items-center gap-2.5 px-4 py-2.5 text-sm rounded-lg border-l-2 transition-all',
                                pathname === sub.href
                                  ? 'text-[#2572de] border-[#2572de] bg-[#2572de]/8'
                                  : 'text-white/40 border-white/8 hover:text-white hover:border-[#2572de]/40',
                              )}
                            >
                              <span
                                className={cn(
                                  'w-1 h-1 rounded-full shrink-0',
                                  pathname === sub.href
                                    ? 'bg-[#2572de]'
                                    : 'bg-white/25',
                                )}
                              />
                              {sub.label}
                            </Link>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}

              <div className="pt-3 pb-2 px-2">
                <Link
                  to="/donate"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block w-full text-center py-3.5 rounded-xl text-sm font-bold text-white btn-shimmer"
                  style={{
                    background: 'linear-gradient(135deg, #2572de, #2424ae)',
                    boxShadow: '0 0 20px rgba(37,114,222,0.35)',
                  }}
                >
                  Donate Now
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
