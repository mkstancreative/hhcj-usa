import { PageMetadata } from '@/components/seo/page-metadata';
import { createFileRoute } from '@tanstack/react-router';
'use client';

import { motion } from 'framer-motion';
import { Container } from '@/components/layout/container';
import { Card } from '@/components/ui/card';
import { staggerContainer, fadeInUp } from '@/lib/animations';
import { MapPin, Phone, Mail } from 'lucide-react';

const contactOffices = [
  {
    title: 'Mission Superior',
    organization: 'Handmaids of the Holy Child Jesus',
    address: ['3614 Engle wood drive', 'Pearland TX 77584'],
    phone: '281-692-0098',
    email: 'hhcjusam@gmail.com',
  },
  {
    title: 'Vocation Directress',
    organization: 'Handmaids of the Holy Child Jesus',
    address: ['8011 Arletta Street', 'Houston TX 77061-1301'],
    phone: '346-441-1512',
    email: 'usamissindev@hhcj.org',
    alternateEmail: 'cuidongesit@gmail.com',
  },
];

/**
 * Your Help page with contact information
 */
function YourHelpPage() {
  return (
    <>
      <PageMetadata title="Support and Contact Information" description="Find key HHCJ USA Province contact details for mission support, vocation enquiries, and community assistance." />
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
              Get In Touch
            </p>
            <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl mb-6">
              Your Help
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              We're here to answer your questions and provide assistance
            </p>
          </motion.div>
        </Container>
      </section>

      {/* Contact Cards */}
      <section className="py-20 bg-background">
        <Container>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto"
          >
            {contactOffices.map((office, index) => (
              <motion.div key={index} variants={fadeInUp}>
                <Card className="p-8 h-full hover:shadow-xl transition-shadow duration-300 border-0 bg-secondary/20">
                  <div className="space-y-6">
                    {/* Title */}
                    <div>
                      <h2 className="font-serif text-3xl mb-2 text-primary">
                        {office.title}
                      </h2>
                      <p className="text-muted-foreground font-medium">
                        {office.organization}
                      </p>
                    </div>

                    {/* Address */}
                    <div className="flex items-start gap-3">
                      <MapPin className="w-5 h-5 text-accent mt-1 shrink-0" />
                      <div>
                        {office.address.map((line, i) => (
                          <p key={i} className="text-foreground/80">
                            {line}
                          </p>
                        ))}
                      </div>
                    </div>

                    {/* Phone */}
                    <div className="flex items-center gap-3">
                      <Phone className="w-5 h-5 text-accent shrink-0" />
                      <a
                        href={`tel:${office.phone.replace(/[^0-9]/g, '')}`}
                        className="text-foreground/80 hover:text-primary transition-colors"
                      >
                        {office.phone}
                      </a>
                    </div>

                    {/* Email */}
                    <div className="flex items-start gap-3">
                      <Mail className="w-5 h-5 text-accent mt-1 shrink-0" />
                      <div className="space-y-1">
                        <a
                          href={`mailto:${office.email}`}
                          className="text-foreground/80 hover:text-primary transition-colors block"
                        >
                          {office.email}
                        </a>
                        {office.alternateEmail && (
                          <>
                            <p className="text-muted-foreground text-sm">Or</p>
                            <a
                              href={`mailto:${office.alternateEmail}`}
                              className="text-foreground/80 hover:text-primary transition-colors block"
                            >
                              {office.alternateEmail}
                            </a>
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </Container>
      </section>

      {/* Additional Info Section */}
      <section className="py-20 bg-muted">
        <Container size="narrow">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h2 className="font-serif text-3xl md:text-4xl mb-6">
              How Can We Help?
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-4">
              Whether you're interested in learning more about our mission,
              exploring a vocation, or seeking assistance, we're here for you.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Please don't hesitate to reach out to us using the contact
              information above.
            </p>
          </motion.div>
        </Container>
      </section>
    </>
  );
}

export const Route = createFileRoute('/your-help')({
  component: YourHelpPage,
});
