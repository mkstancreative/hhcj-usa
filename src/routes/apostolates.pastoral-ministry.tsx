import { PageMetadata } from '@/components/seo/page-metadata';
import { createFileRoute } from '@tanstack/react-router';
'use client';

import { motion } from 'framer-motion';
import { Container } from '@/components/layout/container';

/**
 * Pastoral Apostolates page
 */
function PastoralApostolatesPage() {
  return (
    <>
      <PageMetadata title="Pastoral Ministry Apostolate" description="Discover how HHCJ serves through pastoral ministry, sacramental life, accompaniment, and parish outreach." />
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
              Pastoral Apostolates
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
                Pastoral Ministry
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                In our pastoral ministry, we follow the gospel mandate to
                &quot;Go teach all the nations &hellip;&quot; proclaiming the
                Kingdom of God in collaboration with all different classes of
                people. Since the young are the foundation on which to build a
                strong local Church, we take pains to organize Catechism classes
                for children and adults so that we can build strong and firm
                moral dynamics to inculcate in them sound religious discipline.
                We engage in Religious Education Programs in schools and
                parishes, organize retreats and workshops, give talks on variety
                of life-giving topics, and engage in full time and part time
                Parish and Prison Ministries.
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
                  src="/20.jpeg"
                  alt="Pastoral Apostolates"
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

export const Route = createFileRoute('/apostolates/pastoral-ministry')({
  component: PastoralApostolatesPage,
});
