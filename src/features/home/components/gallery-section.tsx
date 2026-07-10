'use client';

import { motion } from 'framer-motion';
import { Container } from '@/components/layout/container';
import { staggerContainer, tiltCard } from '@/lib/animations';
import { GalleryCard } from '@/features/gallery/components/gallery-card';
import { useListGallery } from '@/features/gallery/api/use-list-gallery';
import { url } from '@/lib/constant';

const galleryImages = [
  {
    image:
      'https://images.unsplash.com/photo-1438232992991-995b7058bbb3?q=80&w=2073&auto=format&fit=crop',
    rotation: -3,
  },
  {
    image:
      'https://images.unsplash.com/photo-1529070538774-1843cb3265df?q=80&w=2070&auto=format&fit=crop',
    rotation: 2,
  },
  {
    image:
      'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=2088&auto=format&fit=crop',
    rotation: -2,
  },
  {
    image:
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=2074&auto=format&fit=crop',
    rotation: 3,
  },
  {
    image:
      'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=2088&auto=format&fit=crop',
    rotation: -1,
  },
  {
    image:
      'https://images.unsplash.com/photo-1599566150163-29194dcaad36?q=80&w=2087&auto=format&fit=crop',
    rotation: 2,
  },
];

/**
 * Gallery section with tilted collage-style images
 */
export function GallerySection() {
  const { data, isPending, isError } = useListGallery({ limit: 6, page: 1 });
  if (isPending) return null;
  if (isError) return null;
  if (!data?.images?.length) return null;
  return (
    <section className="py-20 bg-muted">
      <Container size="wide">
        <div className="text-center mb-16">
          <p className="text-sm font-medium text-accent mb-3 tracking-wide uppercase">
            Moments of Grace
          </p>
          <h2 className="font-serif text-5xl md:text-6xl lg:text-7xl mb-4">
            Our Gallery
          </h2>
        </div>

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
  );
}
