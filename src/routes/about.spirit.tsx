import { createFileRoute } from '@tanstack/react-router';
'use client';

import { motion } from 'framer-motion';
import { Container } from '@/components/layout/container';
import { Card } from '@/components/ui/card';
import { staggerContainer, fadeInUp } from '@/lib/animations';

const values = [
  'Simplicity',
  'Commitment',
  'Respect',
  'Justice',
  'Loyalty',
  'Unity',
  'Humility',
  'Generosity',
];

/**
 * Spirit page
 */
function SpiritPage() {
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
              Our Calling
            </p>
            <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl mb-6">
              Spirit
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
                Our Spirit
              </h2>
              <div className="space-y-4 text-lg text-muted-foreground leading-relaxed mb-8">
                <p>
                  The model and patronage of our Religious consecration is the
                  Blessed Virgin Mary who first declared "I am the Handmaid of
                  the Lord, be it done unto me according to your word" (Luke
                  1:38).
                </p>
                <p>
                  In her, we find the model of deep faith, humility, zeal,
                  absolute trust in Divine Providence and a delicate attentive
                  service to others. From her we draw the spirit of the
                  Congregation which is that of "all-embracing charity",
                  manifesting itself in our motto of "Love and Service."
                </p>
              </div>

              <div className="p-6 bg-primary/5 rounded-2xl border-l-4 border-primary">
                <p className="text-xl font-serif text-foreground italic">
                  "Love and Service"
                </p>
                <p className="text-sm text-muted-foreground mt-2">Our Motto</p>
              </div>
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
                  src="/virgin.jpeg"
                  alt="Spirit"
                  className="w-full h-auto object-cover object-top"
                  style={{ height: "600px" }}
                />
              </div>
            </motion.div>
          </div>
        </Container>
      </section>

      {/* Our Values */}
      <section className="py-20 bg-muted">
        <Container>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="font-serif text-3xl md:text-4xl mb-4">Our Values</h2>
            <p className="text-lg text-muted-foreground">
              All abound in love and service
            </p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto"
          >
            {values.map((value, index) => (
              <motion.div key={index} variants={fadeInUp}>
                <Card className="p-6 text-center hover:shadow-xl transition-shadow duration-300 border-0 bg-background">
                  <p className="font-medium text-lg">{value}</p>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </Container>
      </section>

      {/* Our Vision */}
      <section className="py-20 bg-background">
        <Container size="narrow">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h2 className="font-serif text-3xl md:text-4xl mb-6">Our Vision</h2>
            <p className="text-2xl md:text-3xl font-serif text-primary leading-relaxed">
              Transformation of our Communities and the World in Christ
            </p>
          </motion.div>
        </Container>
      </section>
    </>
  );
}

export const Route = createFileRoute('/about/spirit')({
  component: SpiritPage,
});
