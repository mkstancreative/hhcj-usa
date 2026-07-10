import { PageMetadata } from '@/components/seo/page-metadata';
import { createFileRoute } from '@tanstack/react-router';
'use client';

import { motion } from 'framer-motion';
import { Container } from '@/components/layout/container';

/**
 * Medical apostolate page
 */
function MedicalPage() {
  return (
    <>
      <PageMetadata title="Medical Apostolate" description="Learn about the HHCJ medical apostolate and the congregation’s healing ministry through healthcare service and compassion." />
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
              Medical
            </h1>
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
              className="order-2 lg:order-1"
            >
              <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                <img
                  src="/17.png"
                  alt="Medical"
                  className="w-full h-auto object-cover"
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
                Medical Ministry
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                In our apostolate of Medical services, we participate in the
                healing ministry of Christ and serve the sick and the suffering
                with love, patience, tenderness, and sympathy through improved
                health-care services in Hospitals, Clinics and Mobile Clinics,
                Dispensaries, run Primary Health Care Programs, Maternity Homes,
                Homes for the Aged and the weak, as well as Hospice facilities.
                Home-based nursing is also within our ministry, as we work for
                the spiritual and material well-being of all without
                discrimination.
              </p>
            </motion.div>
          </div>
        </Container>
      </section>
    </>
  );
}

export const Route = createFileRoute('/apostolates/medical')({
  component: MedicalPage,
});
