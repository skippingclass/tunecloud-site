'use client';

import {
  AudioLines,
  Cpu,
  Disc3,
  Heart,
  Radio,
  Search,
  Users,
} from 'lucide-react';
import { BENTO_CAPABILITIES, type Lang } from '@/lib/i18n';
import { Reveal } from './Reveal';

const CARD_ICONS: Record<string, typeof Search> = {
  lastfm: Radio,
  'rust-scanner': Cpu,
  multidisc: Disc3,
  search: Search,
  history: Heart,
  'pwa-multiuser': Users,
};

interface CapabilitiesBentoProps {
  lang: Lang;
}

export function CapabilitiesBento({ lang }: CapabilitiesBentoProps) {
  return (
    <section className="capabilities wrap">
      <Reveal>
        <div className="section-index">
          {lang === 'ru' ? '04 — ВОЗМОЖНОСТИ' : '04 — CAPABILITIES'}
        </div>
        <div className="feature-heading">
          <h2>
            {lang === 'ru' ? (
              <>
                Всё, что нужно.
                <br />
                <span>Без лишнего шума.</span>
              </>
            ) : (
              <>
                Everything you need.
                <br />
                <span>Nothing in your way.</span>
              </>
            )}
          </h2>
          <p>
            {lang === 'ru'
              ? 'От нативного Rust-сканера и встроенного Last.fm до многодисковых альбомов и PWA — сделано для ежедневного прослушивания.'
              : 'From native Rust fingerprinting and built-in Last.fm scrobbling to multi-disc albums and PWA install — crafted for daily listening.'}
          </p>
        </div>
      </Reveal>

      <div className="bento-grid">
        {BENTO_CAPABILITIES.map((item, idx) => {
          const Icon = CARD_ICONS[item.id] ?? AudioLines;
          return (
            <Reveal
              key={item.id}
              delay={idx * 45}
              className={item.featured ? 'bento-span-2' : undefined}
            >
              <article className={`bento-card ${item.featured ? 'bento-card--featured' : ''}`}>
                <div className="bento-card-top">
                  <span className="bento-icon-wrap">
                    <Icon size={20} strokeWidth={1.7} />
                  </span>
                  {item.eyebrow && (
                    <span className="bento-eyebrow">{item.eyebrow[lang]}</span>
                  )}
                </div>

                <h3>{item.title[lang]}</h3>
                <p>{item.text[lang]}</p>

                {item.chips && (
                  <div className="bento-chips">
                    {item.chips.map((chip) => (
                      <span key={chip}>{chip}</span>
                    ))}
                  </div>
                )}
              </article>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
