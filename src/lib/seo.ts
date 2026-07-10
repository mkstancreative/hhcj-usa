const configuredSiteUrl =
  import.meta.env.VITE_SITE_URL ||
  'https://www.hhcjusa.org';

const normalizedSiteUrl = configuredSiteUrl.startsWith('http')
  ? configuredSiteUrl
  : `https://${configuredSiteUrl}`;

export const siteConfig = {
  name: 'Handmaids of the Holy Child Jesus',
  shortName: 'HHCJ USA Province',
  title: 'Handmaids of the Holy Child Jesus USA Province',
  description:
    'Handmaids of the Holy Child Jesus USA Province is a Catholic congregation of women religious serving through prayer, education, healthcare, pastoral ministry, missionary outreach, and care for the poor, women, and children.',
  keywords: [
    'Handmaids of the Holy Child Jesus',
    'HHCJ',
    'HHCJ USA Province',
    'Catholic sisters',
    'women religious',
    'religious congregation',
    'Catholic vocation',
    'Catholic ministry',
    'apostolates',
    'prayer request',
    'missionary sisters',
    'Catholic sisters in Texas',
    'Pearland Catholic sisters',
    'Houston Catholic sisters',
    'Silver Spring Catholic sisters',
    'Mother Mary Charles Magdalen Walker',
  ],
  ogImage: '/logo-white-bg.png',
  social: {
    facebook: 'https://www.facebook.com/profile.php?id=100085330871661',
  },
  contact: {
    email: 'usa@hhcj.org',
    telephone: '+1-281-692-0098',
    address: {
      streetAddress: '3614 Englewood Drive',
      addressLocality: 'Pearland',
      addressRegion: 'TX',
      postalCode: '77584',
      addressCountry: 'US',
    },
  },
  foundingDate: '1931-01-15',
  founder: 'Mother Mary Charles Magdalen Walker',
};

export function getSiteUrl() {
  return normalizedSiteUrl.replace(/\/$/, '');
}

export function absoluteUrl(path = '/') {
  return new URL(path, `${getSiteUrl()}/`).toString();
}

type MetadataOptions = {
  title: string;
  description: string;
  path?: string;
  keywords?: string[];
  image?: string;
  noIndex?: boolean;
  type?: 'website' | 'article';
};

export function createMetadata({
  title,
  description,
  path = '/',
  keywords = [],
  image = siteConfig.ogImage,
  noIndex = false,
  type = 'website',
}: MetadataOptions): any {
  const fullTitle =
    title === siteConfig.title ? title : `${title} | ${siteConfig.shortName}`;

  return {
    title,
    description,
    keywords: [...siteConfig.keywords, ...keywords],
    alternates: {
      canonical: path,
    },
    openGraph: {
      title: fullTitle,
      description,
      url: absoluteUrl(path),
      siteName: siteConfig.shortName,
      locale: 'en_US',
      type,
      images: [
        {
          url: absoluteUrl(image),
          width: 1200,
          height: 630,
          alt: fullTitle,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description,
      images: [absoluteUrl(image)],
    },
    robots: noIndex
      ? {
          index: false,
          follow: false,
          nocache: true,
          googleBot: {
            index: false,
            follow: false,
            'max-image-preview': 'none',
            'max-snippet': 0,
            'max-video-preview': 0,
          },
        }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            'max-image-preview': 'large',
            'max-snippet': -1,
            'max-video-preview': -1,
          },
        },
  };
}

export const defaultMetadata: any = {
  metadataBase: new URL(getSiteUrl()),
  applicationName: siteConfig.shortName,
  title: {
    default: siteConfig.title,
    template: `%s | ${siteConfig.shortName}`,
  },
  description: siteConfig.description,
  keywords: siteConfig.keywords,
  alternates: {
    canonical: '/',
  },
  creator: siteConfig.shortName,
  publisher: siteConfig.shortName,
  category: 'religion',
  classification: 'Catholic religious congregation',
  openGraph: {
    title: siteConfig.title,
    description: siteConfig.description,
    url: getSiteUrl(),
    siteName: siteConfig.shortName,
    locale: 'en_US',
    type: 'website',
    images: [
      {
        url: absoluteUrl(siteConfig.ogImage),
        width: 1200,
        height: 630,
        alt: siteConfig.title,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: siteConfig.title,
    description: siteConfig.description,
    images: [absoluteUrl(siteConfig.ogImage)],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  icons: {
    icon: '/favicon.ico',
    shortcut: '/favicon.ico',
    apple: '/favicon.ico',
  },
  manifest: '/manifest.webmanifest',
};

export const organizationJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ReligiousOrganization',
  name: siteConfig.title,
  alternateName: [siteConfig.shortName, 'Handmaids of the Holy Child Jesus'],
  url: getSiteUrl(),
  logo: absoluteUrl('/hhcj.png'),
  image: absoluteUrl(siteConfig.ogImage),
  description: siteConfig.description,
  email: siteConfig.contact.email,
  telephone: siteConfig.contact.telephone,
  foundingDate: siteConfig.foundingDate,
  founder: {
    '@type': 'Person',
    name: siteConfig.founder,
  },
  address: {
    '@type': 'PostalAddress',
    ...siteConfig.contact.address,
  },
  areaServed: [
    'United States',
    'Texas',
    'Maryland',
    'Florida',
    'Washington, DC',
  ],
  sameAs: [siteConfig.social.facebook],
};

export const websiteJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: siteConfig.title,
  alternateName: siteConfig.shortName,
  url: getSiteUrl(),
  description: siteConfig.description,
  publisher: {
    '@type': 'ReligiousOrganization',
    name: siteConfig.title,
    url: getSiteUrl(),
  },
};
