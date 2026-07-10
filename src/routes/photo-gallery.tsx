import { PageMetadata } from '@/components/seo/page-metadata';
import { createFileRoute } from '@tanstack/react-router';
'use client';

import { Container } from '@/components/layout/container';
import { ErrorState } from '@/components/ui/error-state';
import { LoadingState } from '@/components/ui/loading-state';
import { useListGallery } from '@/features/gallery/api/use-list-gallery';
import { GalleryCard } from '@/features/gallery/components/gallery-card';
import { staggerContainer } from '@/lib/animations';
import { url } from '@/lib/constant';
import { motion } from 'framer-motion';

const GalleryHeader = () => (
  <section className="py-20 bg-linear-to-br from-primary/10 via-secondary/20 to-background">
    <Container>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-4xl mx-auto text-center"
      >
        <p className="text-sm font-medium text-black mb-3 tracking-wide uppercase">
          Moments of Grace
        </p>
        <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl mb-6">
          Photo Gallery
        </h1>
        <p className="text-xl text-muted-foreground leading-relaxed">
          Capturing the spirit of love and service in our community
        </p>
      </motion.div>
    </Container>
  </section>
);

/**
 * Photo Gallery page
 */
function PhotoGalleryPage() {
  const { data, isPending, isError, refetch } = useListGallery({
    limit: 6,
    page: 1,
  });

  if (isPending) {
    return (
      <>
      <PageMetadata title="Photo Gallery" description="View the HHCJ USA Province photo gallery featuring community life, prayer, apostolates, events, and missionary service." />
        <GalleryHeader />
        <section className="py-20 bg-background">
          <Container size="wide">
            <LoadingState variant="card-grid" count={6} />
          </Container>
        </section>
      </>
    );
  }

  if (isError) {
    return (
      <>
        <GalleryHeader />
        <section className="py-20 bg-background">
          <Container>
            <ErrorState onRetry={refetch} />
          </Container>
        </section>
      </>
    );
  }

  if (!data?.images?.length) {
    return (
      <>
        <GalleryHeader />
        <section className="py-20 bg-background">
          <Container>
            <ErrorState
              title="No Images Found"
              message="We couldn't find any images in the gallery at this time."
            />
          </Container>
        </section>
      </>
    );
  }

  return (
    <>
      <GalleryHeader />

      {/* Gallery Grid */}
      <section className="py-20 bg-background">
        <Container size="wide">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 lg:gap-16"
          >
            {data?.images?.map((item, index) => (
              <GalleryCard
                key={index}
                image={`${url}${item.url}`}
                index={index}
              />
            ))}
          </motion.div>
        </Container>
      </section>
    </>
  );
}

export const Route = createFileRoute('/photo-gallery')({
  component: PhotoGalleryPage,
});
