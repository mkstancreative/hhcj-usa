'use client';

import { motion } from 'framer-motion';
import { Container } from '@/components/layout/container';
import { Card } from '@/components/ui/card';
import { staggerContainer, fadeInUp } from '@/lib/animations';
import { values } from '../data/team';

/**
 * Values section with collage-style icons
 */
export function ValuesSection() {
  return (
    <section className="py-20 bg-background">
      <Container>
        <div className="text-center mb-12">
          <p className="text-sm font-medium text-accent mb-3 tracking-wide uppercase">
            Our Culture and Values
          </p>
          <h2 className="font-serif text-4xl md:text-5xl mb-6">
            Excellence and Integrity
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Respect, constructive dialogue, and innovative leadership are
            fundamental to our culture. We strive to model openness and
            transparency and uphold accountability within the foundation—to our
            charter, the sector, supported organizations, broader society, and
            the laws governing our foundation status.
          </p>
        </div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={staggerContainer}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {values.map((value, index) => (
            <motion.div key={index} variants={fadeInUp}>
              <Card className="p-6 h-full border-0 shadow-lg hover:shadow-xl transition-shadow">
                <div className="w-16 h-16 rounded-full bg-accent/20 flex items-center justify-center text-3xl mb-4">
                  {value.icon}
                </div>
                <h3 className="font-serif text-2xl mb-3">{value.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {value.description}
                </p>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </Container>
    </section>
  );
}
