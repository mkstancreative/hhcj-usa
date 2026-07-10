'use client';

import { motion } from 'framer-motion';
import { Container } from '@/components/layout/container';
import { Link } from '@tanstack/react-router';
import { ArrowRight, Newspaper } from 'lucide-react';
import { staggerContainer, fadeInUp } from '@/lib/animations';
import { useListNews } from '@/features/news/api/use-list-news';
import { createExcerpt } from '@/lib/utils';
import { url } from '@/lib/constant';


/**
 * News section — white background with a bold blue color-blocked header stripe.
 * Cards use a blue left-border accent and hover lift micro-interaction.
 */
export function NewsPreviewSection() {
  const { data, isPending, isError } = useListNews({ page: 1, limit: 3 });

  if (isPending || isError || !data?.news?.length) return null;

  return (
    <section className="relative overflow-hidden section-white">
      {/* ── Blue color-blocked header stripe ── */}
      <div
        className="relative py-16 overflow-hidden"
        style={{
          background: 'linear-gradient(135deg, #2424ae 0%, #2572de 100%)',
        }}
      >
        {/* dot texture */}
        <div
          className="absolute inset-0 pointer-events-none opacity-10"
          style={{
            backgroundImage:
              'radial-gradient(circle, rgba(255,255,255,0.4) 1px, transparent 1px)',
            backgroundSize: '24px 24px',
          }}
        />
        <Container className="relative z-10">
          <div className="flex flex-col md:flex-row justify-between items-end gap-6">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="h-px w-10 bg-white/50" />
                <span className="text-xs font-bold tracking-[0.25em] uppercase text-white/70 flex items-center gap-2">
                  <Newspaper className="w-3.5 h-3.5" />
                  Our Blog
                </span>
              </div>
              <h2 className="font-sans font-extrabold text-4xl md:text-5xl xl:text-6xl tracking-tight text-white leading-[1.05]">
                Latest News &amp; Stories
              </h2>
            </div>
            <Link
              to="/news"
              className="hidden md:inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-semibold text-sm text-[#2572de] bg-white btn-glow btn-shimmer shadow-md shrink-0 group"
            >
              View All
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </Container>
      </div>

      {/* ── Cards grid ── */}
      <div className="py-16">
        <Container>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
            variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 mb-12"
          >
            {data.news.map((article, i) => (
              <motion.div key={i} variants={fadeInUp}>
                <a
                  href={`/news/${article._id}`}
                  className="group flex flex-col h-full rounded-2xl overflow-hidden bg-white border border-[#e2e8f0] shadow-sm hover:shadow-xl transition-all duration-350 hover:-translate-y-2 focus-visible:ring-2 focus-visible:ring-[#2572de] outline-none"
                >
                  {/* Image */}
                  <div className="relative h-52 overflow-hidden bg-[#f1f5f9] shrink-0">
                    <img
                      src={`${url}${article.images[0].url}`}
                      alt={article.title}
                      className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute top-4 left-4 z-10">
                      <span className="inline-block px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-white text-[#2572de] shadow-sm border border-[#e2e8f0]">
                        {article.newsTag}
                      </span>
                    </div>
                  </div>

                  {/* Blue accent bar */}
                  <div
                    className="h-1 shrink-0"
                    style={{
                      background: 'linear-gradient(90deg, #2572de, #2424ae)',
                    }}
                  />

                  {/* Content */}
                  <div className="flex flex-col grow p-7">
                    <h3 className="font-sans font-bold text-xl text-[#1e1e1e] group-hover:text-[#2572de] transition-colors duration-250 line-clamp-2 mb-3 leading-snug">
                      {article.title}
                    </h3>
                    <p className="text-[#1e1e1e]/60 text-sm leading-relaxed line-clamp-3 mb-6 grow">
                      {createExcerpt(article.content)}
                    </p>
                    <div className="flex items-center gap-2 text-sm font-semibold text-[#2572de]">
                      <span className="relative overflow-hidden h-5">
                        <span className="block transition-transform duration-300 group-hover:-translate-y-full">
                          Read Article
                        </span>
                        <span className="absolute top-full left-0 block transition-transform duration-300 group-hover:-translate-y-full text-[#2424ae]">
                          Discover More
                        </span>
                      </span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
                    </div>
                  </div>
                </a>
              </motion.div>
            ))}
          </motion.div>

          {/* Mobile CTA */}
          <div className="md:hidden text-center">
            <Link
              to="/news"
              className="inline-flex items-center justify-center w-full max-w-sm py-4 rounded-full font-semibold text-sm text-white bg-gradient-primary btn-glow shadow-md"
            >
              View All Stories
            </Link>
          </div>
        </Container>
      </div>
    </section>
  );
}
