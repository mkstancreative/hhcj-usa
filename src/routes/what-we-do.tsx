import { PageMetadata } from '@/components/seo/page-metadata';
import { createFileRoute } from '@tanstack/react-router';
'use client';

import { motion } from 'framer-motion';
import { Container } from '@/components/layout/container';
import { staggerContainer, fadeInUp } from '@/lib/animations';

const programAreas = [
  {
    id: 'arts-culture',
    title: 'Arts & Culture',
    description:
      'The arts are crucial for fostering human connection, inspiring creativity, promoting cultural understanding, and enriching communities.',
    image:
      'https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?q=80&w=2080&auto=format&fit=crop',
    details: [
      'Supporting emerging and established artists',
      'Funding cultural institutions and programs',
      'Promoting diversity and inclusion in the arts',
      'Expanding access to arts education',
    ],
  },
  {
    id: 'education',
    title: 'Education',
    description:
      'Accessible, quality education empowers individuals, strengthens communities, and drives social and economic progress.',
    image:
      'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?q=80&w=2022&auto=format&fit=crop',
    details: [
      'Early childhood education initiatives',
      'STEM and arts integration programs',
      'Teacher professional development',
      'Educational equity and access',
    ],
  },
  {
    id: 'health',
    title: 'Health',
    description:
      'Healthy futures for people and the planet promote sustainability, well-being, and resilience against environmental and health challenges.',
    image:
      'https://images.unsplash.com/photo-1576091160550-2173dba999ef?q=80&w=2070&auto=format&fit=crop',
    details: [
      'Community health and wellness programs',
      'Mental health awareness and support',
      'Environmental health initiatives',
      'Healthcare access and equity',
    ],
  },
  {
    id: 'policy-advocacy',
    title: 'Policy & Advocacy',
    description:
      'Promoting economic fairness and prosperity is crucial for reducing inequality, fostering social stability, and creating opportunities for everyone to thrive.',
    image:
      'https://images.unsplash.com/photo-1529107386315-e1a2ed48a620?q=80&w=2070&auto=format&fit=crop',
    details: [
      'Economic justice and opportunity',
      'Environmental sustainability policies',
      'Social equity and inclusion',
      'Civic engagement and democracy',
    ],
  },
];

/**
 * What We Do page showcasing program areas
 */
function WhatWeDoPage() {
  return (
    <>
      <PageMetadata title="Archived Foundation Page" description="This archived page is not part of the primary HHCJ USA Province search experience." />
      {/* Hero Section */}
      <section className="py-20 bg-secondary/10">
        <Container>
          <div className="max-w-4xl mx-auto text-center">
            <p className="text-sm font-medium text-accent mb-3 tracking-wide uppercase">
              Our Work
            </p>
            <h1 className="font-serif text-5xl md:text-6xl mb-6">What We Do</h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              We focus our efforts on four key program areas where we believe
              strategic investment can create the greatest impact for
              individuals and communities.
            </p>
          </div>
        </Container>
      </section>

      {/* Program Areas */}
      <section className="py-20">
        <Container>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            variants={staggerContainer}
            className="space-y-20"
          >
            {programAreas.map((program, index) => (
              <motion.div
                key={program.id}
                id={program.id}
                variants={fadeInUp}
                className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${
                  index % 2 === 1 ? 'lg:flex-row-reverse' : ''
                }`}
              >
                <div className={index % 2 === 1 ? 'lg:order-2' : ''}>
                  <div className="relative h-96 rounded-3xl overflow-hidden shadow-2xl">
                    <img
                      src={program.image}
                      alt={program.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
                <div className={index % 2 === 1 ? 'lg:order-1' : ''}>
                  <h2 className="font-serif text-4xl mb-4">{program.title}</h2>
                  <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                    {program.description}
                  </p>
                  <ul className="space-y-3">
                    {program.details.map((detail, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <span className="text-accent text-xl">•</span>
                        <span className="text-muted-foreground">{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </Container>
      </section>
    </>
  );
}

export const Route = createFileRoute('/what-we-do')({
  component: WhatWeDoPage,
});
