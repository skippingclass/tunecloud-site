'use client';
/* eslint-disable @next/next/no-img-element */

import { useState } from 'react';
import { Radio, Smartphone } from 'lucide-react';
import { SUBSONIC_CLIENTS, type Lang } from '@/lib/i18n';
import { Reveal } from './Reveal';

interface MobileSubsonicProps {
  lang: Lang;
}

export function MobileSubsonic({ lang }: MobileSubsonicProps) {
  const [phone, setPhone] = useState<'namida' | 'web'>('namida');

  return (
    <section className="mobile-feature">
      <div className="wrap mobile-inner">
        <Reveal className="mobile-copy">
          <div className="section-index">
            {lang === 'ru' ? '05 — ЗА ПРЕДЕЛАМИ ДЕСКТОПА' : '05 — BEYOND THE DESKTOP'}
          </div>
          <h2>
            {lang === 'ru' ? (
              <>
                Тот же вайб.
                <br />
                <span>На любом экране.</span>
              </>
            ) : (
              <>
                The same vibe.
                <br />
                <span>On any screen.</span>
              </>
            )}
          </h2>
          <p className="mobile-lead">
            {lang === 'ru'
              ? 'Устанавливай веб-плеер как PWA на iOS и Android — с крупной обложкой, синхронной лирикой и удобным управлением. Или подключай любимый OpenSubsonic-клиент.'
              : 'Install the responsive web player as a PWA on iOS and Android, or connect your favorite desktop and mobile OpenSubsonic app.'}
          </p>

          <div className="phone-tabs" role="group" aria-label="Mobile preview">
            <button
              type="button"
              aria-pressed={phone === 'namida'}
              onClick={() => setPhone('namida')}
            >
              Namida · OpenSubsonic
            </button>
            <button
              type="button"
              aria-pressed={phone === 'web'}
              onClick={() => setPhone('web')}
            >
              {lang === 'ru' ? 'TuneCloud PWA / Web' : 'TuneCloud PWA / Web'}
            </button>
          </div>

          <div className="connection-tags">
            <span>
              <Smartphone size={15} />
              {lang === 'ru' ? 'PWA на iOS и Android' : 'Installable PWA'}
            </span>
            <span>
              <Radio size={15} />
              OpenSubsonic 1.16.1
            </span>
          </div>

          <div className="client-pills">
            {SUBSONIC_CLIENTS.map((client) => (
              <span key={client}>{client}</span>
            ))}
          </div>

          <p className="small-muted">
            {lang === 'ru'
              ? 'Один URL сервера и один аккаунт: общие плейлисты, избранное, портреты артистов и кэш синхронной лирики.'
              : 'One server URL and account: shared playlists, favorites, artist portraits, and cached synced lyrics.'}
          </p>
        </Reveal>

        <Reveal delay={100} className="phone-scene">
          <div className="phone-glow" aria-hidden="true" />
          <div className="phone-frame">
            <img
              key={phone}
              className="phone-screen-enter"
              src={phone === 'namida' ? '/media/namida.webp' : '/media/mobile.webp'}
              alt={
                phone === 'namida'
                  ? lang === 'ru'
                    ? 'Namida — мобильный OpenSubsonic-клиент с коллекцией TuneCloud'
                    : 'Namida mobile Subsonic client connected to TuneCloud'
                  : lang === 'ru'
                    ? 'Мобильный веб-плеер TuneCloud'
                    : 'TuneCloud mobile web player'
              }
              loading="lazy"
            />
          </div>
          <span className="phone-side-label">
            {phone === 'namida'
              ? 'NAMIDA · OPENSUBSONIC CLIENT'
              : 'TUNECLOUD · MOBILE WEB PWA'}
          </span>
        </Reveal>
      </div>
    </section>
  );
}
