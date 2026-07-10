import { PageMetadata } from '@/components/seo/page-metadata';
import { createFileRoute } from '@tanstack/react-router';
'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from '@tanstack/react-router';
import { Container } from '@/components/layout/container';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { staggerContainer, fadeInUp } from '@/lib/animations';
import { newsArticles } from '@/features/news/data/articles';

const categories = [
  'All',
  'Arts & Culture',
  'Education',
  'Health',
  'Policy & Advocacy',
  'News',
];

/**
 * News & Stories page
 */
function NewsPage() {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredArticles =
    selectedCategory === 'All'
      ? newsArticles
      : newsArticles.filter((article) => article.category === selectedCategory);

  return (
    <>
      <PageMetadata title="Archived News Page" description="This page is excluded from indexing while HHCJ news content is being refreshed." />
      {/* Hero Section */}
      <section className="py-20 bg-secondary/10">
        <Container>
          <div className="max-w-4xl mx-auto text-center">
            <p className="text-sm font-medium text-black mb-3 tracking-wide uppercase">
              Our Blog
            </p>
            <h1 className="font-serif text-5xl md:text-6xl mb-6">
              News & Stories
            </h1>
            <p className="text-lg text-muted-foreground">
              Explore our stories of change, recent news, the work we do, and
              ways to make an even greater impact together.
            </p>
          </div>
        </Container>
      </section>

      {/* Category Filters */}
      <section className="py-8 border-b border-border">
        <Container>
          <div className="flex flex-wrap justify-center gap-2">
            {categories.map((category) => (
              <Button
                key={category}
                variant={selectedCategory === category ? 'default' : 'outline'}
                onClick={() => setSelectedCategory(category)}
                className="rounded-full"
              >
                {category}
              </Button>
            ))}
          </div>
        </Container>
      </section>

      {/* Articles Grid */}
      <section className="py-20">
        <Container>
          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {filteredArticles.map((article) => (
              <motion.div key={article.id} variants={fadeInUp}>
                <a href={`/news/${article.slug}`}>
                  <Card className="overflow-hidden group cursor-pointer hover:shadow-xl transition-shadow duration-300 h-full border-0">
                    <div className="relative h-64 overflow-hidden">
                      {article.featured && (
                        <div className="absolute top-4 left-4 z-10 bg-accent text-accent-foreground px-3 py-1 rounded-full text-xs font-medium">
                          Featured
                        </div>
                      )}
                      <img
                        src={article.image}
                        alt={article.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                    </div>
                    <div className="p-6">
                      <div className="flex items-center gap-2 mb-3">
                        <span className="text-xs font-medium text-accent uppercase tracking-wide">
                          {article.category}
                        </span>
                        <span className="text-xs text-muted-foreground">
                          {new Date(article.date).toLocaleDateString('en-US', {
                            month: 'short',
                            day: 'numeric',
                            year: 'numeric',
                          })}
                        </span>
                      </div>
                      <h3 className="font-serif text-xl mb-3 group-hover:text-primary transition-colors">
                        {article.title}
                      </h3>
                      <p className="text-muted-foreground text-sm line-clamp-3">
                        {article.excerpt}
                      </p>
                    </div>
                  </Card>
                </a>
              </motion.div>
            ))}
          </motion.div>

          {filteredArticles.length === 0 && (
            <div className="text-center py-12">
              <p className="text-muted-foreground">
                No articles found in this category.
              </p>
            </div>
          )}
        </Container>
      </section>
    </>
  );
}

export const Route = createFileRoute('/news')({
  component: NewsPage,
});
