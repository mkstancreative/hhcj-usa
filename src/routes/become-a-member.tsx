import { createFileRoute } from '@tanstack/react-router';
import { PageMetadata } from '@/components/seo/page-metadata';
import { ComingSoon } from '@/components/coming-soon';

function BecomeMemberPage() {
  return (
    <>
      <PageMetadata title="Become a Member" description="Learn about becoming a member of the Handmaids of the Holy Child Jesus." />
      <ComingSoon title="Become a Member" subtitle="Join Our Community" />
    </>
  );
}

export const Route = createFileRoute('/become-a-member')({
  component: BecomeMemberPage,
});
