'use client';

import { ArrowUpRight, Headphones, Server, Smartphone } from 'lucide-react';
import { ANDROID_REPO_URL, GITOPS_URL, REPO_URL, type Lang } from '@/lib/i18n';
import { BrandLogo, GitHubIcon } from './Icons';
import { Reveal } from './Reveal';

interface FooterProps {
  lang: Lang;
}

export function Footer({ lang }: FooterProps) {
  return (
    <>
      <section className="final-cta wrap">
        <Reveal>
          <div className="final-cta-card">
            <div className="final-cta-glow" aria-hidden="true" />
            <span className="eyebrow">
              <Headphones size={14} />
              {lang === 'ru' ? 'ТВОЙ СЕРВЕР — ТВОЙ СТРИМИНГ' : 'SELF-HOSTED · GPL v3.0'}
            </span>
            <h2>
              {lang === 'ru' ? (
                <>
                  Хорошая музыка
                  <br />
                  заслуживает <span>хорошего дома.</span>
                </>
              ) : (
                <>
                  Take control of
                  <br />
                  <span>your music library.</span>
                </>
              )}
            </h2>
            <p>
              {lang === 'ru'
                ? 'Разверни TuneCloud за пару минут и слушай свою коллекцию на своих условиях.'
                : 'Deploy TuneCloud in minutes with Docker Compose or Helm and stream your collection on your terms.'}
            </p>
            <div className="final-cta-actions">
              <a className="button button-accent" href={REPO_URL} target="_blank" rel="noreferrer">
                <GitHubIcon size={16} />
                <span>{lang === 'ru' ? 'Забрать на GitHub' : 'View on GitHub'}</span>
                <ArrowUpRight size={16} />
              </a>
              <a className="button button-ghost" href={ANDROID_REPO_URL} target="_blank" rel="noreferrer">
                <Smartphone size={15} />
                <span>{lang === 'ru' ? 'Android-приложение' : 'Android App'}</span>
                <ArrowUpRight size={16} />
              </a>
              <a className="button button-ghost" href={GITOPS_URL} target="_blank" rel="noreferrer">
                <Server size={15} />
                <span>{lang === 'ru' ? 'GitOps-инфраструктура' : 'GitOps Charts'}</span>
                <ArrowUpRight size={16} />
              </a>
            </div>
          </div>
        </Reveal>
      </section>

      <footer className="site-footer wrap">
        <div className="footer-top">
          <div className="footer-brand-col">
            <a href="#" aria-label="TuneCloud">
              <BrandLogo compact />
            </a>
            <p>{lang === 'ru' ? 'Твоя музыка. Твои правила.' : 'Your music. Your rules.'}</p>
          </div>

          <div className="footer-links">
            <a href={REPO_URL} target="_blank" rel="noreferrer">
              {lang === 'ru' ? 'Исходный код' : 'Source code'} <ArrowUpRight size={13} />
            </a>
            <a href={ANDROID_REPO_URL} target="_blank" rel="noreferrer">
              Android <ArrowUpRight size={13} />
            </a>
            <a href={GITOPS_URL} target="_blank" rel="noreferrer">
              GitOps <ArrowUpRight size={13} />
            </a>
            <a href={`${REPO_URL}/issues`} target="_blank" rel="noreferrer">
              {lang === 'ru' ? 'Идеи и баги' : 'Issues'} <ArrowUpRight size={13} />
            </a>
            <a href={`${REPO_URL}/blob/main/LICENSE`} target="_blank" rel="noreferrer">
              GPL v3.0 <ArrowUpRight size={13} />
            </a>
          </div>
        </div>

        <small>
          {lang === 'ru'
            ? 'Обложки и тексты принадлежат их правообладателям. Интерфейс и демо — TuneCloud.'
            : 'Album artwork and lyrics belong to their respective rights holders. Interface and demos belong to TuneCloud.'}
        </small>
      </footer>
    </>
  );
}
