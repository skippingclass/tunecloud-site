import type { Metadata } from 'next';
import './globals.css';

const SITE_URL = 'https://tunecloud.skippingclass.xyz';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: 'TuneCloud',
  title: 'TuneCloud — Self-Hosted Music Streaming Server',
  description:
    'TuneCloud is a self-hosted personal music streaming server with a React web player, synchronized lyrics, Last.fm scrobbling, Rust scanner, and OpenSubsonic API.',
  keywords: [
    'TuneCloud',
    'Танклауд',
    'self-hosted music server',
    'OpenSubsonic server',
    'Subsonic music streaming',
    'synced lyrics player',
    'Last.fm scrobbler',
    'Docker music server',
  ],
  authors: [{ name: 'skippingclass', url: 'https://github.com/skippingclass' }],
  creator: 'skippingclass',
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
  icons: { icon: '/favicon.svg' },
  alternates: {
    canonical: `${SITE_URL}/`,
    languages: {
      en: `${SITE_URL}/`,
      ru: `${SITE_URL}/?lang=ru`,
      'x-default': `${SITE_URL}/`,
    },
  },
  openGraph: {
    type: 'website',
    url: `${SITE_URL}/`,
    siteName: 'TuneCloud',
    title: 'TuneCloud — Your music. Your rules.',
    description:
      'TuneCloud self-hosted music streaming server. Modern web player, synchronized lyrics, Last.fm scrobbling, Rust scanner, and OpenSubsonic API on your own server.',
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
      'TuneCloud self-hosted music streaming server with synchronized lyrics, Last.fm scrobbling, and OpenSubsonic API.',
    images: ['/media/home.webp'],
  },
  verification: {
    google: 'x8PTogTeQUnnt4QYJsp72_bfO-GsYkG-_KXMn36dXdw',
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      name: 'TuneCloud',
      alternateName: ['Танклауд', 'TuneCloud Music Server'],
      url: `${SITE_URL}/`,
      inLanguage: ['en', 'ru'],
    },
    {
      '@type': 'SoftwareApplication',
      '@id': `${SITE_URL}/#app`,
      name: 'TuneCloud',
      alternateName: ['Танклауд', 'TuneCloud Music Server'],
      applicationCategory: 'MultimediaApplication',
      operatingSystem: 'Linux, Windows, macOS, Docker, Kubernetes',
      url: `${SITE_URL}/`,
      downloadUrl: 'https://github.com/skippingclass/TuneCloud',
      codeRepository: 'https://github.com/skippingclass/TuneCloud',
      image: `${SITE_URL}/media/home.webp`,
      screenshot: [
        `${SITE_URL}/media/home.webp`,
        `${SITE_URL}/media/album.webp`,
        `${SITE_URL}/media/lyrics.webp`,
        `${SITE_URL}/media/queue.webp`,
      ],
      description:
        'TuneCloud is a self-hosted personal music streaming server with a React web player, synchronized lyrics, Last.fm scrobbling, Rust file scanner, and OpenSubsonic API compatibility.',
      featureList: [
        'Bit-perfect audio streaming with dual-deck Web Audio gapless transitions (FLAC, Opus, MP3, M4A, Ogg, WAV, AAC, WMA)',
        'OpenSubsonic 1.16.1 API compatibility (Feishin, Symfonium, Namida, Substreamer)',
        'Syllable-synchronized lyrics with animated background vocals & interlude dots (Spicy Lyrics API, local .lrc, embedded tags, lrc.red, LRCLIB)',
        'Apple Music animated covers & Kawarp WebGL artwork ambience',
        'Built-in Last.fm OAuth scrobbling with PostgreSQL retry queue',
        'Native Rust directory scanner and SHA-256 audio fingerprinting',
        'Multi-disc albums, punctuation-insensitive search, tag editor, playlists, and installable PWA',
      ],
      license: 'https://www.gnu.org/licenses/gpl-3.0.html',
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'USD',
      },
      sameAs: [
        'https://github.com/skippingclass/TuneCloud',
        'https://github.com/skippingclass/TuneCloud-GitOps',
      ],
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="oled">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&family=Plus+Jakarta+Sans:wght@500;600;700;800&display=swap"
        />
      </head>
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
