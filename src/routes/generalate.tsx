import { createFileRoute } from '@tanstack/react-router';
import { PageMetadata } from '@/components/seo/page-metadata';
import { ComingSoon } from '@/components/coming-soon';

function GeneralatePage() {
  return (
    <>
      <PageMetadata title="Generalate" description="Learn about the Generalate of the Handmaids of the Holy Child Jesus." />
      <ComingSoon title="Generalate HHCJ" subtitle="Our Mother House" />
    </>
  );
}

export const Route = createFileRoute('/generalate')({
  component: GeneralatePage,
});
