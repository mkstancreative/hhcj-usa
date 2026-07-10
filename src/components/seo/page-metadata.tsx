import { useEffect } from 'react';
import { siteConfig } from '@/lib/seo';

interface PageMetadataProps {
  title: string;
  description?: string;
}

export function PageMetadata({ title, description }: PageMetadataProps) {
  useEffect(() => {
    // Set title
    const fullTitle = title === siteConfig.title 
      ? title 
      : `${title} | ${siteConfig.shortName}`;
    document.title = fullTitle;

    // Set meta description
    if (description) {
      let metaDescription = document.querySelector('meta[name="description"]');
      if (!metaDescription) {
        metaDescription = document.createElement('meta');
        metaDescription.setAttribute('name', 'description');
        document.head.appendChild(metaDescription);
      }
      metaDescription.setAttribute('content', description);
    }
  }, [title, description]);

  return null;
}
