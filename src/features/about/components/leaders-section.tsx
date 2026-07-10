'use client';

import { motion } from 'framer-motion';
import { Container } from '@/components/layout/container';
import { staggerContainer, fadeInUp } from '@/lib/animations';
import { teamMembers } from '../data/team';

/**
 * Team members section with board and leadership
 */
export function LeadersSection() {
  return (
    <section className="py-20 bg-secondary/20">
      <Container>
        <div className="text-center mb-16">
          <p className="text-sm font-medium text-accent mb-3 tracking-wide uppercase">
            Leaders
          </p>
          <h2 className="font-serif text-4xl md:text-5xl mb-4">Our Team</h2>
        </div>

        {/* Board of Directors */}
        <div className="mb-16">
          <h3 className="font-serif text-3xl mb-8 text-center">
            Board of Directors
          </h3>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {teamMembers.board.map((member, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                className="text-center"
              >
                <div className="relative w-48 h-48 mx-auto mb-4 rounded-full overflow-hidden">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <h4 className="font-semibold text-xl mb-1">{member.name}</h4>
                <p className="text-muted-foreground">{member.title}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Executive Leadership */}
        <div>
          <h3 className="font-serif text-3xl mb-8 text-center">
            Executive Leadership
          </h3>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {teamMembers.leadership.map((member, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                className="text-center"
              >
                <div className="relative w-48 h-48 mx-auto mb-4 rounded-full overflow-hidden">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <h4 className="font-semibold text-xl mb-1">{member.name}</h4>
                <p className="text-muted-foreground">{member.title}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
