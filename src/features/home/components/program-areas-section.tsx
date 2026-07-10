'use client';

import { motion } from 'framer-motion';
import { Container } from '@/components/layout/container';
import { staggerContainer, tiltCard } from '@/lib/animations';
import { Link } from '@tanstack/react-router';

const programAreas = [
  {
    title: 'Arts & Culture',
    description:
      'The arts are crucial for fostering human connection, inspiring creativity, promoting cultural understanding, and enriching communities.',
    image:
      'https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?q=80&w=2080&auto=format&fit=crop',
    rotation: -3,
    href: '/what-we-do#arts-culture',
  },
  {
    title: 'Education',
    description:
      'Accessible, quality education empowers individuals, strengthens communities, and drives social and economic progress.',
    image:
      'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?q=80&w=2022&auto=format&fit=crop',
    rotation: 2,
    href: '/what-we-do#education',
  },
  {
    title: 'Health',
    description:
      'Healthy futures for people and the planet promote sustainability, well-being, and resilience against environmental and health challenges.',
    image:
      'https://images.unsplash.com/photo-1576091160550-2173dba999ef?q=80&w=2070&auto=format&fit=crop',
    rotation: -2,
    href: '/what-we-do#health',
  },
  {
    title: 'Policy & Advocacy',
    description:
      'Promoting economic fairness and prosperity is crucial for reducing inequality, fostering social stability, and creating opportunities for everyone to thrive.',
    image:
      'https://images.unsplash.com/photo-1529107386315-e1a2ed48a620?q=80&w=2070&auto=format&fit=crop',
    rotation: 3,
    href: '/what-we-do#policy-advocacy',
  },
];

/**
 * Program Areas section with tilted collage-style cards
 */
export function ProgramAreasSection() {
  return (
    <section className="py-20 bg-background">
      <Container size="wide">
        <div className="text-center mb-16">
          <p className="text-sm font-medium text-accent mb-3 tracking-wide uppercase">
            Our Focus
          </p>
          <h2 className="font-serif text-5xl md:text-6xl lg:text-7xl mb-4">
            Program Areas
          </h2>
        </div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={staggerContainer}
          className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16"
        >
          {programAreas.map((area, index) => (
            <Link key={index} to={area.href}>
              <motion.div
                variants={tiltCard}
                whileHover={{ scale: 1.02, rotateZ: 0 }}
                transition={{ duration: 0.3 }}
                className="group cursor-pointer"
                style={{ transformOrigin: 'center' }}
              >
                <div
                  className="relative overflow-hidden rounded-3xl shadow-2xl h-[400px]"
                  style={{ transform: `rotate(${area.rotation}deg)` }}
                >
                  {/* Image */}
                  <div className="absolute inset-0">
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent z-10" />
                    <img
                      src={area.image}
                      alt={area.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                  </div>

                  {/* Content */}
                  <div className="absolute inset-0 z-20 p-8 flex flex-col justify-end">
                    <h3 className="font-serif text-3xl md:text-4xl text-white mb-3">
                      {area.title}
                    </h3>
                    <p className="text-white/90 text-sm md:text-base leading-relaxed">
                      {area.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            </Link>
          ))}
        </motion.div>
      </Container>
    </section>
  );
}
