import { PageMetadata } from '@/components/seo/page-metadata';
import { createFileRoute } from '@tanstack/react-router';
'use client';

import { motion } from 'framer-motion';
import { Container } from '@/components/layout/container';
import { fadeInUp } from '@/lib/animations';

/**
 * Novices page
 */
function NovicesPage() {
  return (
    <>
      <PageMetadata title="Novices" description="Discover novitiate formation with the Handmaids of the Holy Child Jesus and learn about the path toward religious profession." />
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
              Novices
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Beginning life and training in the Congregation
            </p>
          </motion.div>
        </Container>
      </section>

      {/* Main Content */}
      <section className="py-20 bg-background">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Image */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative order-2 lg:order-1"
            >
              <div className="relative rounded-3xl overflow-hidden shadow-2xl h-[400px]">
                <div className="absolute inset-0 bg-linear-to-t from-black/30 to-transparent z-10" />
                <img
                  src="/21.jpeg"
                  alt="Novice formation"
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </motion.div>

            {/* Text Content */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="order-1 lg:order-2"
            >
              <h2 className="font-serif text-3xl md:text-4xl mb-6">
                Novitiate Formation
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed mb-4">
                Their life and training in the Congregation of Handmaids of the
                Holy Child Jesus begins. The Novices recognize their divine
                vocation as proper to the Handmaids of the Holy Child Jesus.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Upon completion of her Noviceship requests in writing to make
                profession is admitted to religious profession by the Superior
                General with the deliberative vote of her Council, if judged
                suitable. The Superior General with consent of her Council,
                admits Novices to first profession of Vows after consultation
                with the directress of Novices.
              </p>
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
                  src="/22.jpeg"
                  alt="Religious life"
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
                  src="/23.jpeg"
                  alt="Community worship"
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

export const Route = createFileRoute('/vocations/novices')({
  component: NovicesPage,
});
