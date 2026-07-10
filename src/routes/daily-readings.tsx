import { PageMetadata } from '@/components/seo/page-metadata';
import { createFileRoute } from '@tanstack/react-router';
'use client';

import { motion } from 'framer-motion';
import { Container } from '@/components/layout/container';
import { Card } from '@/components/ui/card';
import { staggerContainer, fadeInUp } from '@/lib/animations';
import { ExternalLink } from 'lucide-react';

const readingsLinks = [
  { name: 'USCCB', url: 'https://www.usccb.org/' },
  { name: 'Vatican', url: 'https://www.vatican.va/' },
  {
    name: 'Africae Munus',
    url: 'https://www.vatican.va/content/benedict-xvi/en/apost_exhortations/documents/hf_ben-xvi_exh_20111119_africae-munus.html',
  },
  { name: 'African News', url: 'https://www.africanews.com/' },
  {
    name: 'Holy Mass Readings',
    url: 'https://bible.usccb.org/daily-bible-reading',
  },
  { name: 'Liturgy of the Hours', url: 'https://www.ibreviary.org/' },
  {
    name: 'Sacred Scripture',
    url: 'https://www.vatican.va/archive/ENG0839/_INDEX.HTM',
  },
  {
    name: 'Searchable Catechism',
    url: 'https://www.usccb.org/beliefs-and-teachings/what-we-believe/catechism/catechism-of-the-catholic-church',
  },
  { name: 'Catholics Come Home', url: 'https://catholicscomehome.org/' },
  { name: 'Catholic Encyclopedia', url: 'https://www.newadvent.org/cathen/' },
  { name: 'Coming Home Network', url: 'https://chnetwork.org/' },
  { name: 'EWTN', url: 'https://www.ewtn.com/' },
  {
    name: 'The Integrated Catholic Life',
    url: 'https://integratedcatholiclife.org/',
  },
  { name: 'Find a Mass Time', url: 'https://masstimes.org/' },
];

/**
 * Daily Readings page with Catholic resources
 */
function DailyReadingsPage() {
  return (
    <>
      <PageMetadata title="Daily Readings and Catholic Resources" description="Access daily Mass readings, Catholic resources, Scripture, liturgy links, and spiritual reading support recommended by HHCJ USA Province." />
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
              Spiritual Resources
            </p>
            <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl mb-6">
              Daily Readings
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Access daily Mass readings, prayers, and Catholic resources
            </p>
          </motion.div>
        </Container>
      </section>

      {/* Main Content */}
      <section className="py-20 bg-background">
        <Container>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={staggerContainer}
            className="max-w-5xl mx-auto"
          >
            <h2 className="font-serif text-3xl md:text-4xl mb-8 text-center">
              Catholic Resources
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {readingsLinks.map((link, index) => (
                <motion.a
                  key={index}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  variants={fadeInUp}
                >
                  <Card className="p-4 hover:shadow-xl transition-all duration-300 border-0 bg-secondary/30 hover:bg-secondary/50 group cursor-pointer">
                    <div className="flex items-center justify-between">
                      <span className="text-lg font-medium group-hover:text-primary transition-colors">
                        {link.name}
                      </span>
                      <ExternalLink className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
                    </div>
                  </Card>
                </motion.a>
              ))}
            </div>
          </motion.div>
        </Container>
      </section>

      {/* Quote Section */}
      <section className="py-20 bg-muted">
        <Container size="narrow">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <blockquote className="font-serif text-2xl md:text-3xl text-foreground/90 italic leading-relaxed">
              &quot;The word of God is living and active, sharper than any
              two-edged sword.&quot;
            </blockquote>
            <p className="text-muted-foreground mt-4">— Hebrews 4:12</p>
          </motion.div>
        </Container>
      </section>
    </>
  );
}

export const Route = createFileRoute('/daily-readings')({
  component: DailyReadingsPage,
});
