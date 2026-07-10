import { PageMetadata } from '@/components/seo/page-metadata';
import { createFileRoute } from '@tanstack/react-router';
import { Container } from '@/components/layout/container';
import { ValuesSection } from '@/features/about/components/values-section';
import { LeadersSection } from '@/features/about/components/leaders-section';

/**
 * Who We Are page
 */
function WhoWeArePage() {
  return (
    <>
      <PageMetadata title="Archived Foundation Page" description="This archived page is not part of the primary HHCJ USA Province search experience." />
      {/* Hero Section */}
      <section className="py-20 bg-secondary/10">
        <Container>
          <div className="max-w-4xl mx-auto text-center">
            <p className="text-sm font-medium text-accent mb-3 tracking-wide uppercase">
              About Us
            </p>
            <h1 className="font-serif text-5xl md:text-6xl mb-6">Who We Are</h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              The Handmaids of the Holy Child Jesus is a foundation dedicated to
              empowering visionaries and cultivating a future where
              opportunities flourish. We invest in transformative ideas,
              individuals, and organizations across arts & culture, education,
              health, and policy & advocacy.
            </p>
          </div>
        </Container>
      </section>

      {/* Mission Section */}
      <section className="py-20">
        <Container size="narrow">
          <div className="prose prose-lg max-w-none">
            <h2 className="font-serif text-3xl mb-6">Our Mission</h2>
            <p className="text-muted-foreground leading-relaxed mb-6">
              We believe in the power of strategic philanthropy to create
              lasting change. Our mission is to identify and support visionary
              leaders and organizations that are working to build a more
              equitable, sustainable, and vibrant future for all.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Through thoughtful grantmaking, collaborative partnerships, and a
              commitment to learning and adaptation, we strive to amplify the
              impact of our grantees and contribute to meaningful progress in
              our focus areas.
            </p>
          </div>
        </Container>
      </section>

      <ValuesSection />
      <LeadersSection />
    </>
  );
}

export const Route = createFileRoute('/who-we-are')({
  component: WhoWeArePage,
});
