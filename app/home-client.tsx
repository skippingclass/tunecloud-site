'use client';

import { useEffect, useState } from 'react';
import { FolderOpen, SlidersHorizontal } from 'lucide-react';
import { META_DESCRIPTIONS, META_TITLES, type Lang } from '@/lib/i18n';
import {
  applyThemeTokens,
  DEFAULT_THEME_ID,
  getThemeById,
  THEME_STORAGE_KEY,
} from '@/lib/themes';
import { Header } from '@/components/landing/Header';
import { HeroStage } from '@/components/landing/HeroStage';
import { LyricsShowcase } from '@/components/landing/LyricsShowcase';
import { QueueShowcase } from '@/components/landing/QueueShowcase';
import { CapabilitiesBento } from '@/components/landing/CapabilitiesBento';
import { MobileSubsonic } from '@/components/landing/MobileSubsonic';
import { InfrastructurePipeline } from '@/components/landing/InfrastructurePipeline';
import { QuickstartTerminal } from '@/components/landing/QuickstartTerminal';
import { FaqSection } from '@/components/landing/FaqSection';
import { Footer } from '@/components/landing/Footer';
import { MediaLightbox, type LightboxMedia } from '@/components/landing/MediaLightbox';
import { GitHubIcon } from '@/components/landing/Icons';
import { Reveal } from '@/components/landing/Reveal';

function applyDocumentMeta(next: Lang) {
  document.documentElement.lang = next;
  document.title = META_TITLES[next];
  const desc = document.querySelector('meta[name="description"]');
  if (desc) {
    desc.setAttribute('content', META_DESCRIPTIONS[next]);
  }
}

export default function HomeClient({ initialLang = 'en' }: { initialLang?: Lang }) {
  const [lang, setLang] = useState<Lang>(initialLang);
  const [themeId, setThemeId] = useState<string>(DEFAULT_THEME_ID);
  const [lightbox, setLightbox] = useState<LightboxMedia | null>(null);

  const activeTheme = getThemeById(themeId);

  const switchLang = (next: Lang) => {
    setLang(next);
    if (typeof window !== 'undefined') {
      try {
        localStorage.setItem('tunecloud_lang', next);
      } catch {}
      applyDocumentMeta(next);
    }
  };

  const selectTheme = (nextId: string) => {
    const resolved = getThemeById(nextId);
    setThemeId(resolved.id);
    applyThemeTokens(resolved);
    if (typeof window !== 'undefined') {
      try {
        localStorage.setItem(THEME_STORAGE_KEY, resolved.id);
      } catch {}
    }
  };

  useEffect(() => {
    try {
      const savedTheme = localStorage.getItem(THEME_STORAGE_KEY);
      if (savedTheme) {
        const resolved = getThemeById(savedTheme);
        applyThemeTokens(resolved);
        if (resolved.id !== DEFAULT_THEME_ID) {
          queueMicrotask(() => setThemeId(resolved.id));
        }
      } else {
        applyThemeTokens(getThemeById(DEFAULT_THEME_ID));
      }
    } catch {
      applyThemeTokens(getThemeById(DEFAULT_THEME_ID));
    }

    const params = new URLSearchParams(window.location.search);
    const qLang = params.get('lang');
    if (qLang === 'ru' || qLang === 'en') {
      try {
        localStorage.setItem('tunecloud_lang', qLang);
      } catch {}
      applyDocumentMeta(qLang);
      return;
    }

    try {
      const saved = localStorage.getItem('tunecloud_lang');
      if ((saved === 'ru' || saved === 'en') && saved !== initialLang) {
        queueMicrotask(() => {
          setLang(saved);
          applyDocumentMeta(saved);
        });
        return;
      }
    } catch {}
    applyDocumentMeta(initialLang);
  }, [initialLang]);

  return (
    <div className="site-shell">
      <div className="ambient-backdrop" aria-hidden="true">
        <i />
        <i />
        <i />
        <div className="ambient-veil" />
      </div>

      <a href="#main" className="skip-link">
        {lang === 'ru' ? 'К содержимому' : 'Skip to content'}
      </a>

      <Header
        lang={lang}
        onSwitchLang={switchLang}
        theme={activeTheme}
        onSelectTheme={selectTheme}
      />

      <main id="main">
        <HeroStage
          lang={lang}
          theme={activeTheme}
          onOpenLightbox={setLightbox}
        />

        {/* 01 — WHY TUNECLOUD */}
        <section className="intro wrap" id="features">
          <Reveal>
            <div className="section-index">
              {lang === 'ru' ? '01 — ЗАЧЕМ TUNECLOUD' : '01 — WHY TUNECLOUD'}
            </div>
            <div className="intro-grid">
              <h2>
                {lang === 'ru' ? (
                  <>
                    Коллекция — твоя.
                    <br />
                    <span>Опыт — как надо.</span>
                  </>
                ) : (
                  <>
                    Your library.
                    <br />
                    <span>Built to last.</span>
                  </>
                )}
              </h2>
              <p>
                {lang === 'ru'
                  ? 'Хватит зависеть от стримингов, удаляющих альбомы без предупреждения. TuneCloud превращает локальные файлы в быстрый и красивый персональный стриминг.'
                  : 'Stop relying on commercial streaming services that silently pull albums. TuneCloud turns your local files into a fast, modern personal streaming server.'}
              </p>
            </div>
          </Reveal>

          <div className="principles">
            <Reveal delay={40}>
              <article className="principle-card">
                <span className="principle-icon">
                  <FolderOpen size={20} />
                </span>
                <h3>{lang === 'ru' ? 'Файлы остаются у тебя' : 'Files Stay on Your Hardware'}</h3>
                <p>
                  {lang === 'ru'
                    ? 'Музыка живёт на твоём диске и по умолчанию монтируется в read-only. TuneCloud индексирует коллекцию, не ломая структуру папок.'
                    : 'Your library stays on your storage and mounts read-only by default. TuneCloud indexes metadata without touching your folder layout.'}
                </p>
              </article>
            </Reveal>

            <Reveal delay={90}>
              <article className="principle-card">
                <span className="principle-icon">
                  <SlidersHorizontal size={20} />
                </span>
                <h3>{lang === 'ru' ? 'Контроль в каждом клике' : 'Precision Playback Controls'}</h3>
                <p>
                  {lang === 'ru'
                    ? 'Гибкая очередь, выделение треков через Shift/Ctrl, многодисковые альбомы, редактор тегов и темы оформления под настроение.'
                    : 'Clean queues, Shift/Ctrl batch selection, multi-disc releases, built-in tag editing, and customizable OLED color themes.'}
                </p>
              </article>
            </Reveal>

            <Reveal delay={140}>
              <article className="principle-card">
                <span className="principle-icon">
                  <GitHubIcon size={20} />
                </span>
                <h3>{lang === 'ru' ? 'Открыто по-настоящему' : '100% Free & Open Source'}</h3>
                <p>
                  {lang === 'ru'
                    ? 'Открытый код под GPL v3.0, готовые образы Docker и GitOps-чарты для Kubernetes. Без подписок, рекламы и скрытой телеметрии.'
                    : 'GPL v3.0 open source with ready Docker images and Kubernetes GitOps charts. No subscriptions, no ads, no telemetry.'}
                </p>
              </article>
            </Reveal>
          </div>
        </section>

        <LyricsShowcase lang={lang} onOpenLightbox={setLightbox} />
        <QueueShowcase lang={lang} />
        <CapabilitiesBento lang={lang} />
        <MobileSubsonic lang={lang} />
        <InfrastructurePipeline lang={lang} />
        <QuickstartTerminal lang={lang} />
        <FaqSection lang={lang} />
        <Footer lang={lang} />
      </main>

      <MediaLightbox
        media={lightbox}
        lang={lang}
        onClose={() => setLightbox(null)}
      />
    </div>
  );
}
