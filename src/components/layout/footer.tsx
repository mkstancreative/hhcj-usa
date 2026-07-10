'use client';

import { Link } from '@tanstack/react-router';
import { Container } from './container';
import { Input } from '@/components/ui/input';
import { MapPin, Phone, Mail, ArrowRight, Heart } from 'lucide-react';
import { motion } from 'framer-motion';
import { fadeInUp, staggerContainer } from '@/lib/animations';

const quickLinks = [
  { label: 'About Us', href: '/about' },
  { label: 'Our Mission', href: '/about/mission' },
  { label: 'History', href: '/about/history' },
  { label: 'News', href: '/news' },
  { label: 'Events', href: '/events' },
  { label: 'Contact', href: '/contact' },
];

const ministryLinks = [
  { label: 'Request Prayer', href: '/request-prayer' },
  { label: 'Donate', href: '/donate' },
  { label: 'Apostolates', href: '/apostolates' },
  { label: 'Vocations', href: '/vocations' },
  { label: 'Photo Gallery', href: '/photo-gallery' },
  { label: 'Where We Serve', href: '/where-we-serve' },
];

/**
 * Footer — full-bleed #2424AE navy.
 * Final colour moment: White → Blue → Dark → White → Navy.
 */
export function Footer() {
  return (
    <footer className="relative overflow-hidden section-navy">
      {/* Subtle top blue accent separator */}
      <div
        className="absolute top-0 left-0 right-0 h-1"
        style={{
          background: 'linear-gradient(90deg, #2572de, #ffffff40, #2572de)',
        }}
      />

      {/* Texture */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.05]"
        style={{
          backgroundImage: 'radial-gradient(circle, #fff 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }}
      />

      {/* Glow blobs */}
      <div
        className="absolute -top-32 -right-32 w-[500px] h-[500px] rounded-full pointer-events-none"
        style={{
          background:
            'radial-gradient(circle, rgba(37,114,222,0.35) 0%, transparent 70%)',
          filter: 'blur(80px)',
        }}
      />
      <div
        className="absolute -bottom-32 -left-32 w-[400px] h-[400px] rounded-full pointer-events-none"
        style={{
          background:
            'radial-gradient(circle, rgba(255,255,255,0.06) 0%, transparent 70%)',
          filter: 'blur(80px)',
        }}
      />

      <Container className="relative z-10 pt-20 pb-10">
        {/* Newsletter strip */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          variants={fadeInUp}
          className="glass-white rounded-[2rem] p-10 md:p-14 mb-20"
        >
          <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
            <div className="max-w-xl text-center lg:text-left">
              <h3 className="text-3xl md:text-4xl font-extrabold text-white mb-4 tracking-tight leading-tight">
                Stay Connected to Our Mission
              </h3>
              <p className="text-white/65 text-lg leading-relaxed">
                Subscribe for updates on our work, inspiring stories, and ways
                to make a difference.
              </p>
            </div>

            <form
              className="flex w-full max-w-md gap-3 p-1.5 rounded-full bg-white/10 border border-white/20"
              onSubmit={(e) => e.preventDefault()}
            >
              <Input
                type="email"
                placeholder="Enter your email..."
                className="flex-1 border-0 focus-visible:ring-0 bg-transparent text-white placeholder:text-white/40 text-sm px-5"
                required
              />
              <button
                type="submit"
                className="px-6 py-2.5 rounded-full text-sm font-semibold text-[#2424ae] bg-white btn-glow btn-shimmer shrink-0"
              >
                Subscribe
              </button>
            </form>
          </div>
        </motion.div>

        {/* Main grid */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-40px' }}
          variants={staggerContainer}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16"
        >
          {/* Brand */}
          <motion.div variants={fadeInUp}>
            <p className="text-2xl font-extrabold text-white mb-4 tracking-tight">
              HHCJ
            </p>
            <p className="text-white/50 text-sm leading-relaxed mb-6">
              Handmaids of the Holy Child Jesus — transforming lives through
              faith, service, and compassion.
            </p>
            <div className="space-y-3">
              {[
                { icon: MapPin, text: 'USA Province' },
                { icon: Phone, text: '+1 (555) 000-0000' },
                { icon: Mail, text: 'info@hhcjusa.org' },
              ].map(({ icon: Icon, text }) => (
                <div key={text} className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0 bg-white/10">
                    <Icon className="w-4 h-4 text-white/70" />
                  </div>
                  <span className="text-white/50 text-sm">{text}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Quick links */}
          <motion.div variants={fadeInUp}>
            <h4 className="text-xs font-bold tracking-[0.2em] uppercase text-white/40 mb-6">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    className="group flex items-center gap-2 text-sm text-white/55 hover:text-white transition-colors duration-200"
                  >
                    <ArrowRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all duration-200" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Ministry */}
          <motion.div variants={fadeInUp}>
            <h4 className="text-xs font-bold tracking-[0.2em] uppercase text-white/40 mb-6">
              Ministry
            </h4>
            <ul className="space-y-3">
              {ministryLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    className="group flex items-center gap-2 text-sm text-white/55 hover:text-white transition-colors duration-200"
                  >
                    <ArrowRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all duration-200" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Donate CTA */}
          <motion.div variants={fadeInUp}>
            <h4 className="text-xs font-bold tracking-[0.2em] uppercase text-white/40 mb-6">
              Support
            </h4>
            <div className="glass-white rounded-2xl p-6 mb-6">
              <div className="text-3xl font-extrabold text-white mb-1">
                Every
              </div>
              <div className="text-3xl font-extrabold text-[#93c5fd] mb-3">
                Gift Matters
              </div>
              <p className="text-white/50 text-sm leading-relaxed">
                Your donation transforms lives and spreads the Gospel mission
                worldwide.
              </p>
            </div>
            <Link
              to="/donate"
              className="flex items-center justify-center gap-2 w-full py-4 rounded-xl font-semibold text-sm text-[#2424ae] bg-white btn-glow btn-shimmer shadow-md"
            >
              <Heart className="w-4 h-4" />
              Donate Now
            </Link>
          </motion.div>
        </motion.div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-white/30 text-sm">
            © {new Date().getFullYear()} HHCJ USA Province. All rights reserved.
          </p>
          <p className="text-white/30 text-sm flex items-center gap-1.5">
            Made with <Heart className="w-3.5 h-3.5 text-[#93c5fd]" /> for the
            mission
          </p>
        </div>
      </Container>
    </footer>
  );
}
