import { PageMetadata } from '@/components/seo/page-metadata';
import { createFileRoute } from '@tanstack/react-router';
'use client';

import { motion } from 'framer-motion';
import { Container } from '@/components/layout/container';

/**
 * Education apostolate page
 */
function EducationPage() {
  return (
    <>
      <PageMetadata title="Education Apostolate" description="See how HHCJ serves through education ministry, faith formation, and lifelong learning across schools and communities." />
      {/* Hero Section */}
      <section className="py-20 bg-linear-to-br from-primary/10 via-secondary/20 to-background">
        <Container>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto text-center"
          >
            <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl mb-6">
              Education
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
                Education Ministry
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Through Education at all levels, ranging from Nursery through to
                Universities, we share in the teaching ministry of Christ, train
                and prepare our students to meet the challenges of life,
                fostering truth and love, helping them to become self-reliant.
                Our education ministry extends to students with special needs
                for physically challenged children and adults. Selfless love,
                commitment, dedication, discipline, hard work, sacrifice, and
                justice are major outstanding characteristics of our Schools.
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
                  src="/children.png"
                  alt="Education"
                  className="w-full h-auto object-cover"
                />
              </div>
            </motion.div>
          </div>
        </Container>
      </section>
    </>
  );
}

export const Route = createFileRoute('/apostolates/education')({
  component: EducationPage,
});
