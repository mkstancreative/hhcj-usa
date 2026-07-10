import { createFileRoute } from '@tanstack/react-router';
import { DonateSection } from '@/features/landing/components/donate-section';
import { EventsSection } from '@/features/landing/components/events-section';
import { GetInvolvedSection } from '@/features/landing/components/get-involved-section';
import { HeroSection } from '@/features/landing/components/hero-section';
import { HistorySection } from '@/features/landing/components/history-section';
import { MissionSection } from '@/features/landing/components/mission-section';
import { NewsSection } from '@/features/landing/components/news-section';
import { NewsletterSection } from '@/features/landing/components/newsletter-section';
import { PrayerSection } from '@/features/landing/components/prayer-section';
import { QuoteSection } from '@/features/landing/components/quote-section';
import { TestimonialsSection } from '@/features/landing/components/testimonials-section';
import { WhereWeServeSection } from '@/features/landing/components/where-we-serve-section';
import { GallerySection } from '@/features/landing/components/gallery-section';
import { ApostolatesSection } from '@/features/landing/components/apostolates-section';
import { PageMetadata } from '@/components/seo/page-metadata';

export const Route = createFileRoute('/')({
  component: LandingRoute,
});

function LandingRoute() {
  return (
    <div className="landing-noise font-lato text-[#1a1a2e] bg-[#f5f9ff] overflow-x-hidden">
      <PageMetadata 
        title="Handmaids of the Holy Child Jesus USA Province" 
        description="Discover the Handmaids of the Holy Child Jesus USA Province, a Catholic congregation serving through prayer, apostolates, vocations, education, healthcare, pastoral care, and missionary outreach."
      />
      <HeroSection />
      <QuoteSection />
      <GetInvolvedSection />
      <MissionSection />
      <ApostolatesSection />
      <GallerySection />
      <TestimonialsSection />
      <HistorySection />
      <WhereWeServeSection />
      <EventsSection />
      <PrayerSection />
      <DonateSection />
      <NewsSection />
      <NewsletterSection />
    </div>
  );
}
