'use client';
/* eslint-disable @next/next/no-img-element */

import { useState } from 'react';
import { ArrowUpRight, Download, Radio, Smartphone, Sparkles } from 'lucide-react';
import { ANDROID_REPO_URL, SUBSONIC_CLIENTS, type Lang } from '@/lib/i18n';
import { GitHubIcon } from './Icons';
import { Reveal } from './Reveal';

interface MobileSubsonicProps {
  lang: Lang;
}

type PhoneTab = 'android' | 'web' | 'namida';

export function MobileSubsonic({ lang }: MobileSubsonicProps) {
  const [phone, setPhone] = useState<PhoneTab>('android');

  const phoneMeta: Record<
    PhoneTab,
    { src: string; alt: Record<Lang, string>; sideLabel: string }
  > = {
    android: {
      src: '/media/android.webp',
      alt: {
        ru: 'Нативное приложение TuneCloud Android (Material 3 Expressive + Media3)',
        en: 'TuneCloud Android native client built with Jetpack Compose, Material 3 Expressive, and Media3',
      },
      sideLabel: 'TUNECLOUD · NATIVE ANDROID APP',
    },
    web: {
      src: '/media/mobile.webp',
      alt: {
        ru: 'Мобильный веб-плеер TuneCloud',
        en: 'TuneCloud mobile web player',
      },
      sideLabel: 'TUNECLOUD · MOBILE WEB PWA',
    },
    namida: {
      src: '/media/namida.webp',
      alt: {
        ru: 'Namida — мобильный OpenSubsonic-клиент с коллекцией TuneCloud',
        en: 'Namida mobile Subsonic client connected to TuneCloud',
      },
      sideLabel: 'NAMIDA · OPENSUBSONIC CLIENT',
    },
  };

  const activePhone = phoneMeta[phone];

  return (
    <section className="mobile-feature" id="android">
      <div className="wrap mobile-inner">
        <Reveal className="mobile-copy">
          <div className="section-index">
            {lang === 'ru' ? '05 — ANDROID И ЗА ПРЕДЕЛАМИ ДЕСКТОПА' : '05 — NATIVE ANDROID & MOBILE'}
          </div>
          <h2>
            {lang === 'ru' ? (
              <>
                Тот же вайб.
                <br />
                <span>Нативно на Android.</span>
              </>
            ) : (
              <>
                The same vibe.
                <br />
                <span>Native on Android.</span>
              </>
            )}
          </h2>
          <p className="mobile-lead">
            {lang === 'ru'
              ? 'Официальное нативное приложение TuneCloud Android на Jetpack Compose, Material 3 Expressive и Media3 — со 120fps послоговой лирикой, анимированными обложками Apple Music, очередью, транскодингом и OTA-обновлениями. А на iOS и десктопе работают PWA и любой OpenSubsonic-клиент.'
              : 'Meet the native TuneCloud Android app built with Jetpack Compose, Material 3 Expressive, and Media3 — featuring 120fps syllable-synced lyrics, Apple Music animated covers, drag-to-reorder queue, live transcoding, and GitHub Releases OTA updates. Plus installable PWA and full OpenSubsonic support.'}
          </p>

          <div className="phone-tabs" role="group" aria-label="Mobile preview">
            <button
              type="button"
              aria-pressed={phone === 'android'}
              onClick={() => setPhone('android')}
            >
              TuneCloud Android
            </button>
            <button
              type="button"
              aria-pressed={phone === 'web'}
              onClick={() => setPhone('web')}
            >
              TuneCloud PWA
            </button>
            <button
              type="button"
              aria-pressed={phone === 'namida'}
              onClick={() => setPhone('namida')}
            >
              Namida · OpenSubsonic
            </button>
          </div>

          <div className="connection-tags">
            <span>
              <Sparkles size={15} />
              {lang === 'ru' ? 'Material 3 Expressive · Media3' : 'Material 3 Expressive · Media3'}
            </span>
            <span>
              <Smartphone size={15} />
              {lang === 'ru' ? '120fps лирика + Live Covers + OTA' : '120fps Lyrics + Motion Covers + OTA'}
            </span>
            <span>
              <Radio size={15} />
              OpenSubsonic 1.16.1
            </span>
          </div>

          <div className="mobile-actions">
            <a
              className="button button-accent"
              href={ANDROID_REPO_URL}
              target="_blank"
              rel="noreferrer"
            >
              <GitHubIcon size={16} />
              <span>{lang === 'ru' ? 'TuneCloud Android на GitHub' : 'TuneCloud Android on GitHub'}</span>
              <ArrowUpRight size={15} />
            </a>
            <a
              className="button button-ghost"
              href={`${ANDROID_REPO_URL}/releases`}
              target="_blank"
              rel="noreferrer"
            >
              <Download size={15} />
              <span>{lang === 'ru' ? 'Релизы и APK' : 'Releases & APK'}</span>
              <ArrowUpRight size={15} />
            </a>
          </div>

          <div className="client-pills">
            {SUBSONIC_CLIENTS.map((client) => (
              <span key={client}>{client}</span>
            ))}
          </div>

          <p className="small-muted">
            {lang === 'ru'
              ? 'Один URL сервера и один аккаунт: общие плейлисты, избранное, портреты артистов, анимированные обложки и кэш синхронной лирики.'
              : 'One server URL and account: shared playlists, favorites, artist portraits, animated covers, and cached synced lyrics.'}
          </p>
        </Reveal>

        <Reveal delay={100} className="phone-scene">
          <div className="phone-glow" aria-hidden="true" />
          <div className="phone-frame">
            {phone === 'android' ? (
              <video
                key="android-video"
                className="phone-screen-enter"
                src="/media/android-demo.mp4"
                poster={activePhone.src}
                aria-label={activePhone.alt[lang]}
                autoPlay
                loop
                muted
                playsInline
              />
            ) : (
              <img
                key={phone}
                className="phone-screen-enter"
                src={activePhone.src}
                alt={activePhone.alt[lang]}
                loading="lazy"
              />
            )}
          </div>
          <span className="phone-side-label">{activePhone.sideLabel}</span>
        </Reveal>
      </div>
    </section>
  );
}
