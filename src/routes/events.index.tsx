import { PageMetadata } from '@/components/seo/page-metadata';
import { createFileRoute } from '@tanstack/react-router';
'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Container } from '@/components/layout/container';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { staggerContainer, fadeInUp } from '@/lib/animations';

import { Link } from '@tanstack/react-router';
import {
  Calendar,
  ChevronLeft,
  ChevronRight,
  Loader2,
  Search,
  X,
} from 'lucide-react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useListEvents } from '@/features/events/api/use-list-events';

/**
 * Events listing page with search and filter
 */
function EventsPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [dateFilter, setDateFilter] = useState<string>('all');
  const [page, setPage] = useState(1);
  const [limit] = useState(6);
  const { data, isPending, isError, refetch } = useListEvents({ limit, page });
  // Get unique months/years from events
  const dateOptions = (() => {
    const dates =
      data?.events.map((event) => {
        const date = new Date(event.date);
        return {
          value: `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`,
          label: date.toLocaleDateString('en-US', {
            month: 'long',
            year: 'numeric',
          }),
        };
      }) || [];

    // Remove duplicates
    const unique = Array.from(
      new Map(dates.map((item) => [item.value, item])).values(),
    );

    return unique.sort((a, b) => a.value.localeCompare(b.value));
  })();

  // Filter events
  const filteredEvents =
    data?.events.filter((event) => {
      // Search filter
      const matchesSearch =
        searchQuery === '' ||
        event.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        event.description.toLowerCase().includes(searchQuery.toLowerCase());

      // Date filter
      const eventDate = new Date(event.date);
      const eventYearMonth = `${eventDate.getFullYear()}-${String(eventDate.getMonth() + 1).padStart(2, '0')}`;
      const matchesDate = dateFilter === 'all' || eventYearMonth === dateFilter;

      return matchesSearch && matchesDate;
    }) || [];

  const handleLoadMore = () => {
    setPage((prevPage) => prevPage + 1);
  };

  // Loading State
  if (isPending) {
    return (
      <div className="min-h-screen bg-background">
        <PageMetadata title="Events" description="See upcoming HHCJ USA Province events, gatherings, liturgies, prayer opportunities, and community celebrations." />
        <Container>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto text-center"
          >
            <p className="text-sm font-medium text-black mb-3 tracking-wide uppercase">
              Stay Connected
            </p>
            <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl mb-6">
              Events
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Join us for upcoming celebrations, gatherings, and community
              events
            </p>
          </motion.div>
        </Container>
        <div className="flex justify-center items-center py-40">
          <Loader2 className="h-10 w-10 animate-spin text-primary" />
        </div>
      </div>
    );
  }

  // Error State
  if (isError) {
    return (
      <div className="min-h-screen bg-background">
        <Container>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto text-center"
          >
            <p className="text-sm font-medium text-accent mb-3 tracking-wide uppercase">
              Stay Connected
            </p>
            <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl mb-6">
              Events
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Join us for upcoming celebrations, gatherings, and community
              events
            </p>
          </motion.div>
        </Container>
        <div className="text-center py-40">
          <div className="inline-flex items-center justify-center p-4 bg-red-100 rounded-full mb-4">
            <X className="h-8 w-8 text-red-500" />
          </div>
          <h3 className="text-xl font-semibold text-foreground mb-2">
            Something went wrong
          </h3>
          <p className="text-muted-foreground text-lg mb-6">
            Found error while fetching events.
          </p>
          <button
            onClick={() => refetch()}
            className="px-6 py-2 bg-primary text-white rounded-lg hover:bg-primary-dark transition-smooth"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }
  const totalEvents = data?.total || 0;
  const totalPages = Math.ceil(totalEvents / limit);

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
              Stay Connected
            </p>
            <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl mb-6">
              Events
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Join us for upcoming celebrations, gatherings, and community
              events
            </p>
          </motion.div>
        </Container>
      </section>

      {/* Search and Filter */}
      <section className="py-12 bg-background border-b">
        <Container>
          <div className="flex flex-col md:flex-row gap-4 max-w-3xl mx-auto">
            {/* Search */}
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Search events..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>

            {/* Date Filter */}
            <Select value={dateFilter} onValueChange={setDateFilter}>
              <SelectTrigger className="w-full md:w-[200px]">
                <Calendar className="w-4 h-4 mr-2" />
                <SelectValue placeholder="Filter by date" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Dates</SelectItem>
                {dateOptions.map((option) => (
                  <SelectItem key={option.value} value={option.value}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Results count */}
          <p className="text-center mt-4 text-muted-foreground">
            {filteredEvents.length}{' '}
            {filteredEvents.length === 1 ? 'event' : 'events'} found
          </p>
        </Container>
      </section>

      {/* Events Grid */}
      <section className="py-20 bg-background">
        <Container>
          {filteredEvents.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-12"
            >
              <div className="inline-flex items-center justify-center p-4 bg-muted/30 rounded-full mb-4">
                <Search className="h-8 w-8 text-muted-foreground" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2">
                No events found
              </h3>
              <p className="text-muted-foreground text-lg mb-6">
                Try adjusting your search or filters to find what you&apos;re
                looking for.
              </p>
              <button
                onClick={() => {
                  setSearchQuery('');
                  setDateFilter('all');
                }}
                className="px-6 py-2 bg-primary text-white rounded-lg hover:bg-primary-dark transition-smooth"
              >
                Clear Filters
              </button>
            </motion.div>
          ) : (
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.1 }}
              variants={staggerContainer}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              {filteredEvents.map((event) => (
                 <motion.div key={event._id} variants={fadeInUp}>
                  <Link to="/events/$slug" params={{ slug: event._id }}>
                    <Card className="overflow-hidden hover:shadow-xl transition-all duration-300 border-0 bg-secondary/20 h-full group cursor-pointer">
                      {/* Image */}

                      {/* Content */}
                      <div className="p-6">
                        <div className="flex items-center gap-2 text-sm text-muted-foreground mb-3">
                          <Calendar className="w-4 h-4" />
                          <time>
                            {new Date(event.date).toLocaleDateString('en-US', {
                              month: 'long',
                              day: 'numeric',
                              year: 'numeric',
                            })}
                          </time>
                        </div>
                        <h3 className="font-serif text-2xl mb-3 group-hover:text-primary transition-colors">
                          {event.title}
                        </h3>
                        <p className="text-muted-foreground line-clamp-3">
                          {event.description}
                        </p>
                      </div>
                    </Card>
                  </Link>
                </motion.div>
              ))}
            </motion.div>
          )}
        </Container>
        {totalPages > 1 && (
          <div className="mt-12 flex justify-center items-center gap-4">
            <button
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={page === 1}
              className="p-2 rounded-lg border border-border hover:bg-muted/50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              aria-label="Previous page"
            >
              <ChevronLeft size={20} />
            </button>

            <span className="text-sm font-medium text-muted-foreground">
              Page {page} of {totalPages}
            </span>

            <button
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              disabled={page === totalPages}
              className="p-2 rounded-lg border border-border hover:bg-muted/50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              aria-label="Next page"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        )}
      </section>
    </>
  );
}

export const Route = createFileRoute('/events/')({
  component: EventsPage,
});
