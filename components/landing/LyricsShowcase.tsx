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
          'Локальные .lrc/.txt и встроенные теги',
          'lrc.red и LRCLIB с кэшем в PostgreSQL',
          'Переход к моменту по клику на строку',
          'Динамические цвета обложки',
        ]
      : [
          'Local .lrc/.txt & embedded tags',
          'lrc.red & LRCLIB cached in PostgreSQL',
          'Click any line to seek instantly',
          'Cover-matched ambient colors',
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
              ? 'Синхронный текст следует за треком в реальном времени. Плавная подсветка, фокус на активной строке и кэш, который отдаётся даже в OpenSubsonic-клиенты.'
              : 'Real-time synchronized scrolling lyrics with active line focus, click-to-seek, and PostgreSQL caching shared with OpenSubsonic clients.'}
          </p>
        </div>
      </Reveal>

      <Reveal delay={80}>
        <div className="lyrics-cinema">
          <InlineDemo
            label={
              lang === 'ru'
                ? 'bleood — bite yoh neck — демонстрация синхронных текстов и анимированной обложки'
                : 'Synced lyrics & animated cover demo: bleood — bite yoh neck'
            }
            lang={lang}
            onExpand={() =>
              onOpenLightbox({
                kind: 'video',
                src: '/media/lyrics.mp4',
                poster: '/media/lyrics.webp',
                title: '«bite yoh neck» · bleood',
                caption:
                  lang === 'ru'
                    ? 'Синхронная лирика, анимированная обложка и живой переливающийся фон.'
                    : 'Real-time synchronized lyrics, animated artwork, and flowing ambient background.',
              })
            }
          />
          <div className="cinema-credit">
            <AudioLines size={15} />
            <span>«bite yoh neck» · bleood</span>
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
