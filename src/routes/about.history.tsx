import { PageMetadata } from '@/components/seo/page-metadata';
import { createFileRoute } from '@tanstack/react-router';
'use client';

import { motion } from 'framer-motion';
import { Container } from '@/components/layout/container';
import { Card } from '@/components/ui/card';
import { staggerContainer, fadeInUp } from '@/lib/animations';

const foundingMembers = [
  {
    name: 'Lucy William',
    origin: 'Cameroon, Central Africa',
    religiousName: 'Mother St. John William',
  },
  {
    name: 'Kathleen Bassey',
    origin: 'Calabar, Nigeria, West Africa',
    religiousName: 'Mother Mary Ignatia Bassey',
  },
  {
    name: 'Agnes Ugoaru',
    origin: 'Umuahia, Nigeria, West Africa',
    religiousName: 'Sister Mary Aloysia Ugoaru',
  },
  {
    name: 'Christiana Nwaturuocha',
    origin: 'Mbaise, Nigeria, West Africa',
    religiousName: 'Mother Mary Gertrude Nwaturuocha',
  },
];

/**
 * History page
 */
function HistoryPage() {
  return (
    <>
      <PageMetadata title="History of the Congregation" description="Learn the history of the Handmaids of the Holy Child Jesus, founded by Mother Mary Charles Magdalen Walker in 1931." />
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
              Our Story
            </p>
            <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl mb-6">
              History of Our Congregation
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              How This All Started
            </p>
          </motion.div>
        </Container>
      </section>

      {/* Main Content - How It Started */}
      <section className="py-20 bg-background">
        <Container size="narrow">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6 text-lg text-muted-foreground leading-relaxed"
          >
            <p>
              The Congregation of the Handmaids of the Holy Child Jesus
              (H.H.C.J) was founded by Mother Mary Charles Magdalen Walker, a
              Religious Sister of Charity, who came to Nigeria in 1923 at the
              invitation of Bishop Joseph Shanahan (CSSP) of the Vicariate of
              Southern Nigeria.
            </p>

            <p>
              Mother Mary Charles Magdalen Walker lived out the preaching of
              being all things to all people she engaged in any ministry that
              would uplift the standard of life of the people she served. She
              believed that a missionary should be able to extend his/her hands
              to the needs of the growing Church than those of his/her specific
              strong point. Mother Mary Charles Magdalen Walker was not only an
              excellent administrator but also, her faith, her selfless
              sacrifice, her complete trust in Divine Providence and love of
              people rejected by others made her unique. Her desire for an
              indigenous Religious Congregation was fulfilled when four of the
              young women she taught in St. Joseph's Convent School, Calabar,
              Nigeria expressed the desire to become Religious Sisters. These
              four young women became the Foundation members of the Congregation
              of the Handmaids of the Holy Child Jesus.
            </p>

            <div className="p-6 bg-primary/5 rounded-2xl border-l-4 border-primary my-8">
              <p className="text-xl font-medium text-foreground">
                On January 15, 1931, for the first time in Nigeria and West
                Africa, these four young women offered themselves to God as
                their Spouse, to live a life of Chastity, Poverty and Obedience.
              </p>
            </div>

            <p>
              The Congregation was canonically erected on April 1937 by Bishop
              James Moynagh SPS, the Prefect of Calabar Prefecture, while the
              Society of the Holy Child Jesus guided the formation and growth of
              the young Congregation. The first Religious Profession of Vows of
              the Foundation members took place on April 21, 1940.
            </p>

            <p>
              The Congregation became autonomous on December 28, 1959 with
              Mother Mary Gertrude Nwaturuocha one of the foundation members, as
              the first Superior General. A 'Decretum Laudis' (Decree of Praise)
              was given by His Holiness Pope Paul VI, elevating the Congregation
              to the status of a Pontifical Right on February 29, 1971.
            </p>

            <p>
              The international and inter-tribal nature of the Congregation
              extends to all parts of the world from Nigeria to Ghana, Cameroon,
              Togo, Sierra Leone, Kenya and England. Presently, the Congregation
              has established convents and evangelization ministries in Nigeria,
              Ghana, Cameroon, Togo, Sierra Leone, Kenya, Italy, England, and
              Germany, as well as the United State of America, Canada, and
              Grenada.
            </p>
          </motion.div>
        </Container>
      </section>

      {/* Foundress Section */}
      <section className="py-20 bg-muted">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Image */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                <img
                  src="/mother.jpeg"
                  alt="Mother Mary Charles Magdalen Walker"
                  className="w-full h-auto max-h-[600px] object-cover"
                />
              </div>
            </motion.div>

            {/* Content */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <p className="text-sm font-medium text-accent mb-3 tracking-wide uppercase">
                Our Foundress
              </p>
              <h2 className="font-serif text-4xl md:text-5xl mb-6">
                Mother Mary Charles Magdalen Walker
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                A Religious Sister of Charity who answered the call to serve in
                Nigeria in 1923. Her vision, faith, and dedication laid the
                foundation for the Congregation of the Handmaids of the Holy
                Child Jesus.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Her complete trust in Divine Providence, selfless sacrifice, and
                love for those rejected by society made her a beacon of hope and
                inspiration. Through her dedication to education and spiritual
                formation, she nurtured the first indigenous religious
                congregation in Nigeria and West Africa.
              </p>
            </motion.div>
          </div>
        </Container>
      </section>

      {/* Founding Members Section */}
      <section className="py-20 bg-background">
        <Container>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <p className="text-sm font-medium text-accent mb-3 tracking-wide uppercase">
              The Foundation
            </p>
            <h2 className="font-serif text-4xl md:text-5xl mb-6">
              The Four Founding Members
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              These four courageous young women made history on January 15,
              1931, becoming the first to profess religious vows in Nigeria and
              West Africa.
            </p>
          </motion.div>

          {/* Image of Four Nuns */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-16"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-2xl max-w-4xl mx-auto">
              <img
                src="/9.png"
                alt="The Four Founding Members"
                className="w-full h-auto object-cover"
              />
            </div>
          </motion.div>

          {/* Members Cards */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-2 gap-8"
          >
            {foundingMembers.map((member, index) => (
              <motion.div key={index} variants={fadeInUp}>
                <Card className="p-8 hover:shadow-xl transition-shadow duration-300 border-0 bg-secondary/20 h-full">
                  <div className="space-y-4">
                    <h3 className="font-serif text-2xl md:text-3xl text-primary">
                      {member.name}
                    </h3>
                    <p className="text-muted-foreground">
                      <span className="font-medium">From:</span> {member.origin}
                    </p>
                    <div className="pt-4 border-t border-border">
                      <p className="text-sm font-medium text-accent mb-2">
                        Religious Name
                      </p>
                      <p className="text-lg font-serif">
                        {member.religiousName}
                      </p>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </Container>
      </section>

      {/* Timeline/Key Dates */}
      <section className="py-20 bg-muted">
        <Container size="narrow">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="font-serif text-3xl md:text-4xl mb-4">
              Key Milestones
            </h2>
          </motion.div>

          <div className="space-y-8">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex gap-6"
            >
              <div className="shrink-0 w-32 font-bold text-primary text-xl">
                1923
              </div>
              <div>
                <p className="text-lg text-muted-foreground">
                  Mother Mary Charles Magdalen Walker arrives in Nigeria
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="flex gap-6"
            >
              <div className="shrink-0 w-32 font-bold text-primary text-xl">
                1931
              </div>
              <div>
                <p className="text-lg text-muted-foreground">
                  January 15 - First religious vows professed in Nigeria and
                  West Africa
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="flex gap-6"
            >
              <div className="shrink-0 w-32 font-bold text-primary text-xl">
                1937
              </div>
              <div>
                <p className="text-lg text-muted-foreground">
                  April - Congregation canonically erected by Bishop James
                  Moynagh SPS
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="flex gap-6"
            >
              <div className="shrink-0 w-32 font-bold text-primary text-xl">
                1940
              </div>
              <div>
                <p className="text-lg text-muted-foreground">
                  April 21 - First Religious Profession of Vows
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="flex gap-6"
            >
              <div className="shrink-0 w-32 font-bold text-primary text-xl">
                1959
              </div>
              <div>
                <p className="text-lg text-muted-foreground">
                  December 28 - Congregation becomes autonomous with Mother Mary
                  Gertrude Nwaturuocha as first Superior General
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
              className="flex gap-6"
            >
              <div className="shrink-0 w-32 font-bold text-primary text-xl">
                1971
              </div>
              <div>
                <p className="text-lg text-muted-foreground">
                  February 29 - Pope Paul VI grants Decretum Laudis, elevating
                  to Pontifical Right
                </p>
              </div>
            </motion.div>
          </div>
        </Container>
      </section>
    </>
  );
}

export const Route = createFileRoute('/about/history')({
  component: HistoryPage,
});
