import { createFileRoute } from '@tanstack/react-router';
import { PageMetadata } from '@/components/seo/page-metadata';
import { ContactPageContent } from '@/features/contact/components/contact-page-content';

function ContactPage() {
  return (
    <>
      <PageMetadata title="Contact Us" description="Get in touch with the Handmaids of the Holy Child Jesus USA Province." />
      <ContactPageContent />
    </>
  );
}

export const Route = createFileRoute('/contact')({
  component: ContactPage,
});
