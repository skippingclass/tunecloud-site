'use client';

import { AudioLines, Check } from 'lucide-react';
import type { Lang } from '@/lib/i18n';
import { InlineDemo } from './InlineDemo';
import type { LightboxMedia } from './MediaLightbox';
import { Reveal } from './Reveal';

interface LyricsShowcaseProps {
  lang: Lang;
  onOpenLightbox: (media: LightboxMedia) => void;
}

export function LyricsShowcase({ lang, onOpenLightbox }: LyricsShowcaseProps) {
  const footnotes =
    lang === 'ru'
      ? [
          'Spicy Lyrics API: послоговой bloom и бэк-вокалы',
          'Точки ожидания на паузах и настройка приоритета сурсов',
          'Локальные .lrc/.txt, теги, lrc.red и LRCLIB с кэшем в PG',
          'Анимированные обложки Apple Music и живой фон Kawarp',
        ]
      : [
          'Spicy Lyrics API: syllable bloom & animated background vocals',
          'Interlude waiting dots & per-user source priority controls',
          'Local .lrc/.txt, tags, lrc.red & LRCLIB cached in PostgreSQL',
          'Apple Music motion artwork & Kawarp flowing ambience',
        ];

  return (
    <section className="lyrics-feature wrap" id="lyrics">
      <Reveal>
        <div className="section-index">
          {lang === 'ru' ? '02 — ПОПАСТЬ В МОМЕНТ' : '02 — TIME-SYNCED LYRICS'}
        </div>
        <div className="feature-heading">
          <h2>
            {lang === 'ru' ? (
              <>
                Не просто слушай.
                <br />
                <span>Знай каждую строчку.</span>
              </>
            ) : (
              <>
                Don&apos;t just listen.
                <br />
                <span>Follow every line.</span>
              </>
            )}
          </h2>
          <p>
            {lang === 'ru'
              ? 'Послоговая синхронизация Spicy Lyrics с анимированными бэк-вокалами, точками на паузах, перемоткой по клику и кэшем, который отдаётся даже в OpenSubsonic-клиенты.'
              : 'Syllable-level Spicy Lyrics sync with animated background vocals, interlude waiting dots, click-to-seek, and PostgreSQL caching shared with OpenSubsonic clients.'}
          </p>
        </div>
      </Reveal>

      <Reveal delay={80}>
        <div className="lyrics-cinema">
          <InlineDemo
            label={
              lang === 'ru'
                ? 'bleood — peeley — демонстрация послоговых текстов Spicy Lyrics и анимированной обложки'
                : 'Synced Spicy Lyrics & animated cover demo: bleood — peeley'
            }
            lang={lang}
            onExpand={() =>
              onOpenLightbox({
                kind: 'video',
                src: '/media/lyrics.mp4',
                poster: '/media/lyrics.webp',
                title: '«peeley» · bleood',
                caption:
                  lang === 'ru'
                    ? 'Послоговая лирика Spicy Lyrics, анимированные бэк-вокалы, живая обложка и переливающийся фон.'
                    : 'Syllable-synced Spicy Lyrics, animated background vocals, motion artwork, and flowing ambience.',
              })
            }
          />
          <div className="cinema-credit">
            <AudioLines size={15} />
            <span>«peeley» · bleood</span>
            <span className="cinema-credit-tag">
              {lang === 'ru' ? 'ЗАПИСАНО В TUNECLOUD' : 'CAPTURED IN TUNECLOUD'}
            </span>
          </div>
        </div>

        <div className="feature-footnotes">
          {footnotes.map((item) => (
            <span key={item}>
              <Check size={14} />
              {item}
            </span>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
