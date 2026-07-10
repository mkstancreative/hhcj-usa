import { PageMetadata } from '@/components/seo/page-metadata';
import { createFileRoute } from '@tanstack/react-router';
'use client';

import { motion } from 'framer-motion';
import { Container } from '@/components/layout/container';
import { Card } from '@/components/ui/card';
import { staggerContainer, fadeInUp } from '@/lib/animations';

const processSteps = [
  {
    number: '01',
    title: 'Identify',
    description:
      'We proactively research and identify organizations and initiatives aligned with our mission and values. We also welcome inquiries from organizations doing transformative work.',
  },
  {
    number: '02',
    title: 'Review',
    description:
      'Our team conducts thorough due diligence, reviewing proposals, financials, and organizational capacity. We assess potential impact and alignment with our strategic priorities.',
  },
  {
    number: '03',
    title: 'Invite',
    description:
      'Promising organizations are invited to submit full applications. We engage in deep conversations to understand their vision, approach, and resource needs.',
  },
  {
    number: '04',
    title: 'Award',
    description:
      'Grants are awarded to selected organizations. We provide multi-year funding when appropriate and offer ongoing support throughout the grant period.',
  },
];

/**
 * How We Work page explaining the grant process
 */
function HowWeWorkPage() {
  return (
    <>
      <PageMetadata title="Archived Foundation Page" description="This archived page is not part of the primary HHCJ USA Province search experience." />
      {/* Hero Section */}
      <section className="py-20 bg-secondary/10">
        <Container>
          <div className="max-w-4xl mx-auto text-center">
            <p className="text-sm font-medium text-black mb-3 tracking-wide uppercase">
              Our Approach
            </p>
            <h1 className="font-serif text-5xl md:text-6xl mb-6">
              How We Work
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Our grantmaking process is designed to identify and support the
              most promising initiatives and organizations working toward
              transformative change.
            </p>
          </div>
        </Container>
      </section>

      {/* Grant Process */}
      <section className="py-20">
        <Container>
          <div className="mb-12">
            <h2 className="font-serif text-4xl mb-4 text-center">
              Our Grantmaking Process
            </h2>
            <p className="text-lg text-muted-foreground text-center max-w-2xl mx-auto">
              We take a collaborative, relationship-based approach to
              philanthropy, working closely with our grantees from initial
              contact through ongoing support.
            </p>
          </div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-2 gap-8"
          >
            {processSteps.map((step, index) => (
              <motion.div key={index} variants={fadeInUp}>
                <Card className="p-8 h-full border-0 shadow-lg hover:shadow-xl transition-shadow">
                  <span className="text-5xl font-serif text-accent/30 font-bold">
                    {step.number}
                  </span>
                  <h3 className="font-serif text-3xl mt-4 mb-4">
                    {step.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {step.description}
                  </p>
                </Card>
              </motion.div>
            ))}
          </motion.div>

          <div className="mt-16 p-8 bg-secondary/30 rounded-3xl">
            <h3 className="font-serif text-2xl mb-4">
              Note on Unsolicited Requests
            </h3>
            <p className="text-muted-foreground leading-relaxed">
              At this time, the Handmaids of the Holy Child Jesus does not
              accept unsolicited grant proposals. We conduct proactive research
              to identify organizations that align with our strategic priorities
              and invite selected organizations to apply. For questions about
              our grantmaking, please see our{' '}
              <a href="/grants" className="text-primary hover:underline">
                grants database
              </a>{' '}
              or visit our{' '}
              <a href="/contact" className="text-primary hover:underline">
                contact page
              </a>
              .
            </p>
          </div>
        </Container>
      </section>
    </>
  );
}

export const Route = createFileRoute('/how-we-work')({
  component: HowWeWorkPage,
});
