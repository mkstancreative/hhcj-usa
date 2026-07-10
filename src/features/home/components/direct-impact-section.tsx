'use client';

import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Link } from '@tanstack/react-router';
import { Container } from '@/components/layout/container';
import { fadeInUp } from '@/lib/animations';

/**
 * Direct Impact section highlighting the organization's investment focus
 */
export function DirectImpactSection() {
  return (
    <section className="py-20 bg-card">
      <Container>
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={fadeInUp}
          className="max-w-3xl mx-auto text-center"
        >
          <p className="text-sm font-medium text-accent mb-3 tracking-wide uppercase">
            Direct Impact
          </p>
          <h2 className="font-serif text-4xl md:text-5xl mb-6 text-balance">
            We Invest in Transformative Ideas, Individuals and Organizations
          </h2>
          <p className="text-lg text-muted-foreground mb-8">
            Through strategic partnerships and thoughtful grantmaking, we
            support initiatives that create lasting change in our communities.
          </p>
          <Link to="/grants">
            <Button size="lg" className="rounded-full px-8">
              Explore Grants
            </Button>
          </Link>
        </motion.div>
      </Container>
    </section>
  );
}
