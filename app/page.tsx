import type { Metadata } from 'next';
import HomeClient from './home-client';

type Lang = 'en' | 'ru';

const SITE_URL = 'https://tunecloud.skippingclass.xyz';

function resolveLang(raw?: string | string[]): Lang {
  const value = Array.isArray(raw) ? raw[0] : raw;
  return value === 'ru' ? 'ru' : 'en';
}

export async function generateMetadata({
  searchParams,
}: {
  searchParams: Promise<{ lang?: string | string[] }>;
}): Promise<Metadata> {
  const resolved = await searchParams;
  const lang = resolveLang(resolved?.lang);
  const isRu = lang === 'ru';

  const title = isRu
    ? 'TuneCloud (Танклауд) — твоя музыка. Твои правила.'
    : 'TuneCloud — Self-Hosted Music Streaming Server';
  const description = isRu
    ? 'TuneCloud (Танклауд) — self-hosted музыкальный сервер и стриминг для твоей коллекции. Веб-плеер, синхронная лирика, очередь и OpenSubsonic API.'
    : 'Self-hosted personal music streaming server with modern web player, synchronized lyrics, queue management, and OpenSubsonic API compatibility.';
  const canonicalUrl = isRu ? `${SITE_URL}/?lang=ru` : `${SITE_URL}/`;

  return {
    title,
    description,
    alternates: {
      canonical: canonicalUrl,
      languages: {
        en: `${SITE_URL}/?lang=en`,
        ru: `${SITE_URL}/?lang=ru`,
        'x-default': `${SITE_URL}/`,
      },
    },
    openGraph: {
      type: 'website',
      url: canonicalUrl,
      siteName: 'TuneCloud',
      locale: isRu ? 'ru_RU' : 'en_US',
      title,
      description,
      images: [
        {
          url: '/media/home.webp',
          alt: isRu ? 'Интерфейс веб-плеера TuneCloud (Танклауд)' : 'TuneCloud Web Player interface',
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: ['/media/home.webp'],
    },
  };
}

export default async function HomePage({
  searchParams,
}: {
  searchParams: Promise<{ lang?: string | string[] }>;
}) {
  const resolved = await searchParams;
  const initialLang = resolveLang(resolved?.lang);

  return <HomeClient initialLang={initialLang} />;
}
