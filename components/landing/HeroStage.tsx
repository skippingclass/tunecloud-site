'use client';
/* eslint-disable @next/next/no-img-element */

import { useState, type KeyboardEvent } from 'react';
import {
  ArrowUpRight,
  Disc3,
  Layers,
  ListMusic,
  Maximize2,
  Mic2,
  Play,
  Album,
  Radio,
} from 'lucide-react';
import {
  AUDIO_FORMATS,
  STAGE_VIEWS,
  SUBSONIC_CLIENTS,
  type Lang,
  type StageView,
} from '@/lib/i18n';
import { type TuneCloudTheme } from '@/lib/themes';
import { InlineDemo } from './InlineDemo';
import type { LightboxMedia } from './MediaLightbox';

const VIEW_ICONS: Record<StageView['id'], typeof Disc3> = {
  home: Disc3,
  lyrics: Mic2,
  album: Album,
  albums: Layers,
  queue: ListMusic,
};

interface HeroStageProps {
  lang: Lang;
  theme: TuneCloudTheme;
  onOpenLightbox: (media: LightboxMedia) => void;
}

export function HeroStage({ lang, theme, onOpenLightbox }: HeroStageProps) {
  const [viewIndex, setViewIndex] = useState(0);
  const active = STAGE_VIEWS[viewIndex];

  // Blend active screen ambience when Midnight is selected; otherwise honor chosen theme accent.
  const stageGlowRgb = theme.id === 'oled' ? active.ambientRgb : theme.primaryRgb;

  const handleTabKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      setViewIndex((i) => (i + 1) % STAGE_VIEWS.length);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setViewIndex((i) => (i - 1 + STAGE_VIEWS.length) % STAGE_VIEWS.length);
    }
  };

  const openCurrentInLightbox = () => {
    if (active.isVideo) {
      onOpenLightbox({
        kind: 'video',
        src: '/media/lyrics.mp4',
        poster: '/media/lyrics.webp',
        title: lang === 'ru' ? 'Синхронная лирика — TuneCloud' : 'Time-Synced Lyrics — TuneCloud',
        caption: active.detail[lang],
      });
    } else {
      onOpenLightbox({
        kind: 'image',
        src: active.src,
        title: `TuneCloud · ${active.label[lang]}`,
        caption: active.detail[lang],
      });
    }
  };

  return (
    <section className="hero wrap">
      <div className="hero-topline">
        <span className="eyebrow">
          <span className="status-dot" />
          {lang === 'ru'
            ? 'SELF-HOSTED МУЗЫКАЛЬНЫЙ СЕРВЕР · OPEN SOURCE'
            : 'SELF-HOSTED MUSIC SERVER · OPEN SOURCE'}
        </span>
        <span className="hero-note">
          {lang === 'ru'
            ? 'GPL v3.0 · Без рекламы и телеметрии'
            : 'GPL v3.0 · No ads · No telemetry'}
        </span>
      </div>

      <div className="hero-copy">
        <h1>
          {lang === 'ru' ? (
            <>
              Твоя музыка.
              <br />
              <span>Твои правила.</span>
            </>
          ) : (
            <>
              Your music.
              <br />
              <span>Your rules.</span>
            </>
          )}
        </h1>

        <div className="hero-description">
          <p className="hero-lead">
            {lang === 'ru' ? (
              <>
                Вся твоя аудиоколлекция — в быстром приватном стриминге,
                <br className="desktop-break" /> который принадлежит тебе.
              </>
            ) : (
              <>
                Turn your local audio collection into a fast, private streaming service
                <br className="desktop-break" /> you actually own.
              </>
            )}
          </p>
          <p className="hero-muted">
            {lang === 'ru'
              ? 'TuneCloud (Танклауд) — современный веб-плеер, синхронная лирика, Last.fm, Rust-сканер и полная поддержка OpenSubsonic API на твоём сервере.'
              : 'TuneCloud is a modern React web player with time-synced lyrics, Last.fm scrobbling, Rust-powered scanning, and OpenSubsonic API on your own hardware.'}
          </p>

          <div className="hero-buttons">
            <a className="button button-accent" href="#start">
              <span>{lang === 'ru' ? 'Запустить TuneCloud' : 'Deploy TuneCloud'}</span>
              <ArrowUpRight size={16} />
            </a>
            <a className="button button-ghost" href="#lyrics">
              <Play size={14} fill="currentColor" />
              <span>{lang === 'ru' ? 'Смотреть демо' : 'Watch Demo'}</span>
            </a>
          </div>
        </div>
      </div>

      <div className="stage-wrapper" id="player">
        <div
          className="stage-ambient"
          aria-hidden="true"
          style={{
            background: `radial-gradient(ellipse 68% 58% at 50% 42%, rgb(${stageGlowRgb} / 0.24), transparent 72%)`,
          }}
        />

        <div className="product-stage">
          <div className="stage-top">
            <div className="window-dots" aria-hidden="true">
              <i />
              <i />
              <i />
            </div>

            <span className="stage-address">
              <span className="tiny-dot" />
              <span>
                {lang === 'ru' ? 'tunecloud · личный медиасервер' : 'tunecloud · personal music server'}
              </span>
            </span>

            <div className="stage-top-right">
              <button
                type="button"
                className="stage-expand-btn"
                onClick={openCurrentInLightbox}
                aria-label={lang === 'ru' ? 'Открыть скриншот крупно' : 'Expand preview'}
                title={lang === 'ru' ? 'На весь экран' : 'Expand'}
              >
                <Maximize2 size={13} />
              </button>
            </div>
          </div>

          <div className="stage-screen">
            {active.isVideo ? (
              <div key={active.id} className="stage-media stage-media--enter">
                <InlineDemo
                  label={
                    lang === 'ru'
                      ? 'Демо синхронной лирики Spicy Lyrics: bleood — peeley'
                      : 'Synced Spicy Lyrics demo: bleood — peeley'
                  }
                  lang={lang}
                  onExpand={openCurrentInLightbox}
                />
              </div>
            ) : (
              <button
                type="button"
                key={active.id}
                className="stage-media stage-media--button stage-media--enter"
                onClick={openCurrentInLightbox}
                aria-label={`${active.label[lang]} — ${lang === 'ru' ? 'увеличить' : 'enlarge'}`}
              >
                <img src={active.src} alt={active.caption[lang]} fetchPriority="high" />
                <span className="stage-zoom-pill" aria-hidden="true">
                  <Maximize2 size={12} />
                  {lang === 'ru' ? 'Открыть крупно' : 'View full size'}
                </span>
              </button>
            )}
          </div>

          <div className="stage-bottom">
            <div
              className="stage-tabs"
              role="tablist"
              aria-label="Player preview tabs"
              onKeyDown={handleTabKeyDown}
            >
              {STAGE_VIEWS.map((item, i) => {
                const Icon = VIEW_ICONS[item.id];
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    id={`tab-${item.id}`}
                    aria-selected={i === viewIndex}
                    aria-controls="stage-caption"
                    onClick={() => setViewIndex(i)}
                  >
                    <Icon size={15} />
                    <span>{item.label[lang]}</span>
                  </button>
                );
              })}
            </div>

            <span className="stage-hint">
              <span className="tiny-dot" />
              {lang === 'ru'
                ? `Тема: ${theme.name}`
                : `Theme: ${theme.name}`}
            </span>
          </div>
        </div>
      </div>

      <div
        className="stage-caption"
        role="tabpanel"
        id="stage-caption"
        aria-labelledby={`tab-${active.id}`}
      >
        <strong>{active.caption[lang]}</strong>
        <span>{active.detail[lang]}</span>
      </div>

      <div className="format-strip">
        <div className="format-strip-group">
          <span className="format-strip-label">
            {lang === 'ru' ? 'ПРЯМОЙ БИТРЕЙТ' : 'BIT-PERFECT AUDIO'}
          </span>
          <div className="format-badges">
            {AUDIO_FORMATS.map((fmt) => (
              <span key={fmt}>{fmt}</span>
            ))}
          </div>
        </div>

        <div className="format-strip-clients">
          <Radio size={14} className="format-strip-icon" />
          <span className="format-clients-text">
            {SUBSONIC_CLIENTS.join(' · ')}
          </span>
        </div>
      </div>
    </section>
  );
}
