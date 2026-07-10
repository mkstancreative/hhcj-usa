import { PageMetadata } from '@/components/seo/page-metadata';
import { createFileRoute } from '@tanstack/react-router';
'use client';

import { motion } from 'framer-motion';
import { Container } from '@/components/layout/container';

/**
 * Mission page
 */
function MissionPage() {
  return (
    <>
      <PageMetadata title="Mission" description="Read the mission of HHCJ USA Province and how the congregation serves through Gospel witness, community life, and apostolic ministry." />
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
              Our Purpose
            </p>
            <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl mb-6">
              Mission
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
                Our Mission
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Faithful to Gospel values, the charism of our Foundress and
                attentive to the signs of the times, we, the Handmaids of the
                Holy Child Jesus, commit ourselves to the transformation of
                lives through our prophetic witness of vowed life, community
                living, participatory leadership and apostolic ministry with a
                special option for the poor, women and children.
              </p>
            </motion.div>

            {/* Image */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="relative rounded-3xl overflow-hidden shadow-2xl p-10" 
              >
                <img
                  src="/logo.png"
                  alt="Mission"
                  className="w-full h-auto object-cover"
                  width={200}
                  height={200}
                />
              </div>
            </motion.div>
          </div>
        </Container>
      </section>
    </>
  );
}

export const Route = createFileRoute('/about/mission')({
  component: MissionPage,
});
