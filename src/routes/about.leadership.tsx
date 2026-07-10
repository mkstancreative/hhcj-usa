import { createFileRoute } from '@tanstack/react-router';
'use client';

import { motion } from 'framer-motion';
import { Container } from '@/components/layout/container';
import { Card } from '@/components/ui/card';
import { staggerContainer, fadeInUp } from '@/lib/animations';

const leadershipTeam = [
  {
    name: 'Sister Patience Asu, HHCJ',
    position: 'Mission Superior',
  },
  {
    name: 'Sister Romana Uzodimma, HHCJ',
    position: 'First Assistant',
  },
  {
    name: 'Sister Chinwendu Nnokwutem, HHCJ',
    position: 'Second Assistant',
  },
  {
    name: 'Sister Catherine Theodore Uboh, HHCJ',
    position: 'Third Assistant',
  },
];

/**
 * Leadership page
 */
function LeadershipPage() {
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
              Our Leadership
            </p>
            <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl mb-6">
              Leadership
            </h1>
          </motion.div>
        </Container>
      </section>

      {/* Main Content */}
      <section className="py-20 bg-background">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
            {/* Leadership List */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={staggerContainer}
              className="space-y-6"
            >
              {leadershipTeam.map((leader, index) => (
                <motion.div key={index} variants={fadeInUp}>
                  <Card className="p-6 hover:shadow-xl transition-shadow duration-300 border-0 bg-secondary/20">
                    <h3 className="font-serif text-2xl mb-2 text-primary">
                      {leader.name}
                    </h3>
                    <p className="text-muted-foreground font-medium">
                      {leader.position}
                    </p>
                  </Card>
                </motion.div>
              ))}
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
                  src="/leadership.jpeg"
                  alt="Leadership"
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

export const Route = createFileRoute('/about/leadership')({
  component: LeadershipPage,
});
