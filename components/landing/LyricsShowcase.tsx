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
          'Spicy Lyrics, lrc.red и LRCLIB',
          'Переход к моменту по клику на строку',
          'Динамические цвета и живые обложки',
        ]
      : [
          'Local .lrc/.txt & embedded tags',
          'Spicy Lyrics, lrc.red & LRCLIB',
          'Click any line to seek instantly',
          'Cover-matched colors & motion artwork',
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
              ? 'Послоговая синхронизация текста, перемотка по клику на строку и общий кэш, который работает и в OpenSubsonic-клиентах.'
              : 'Syllable-level synced lyrics, click-to-seek on any line, and a shared cache that works in OpenSubsonic clients too.'}
          </p>
        </div>
      </Reveal>

      <Reveal delay={80}>
        <div className="lyrics-cinema">
          <InlineDemo
            label={
              lang === 'ru'
                ? 'bleood — peeley — демонстрация синхронных текстов'
                : 'Synced lyrics demo: bleood — peeley'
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
                    ? 'Послоговая синхронная лирика и анимированная обложка в плеере TuneCloud.'
                    : 'Syllable-synced lyrics and animated artwork in TuneCloud.',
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
