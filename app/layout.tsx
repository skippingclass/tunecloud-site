import type { Metadata } from 'next';
import './globals.css';

const SITE_URL = 'https://tunecloud.skippingclass.xyz';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: 'TuneCloud — Self-Hosted Music Streaming Server',
  description:
    'Self-hosted personal music streaming server with modern web player, synchronized lyrics, queue management, and OpenSubsonic API compatibility.',
  icons: { icon: '/favicon.svg' },
  alternates: {
    canonical: '/',
    languages: {
      en: '/?lang=en',
      ru: '/?lang=ru',
      'x-default': '/',
    },
  },
  openGraph: {
    type: 'website',
    url: SITE_URL,
    siteName: 'TuneCloud',
    title: 'TuneCloud — Your music. Your rules.',
    description:
      'Self-hosted personal music streaming. Modern web player, synchronized lyrics, clean queue management, and OpenSubsonic API on your own server.',
    images: [
      {
        url: '/media/home.webp',
        alt: 'TuneCloud Web Player interface',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'TuneCloud — Your music. Your rules.',
    description:
      'Self-hosted personal music streaming server with synchronized lyrics and OpenSubsonic API.',
    images: ['/media/home.webp'],
  },
  verification: {
    google: 'x8PTogTeQUnnt4QYJsp72_bfO-GsYkG-_KXMn36dXdw',
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'TuneCloud',
  alternateName: ['Танклауд', 'TuneCloud Music Server'],
  applicationCategory: 'MultimediaApplication',
  operatingSystem: 'Linux, Windows, macOS, Docker',
  url: `${SITE_URL}/`,
  image: `${SITE_URL}/media/home.webp`,
  description:
    'Self-hosted personal music streaming server with modern web player, synchronized lyrics, clean queue management, and OpenSubsonic API compatibility.',
  offers: {
    '@type': 'Offer',
    price: '0',
    priceCurrency: 'USD',
  },
  sameAs: ['https://github.com/skippingclass/TuneCloud'],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
