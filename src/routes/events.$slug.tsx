import { createFileRoute, redirect, Link } from '@tanstack/react-router';
import { motion } from 'framer-motion';
import { Container } from '@/components/layout/container';
import { Button } from '@/components/ui/button';
import { eventsData } from '@/features/events/data/events-data';
import { Calendar, ArrowLeft } from 'lucide-react';
import { PageMetadata } from '@/components/seo/page-metadata';

/**
 * Event detail page
 */
function EventDetailPage() {
  const { slug } = Route.useParams();
  const event = eventsData.find((e) => e.slug === slug)!; // Safe due to beforeLoad guard

  return (
    <>
      <PageMetadata title={event.title} description={event.excerpt} />
      {/* Hero Section with Image */}
      <section className="relative h-[60vh] min-h-[400px] flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-linear-to-t from-black/70 via-black/50 to-black/30 z-10" />
          <img
            src={event.image}
            alt={event.title}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Content */}
        <Container className="relative z-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto text-center text-white"
          >
            <div className="flex items-center justify-center gap-2 mb-4">
              <Calendar className="w-5 h-5" />
              <time className="text-lg">
                {new Date(event.date).toLocaleDateString('en-US', {
                  weekday: 'long',
                  month: 'long',
                  day: 'numeric',
                  year: 'numeric',
                })}
              </time>
            </div>
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl">
              {event.title}
            </h1>
          </motion.div>
        </Container>
      </section>

      {/* Event Content */}
      <section className="py-20 bg-background">
        <Container size="narrow">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            {/* Back Button */}
            <Link to="/events">
              <Button
                variant="ghost"
                className="mb-8 -ml-4 hover:bg-secondary/50"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Events
              </Button>
            </Link>

            {/* Excerpt */}
            <div className="mb-8 p-6 bg-secondary/20 rounded-2xl border-l-4 border-primary">
              <p className="text-xl text-foreground/90 leading-relaxed italic">
                {event.excerpt}
              </p>
            </div>

            {/* Full Content */}
            <div className="prose prose-lg max-w-none">
              <p className="text-lg text-muted-foreground leading-relaxed whitespace-pre-line">
                {event.content}
              </p>
            </div>

            {/* Call to Action */}
            <div className="mt-12 pt-8 border-t border-border">
              <div className="text-center">
                <h3 className="font-serif text-2xl mb-4">
                  Join Us for This Event
                </h3>
                <p className="text-muted-foreground mb-6">
                  For more information about this event, please contact us.
                </p>
                <Link to="/your-help">
                  <Button size="lg" className="rounded-full px-8">
                    Contact Us
                  </Button>
                </Link>
              </div>
            </div>
          </motion.div>
        </Container>
      </section>

      {/* More Events */}
      <section className="py-20 bg-muted">
        <Container>
          <div className="text-center mb-12">
            <h2 className="font-serif text-3xl md:text-4xl mb-4">
              More Events
            </h2>
            <Link to="/events">
              <Button variant="outline" className="rounded-full">
                View All Events
              </Button>
            </Link>
          </div>
        </Container>
      </section>
    </>
  );
}

export const Route = createFileRoute('/events/$slug')({
  beforeLoad: ({ params }) => {
    const event = eventsData.find((e) => e.slug === params.slug);
    if (!event) {
      throw redirect({ to: '/events' });
    }
  },
  component: EventDetailPage,
});
