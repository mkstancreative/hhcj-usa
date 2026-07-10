import { PageMetadata } from '@/components/seo/page-metadata';
import { createFileRoute } from '@tanstack/react-router';
'use client';

import { motion } from 'framer-motion';
import { Container } from '@/components/layout/container';

/**
 * Social Services apostolate page
 */
function SocialServicesPage() {
  return (
    <>
      <PageMetadata title="Social Services Apostolate" description="Explore the HHCJ social services apostolate and how the sisters support communities through outreach, compassion, and advocacy." />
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
              Apostolates
            </p>
            <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl mb-6">
              Social Services
            </h1>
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
                Social Services Ministry
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                In our Social Ministry we attempt to imitate the unconditional
                love of Christ, His care and concern for other as we serve the
                under-privileged in our society. This ministry covers the
                orphans, single parents, unwanted babies, prisoners, and
                marginalized persons. Feeding of the mentally-ill in the streets
                is one singled ministry that touches the heart of many neighbors
                as we follow the Gospel of Christ. We also engage in economic
                empowerment of women at all levels and classes, and encourage
                personal and community efforts for self-help. Engaging in
                agricultural and fishery programs, small-scale industries for
                self-reliance and creation of job opportunities for the
                unemployed is a favorite ministry in our communities.
              </p>
            </motion.div>

            {/* Image */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                <img
                  src="/18.png"
                  alt="Social Services"
                  className="w-full h-auto object-cover object-top"
                  style={{ height: "400px" }}
                />
              </div>
            </motion.div>
          </div>
        </Container>
      </section>
    </>
  );
}

export const Route = createFileRoute('/apostolates/social-services')({
  component: SocialServicesPage,
});
