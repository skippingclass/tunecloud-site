'use client';

import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Check, Menu, Palette, X } from 'lucide-react';
import { REPO_URL, type Lang } from '@/lib/i18n';
import { TUNECLOUD_THEMES, type TuneCloudTheme } from '@/lib/themes';
import { BrandLogo, GitHubIcon } from './Icons';

interface HeaderProps {
  lang: Lang;
  onSwitchLang: (next: Lang) => void;
  theme: TuneCloudTheme;
  onSelectTheme: (id: string) => void;
}

const SECTION_IDS = ['features', 'player', 'lyrics', 'android', 'infrastructure', 'start', 'faq'];

export function Header({ lang, onSwitchLang, theme, onSelectTheme }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [themeMenuOpen, setThemeMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState<string>('');
  const themeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      setScrollProgress(max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0);

      let current = '';
      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= 160) current = id;
      }
      setActiveSection(current);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!themeMenuOpen) return;
    const onDocClick = (e: MouseEvent) => {
      if (themeRef.current && !themeRef.current.contains(e.target as Node)) {
        setThemeMenuOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setThemeMenuOpen(false);
    };
    document.addEventListener('mousedown', onDocClick);
    window.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDocClick);
      window.removeEventListener('keydown', onKey);
    };
  }, [themeMenuOpen]);

  const navLinks = [
    { id: 'player', name: lang === 'ru' ? 'Плеер' : 'Player', href: '#player' },
    { id: 'features', name: lang === 'ru' ? 'Возможности' : 'Features', href: '#features' },
    { id: 'android', name: 'Android', href: '#android' },
    { id: 'infrastructure', name: 'DevOps', href: '#infrastructure' },
    { id: 'start', name: lang === 'ru' ? 'Запуск' : 'Quickstart', href: '#start' },
    { id: 'faq', name: lang === 'ru' ? 'Вопросы' : 'FAQ', href: '#faq' },
  ];

  return (
    <header className="site-header">
      <div className="scroll-progress" aria-hidden="true">
        <i style={{ transform: `scaleX(${scrollProgress})` }} />
      </div>

      <div className="header-inner">
        <a href="#" aria-label="TuneCloud" className="brand-link">
          <BrandLogo />
        </a>

        <nav className={menuOpen ? 'navigation is-open' : 'navigation'} aria-label="Primary">
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={activeSection === item.id ? 'is-active' : undefined}
              onClick={() => setMenuOpen(false)}
            >
              {item.name}
            </a>
          ))}

          <div className="mobile-drawer-controls">
            <div className="mobile-drawer-row">
              <span className="mobile-drawer-label">
                {lang === 'ru' ? 'Тема TuneCloud' : 'TuneCloud theme'}
              </span>
              <div className="theme-swatches">
                {TUNECLOUD_THEMES.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    className={`theme-dot-btn ${theme.id === item.id ? 'is-active' : ''}`}
                    title={item.name}
                    aria-label={item.name}
                    aria-pressed={theme.id === item.id}
                    onClick={() => onSelectTheme(item.id)}
                  >
                    <span
                      style={{
                        background: `linear-gradient(135deg, ${item.primary}, ${item.secondary})`,
                      }}
                    />
                  </button>
                ))}
              </div>
            </div>

            <div className="mobile-drawer-row">
              <span className="mobile-drawer-label">
                {lang === 'ru' ? 'Язык' : 'Language'}
              </span>
              <div className="lang-switcher">
                <button
                  type="button"
                  className={`lang-btn ${lang === 'en' ? 'is-active' : ''}`}
                  onClick={() => {
                    onSwitchLang('en');
                    setMenuOpen(false);
                  }}
                >
                  EN
                </button>
                <span className="lang-sep">/</span>
                <button
                  type="button"
                  className={`lang-btn ${lang === 'ru' ? 'is-active' : ''}`}
                  onClick={() => {
                    onSwitchLang('ru');
                    setMenuOpen(false);
                  }}
                >
                  RU
                </button>
              </div>
            </div>
          </div>
        </nav>

        <div className="header-actions">
          <div className="theme-picker" ref={themeRef}>
            <button
              type="button"
              className="theme-trigger"
              onClick={() => setThemeMenuOpen((v) => !v)}
              aria-expanded={themeMenuOpen}
              aria-haspopup="menu"
              aria-label={lang === 'ru' ? 'Выбрать тему TuneCloud' : 'Choose TuneCloud theme'}
              title={`${lang === 'ru' ? 'Тема' : 'Theme'}: ${theme.name}`}
            >
              <span
                className="theme-trigger-dot"
                style={{
                  background: `linear-gradient(135deg, ${theme.primary}, ${theme.secondary})`,
                }}
              />
              <Palette size={13} className="theme-trigger-icon" />
            </button>

            {themeMenuOpen && (
              <div className="theme-popover" role="menu">
                <div className="theme-popover-head">
                  <span>{lang === 'ru' ? 'Темы TuneCloud' : 'TuneCloud Themes'}</span>
                  <small>{theme.name}</small>
                </div>
                <div className="theme-popover-list">
                  {TUNECLOUD_THEMES.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      role="menuitemradio"
                      aria-checked={theme.id === item.id}
                      className={`theme-option ${theme.id === item.id ? 'is-selected' : ''}`}
                      onClick={() => {
                        onSelectTheme(item.id);
                        setThemeMenuOpen(false);
                      }}
                    >
                      <span
                        className="theme-option-swatch"
                        style={{
                          background: `linear-gradient(135deg, ${item.primary}, ${item.secondary})`,
                        }}
                      />
                      <span>{item.name}</span>
                      {theme.id === item.id && <Check size={13} className="theme-option-check" />}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="lang-switcher" role="group" aria-label="Language">
            <button
              type="button"
              className={`lang-btn ${lang === 'en' ? 'is-active' : ''}`}
              onClick={() => onSwitchLang('en')}
              aria-label="Switch to English"
              aria-pressed={lang === 'en'}
            >
              EN
            </button>
            <span className="lang-sep">/</span>
            <button
              type="button"
              className={`lang-btn ${lang === 'ru' ? 'is-active' : ''}`}
              onClick={() => onSwitchLang('ru')}
              aria-label="Переключить на русский"
              aria-pressed={lang === 'ru'}
            >
              RU
            </button>
          </div>

          <a className="header-github" href={REPO_URL} target="_blank" rel="noreferrer">
            <GitHubIcon size={15} />
            <span>GitHub</span>
            <ArrowUpRight size={14} />
          </a>

          <button
            type="button"
            className="menu-toggle"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((v) => !v)}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>
    </header>
  );
}
