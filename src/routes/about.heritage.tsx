import { createFileRoute } from '@tanstack/react-router';
'use client';

import { motion } from 'framer-motion';
import { Container } from '@/components/layout/container';

/**
 * Heritage page
 */
function HeritagePage() {
  return (
    <>
      {/* Hero Section */}
      <section className="py-20 bg-linear-to-br from-primary/10 via-secondary/20 to-background">
        <Container>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto text-center"
          >
            <p className="text-sm font-medium text-accent mb-3 tracking-wide uppercase">
              Our Foundation
            </p>
            <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl mb-6">
              Heritage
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
                  src="/mother.jpeg"
                  alt="Heritage"
                  className="w-full h-auto object-cover object-top"
                  style={{ height: "600px" }}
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
                Our Heritage
              </h2>
              <div className="space-y-4 text-lg text-muted-foreground leading-relaxed">
                <p>
                  We hold very dear our charism and spirit which is embodied in
                  the life of our Foundress, Mother Mary Charles Magdalen
                  Walker. She imparted to us through the Four Foundation members
                  her strong deep faith, apostolic zeal and holy life in
                  imitation of the abandonment to God's will, as a spirituality
                  of deep trust in Divine Providence.
                </p>
                <p>
                  From her we inherit an apostolic spirituality which is
                  embedded in all-embracing charity as we strive to respond to
                  the needs of a growing missionary Church.
                </p>
                <p>
                  From the original inspiration to the present, the spirit of
                  the Congregation has been a steady imitation of Mary, the
                  first Handmaid, striving to acquire her humility, simplicity,
                  obedience and charity. In essence of our continuous fidelity
                  to Christ, the Church and our charism, we dedicate ourselves
                  to continue the mission of Christ for which we have been
                  called and consecrated.
                </p>
              </div>
            </motion.div>
          </div>
        </Container>
      </section>
    </>
  );
}

export const Route = createFileRoute('/about/heritage')({
  component: HeritagePage,
});
