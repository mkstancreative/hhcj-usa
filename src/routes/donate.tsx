import { createFileRoute } from '@tanstack/react-router';
import { PageMetadata } from '@/components/seo/page-metadata';
import { DonatePageContent } from '@/features/donate/components/donate-page-content';

function DonatePage() {
  return (
    <>
      <PageMetadata title="Donate" description="Support the HHCJ USA Province mission through your donation." />
      <DonatePageContent />
    </>
  );
}

export const Route = createFileRoute('/donate')({
  component: DonatePage,
});
