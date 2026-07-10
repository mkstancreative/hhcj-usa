import { PageMetadata } from '@/components/seo/page-metadata';
import { createFileRoute } from '@tanstack/react-router';
'use client';

import { motion } from 'framer-motion';
import { Container } from '@/components/layout/container';
import { fadeInUp } from '@/lib/animations';

/**
 * Pre-novices page
 */
function PreNovicesPage() {
  return (
    <>
      <PageMetadata title="Pre-Novices" description="Learn about pre-novitiate formation with the Handmaids of the Holy Child Jesus and discern a Catholic vocation in community." />
      {/* Hero Section */}
      <section className="py-20 bg-linear-to-br from-primary/10 via-secondary/20 to-background">
        <Container>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto text-center"
          >
            <p className="text-sm font-medium text-black mb-3 tracking-wide uppercase">
              Vocations
            </p>
            <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl mb-6">
              Pre-Novices
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Understanding the fundamental principles and discerning your
              vocation
            </p>
          </motion.div>
        </Container>
      </section>

      {/* Main Content */}
      <section className="py-20 bg-background">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Text Content */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="font-serif text-3xl md:text-4xl mb-6">
                Pre-Novitiate Formation
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Pre-novitiate formation leads the candidates to understand the
                fundamental principles of the catholic faith, deeper
                self-knowledge and discern their vocation to the Congregation of
                Handmaids of the Holy Child Jesus.
              </p>
            </motion.div>

            {/* Image */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <div className="relative rounded-3xl overflow-hidden shadow-2xl h-[400px]">
                <div className="absolute inset-0 bg-linear-to-t from-black/30 to-transparent z-10" />
                <img
                  src="/24.jpeg"
                  alt="Pre-novice formation"
                  className="w-full h-full object-cover"
                />
              </div>
            </motion.div>
          </div>
        </Container>
      </section>

      {/* Additional Image Section */}
      <section className="py-20 bg-muted">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              variants={fadeInUp}
            >
              <div className="relative rounded-3xl overflow-hidden shadow-xl h-[300px]">
                <img
                  src="/25.jpeg"
                  alt="Prayer and reflection"
                  className="w-full h-full object-cover"
                />
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              variants={fadeInUp}
            >
              <div className="relative rounded-3xl overflow-hidden shadow-xl h-[300px]">
                <img
                  src="/26.jpeg"
                  alt="Community life"
                  className="w-full h-full object-cover"
                />
              </div>
            </motion.div>
          </div>
        </Container>
      </section>
    </>
  );
}

export const Route = createFileRoute('/vocations/pre-novices')({
  component: PreNovicesPage,
});
