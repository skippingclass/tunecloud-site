'use client';

import { useState } from 'react';
import { Activity, ArrowRight, ArrowUpRight, Layers, Server } from 'lucide-react';
import { GITOPS_URL, INFRA_STEPS, type Lang } from '@/lib/i18n';
import { GitHubIcon } from './Icons';
import { Reveal } from './Reveal';

const STEP_ICONS: Record<string, typeof Layers> = {
  docker: Layers,
  k8s: Server,
  observability: Activity,
};

interface InfrastructurePipelineProps {
  lang: Lang;
}

export function InfrastructurePipeline({ lang }: InfrastructurePipelineProps) {
  const [selected, setSelected] = useState(0);
  const current = INFRA_STEPS[selected];

  return (
    <section className="infrastructure wrap" id="infrastructure">
      <Reveal>
        <div className="section-index">
          {lang === 'ru'
            ? '06 — ИНФРАСТРУКТУРА И GITOPS'
            : '06 — INFRASTRUCTURE & GITOPS'}
        </div>
        <div className="feature-heading">
          <h2>
            {lang === 'ru' ? (
              <>
                За кнопкой Play —
                <br />
                <span>настоящая инженерия.</span>
              </>
            ) : (
              <>
                Engineered for
                <br />
                <span>real-world self-hosting.</span>
              </>
            )}
          </h2>
          <p>
            {lang === 'ru'
              ? 'TuneCloud — это ещё и DevOps-проект с полным циклом доставки: от проверок Rust и PostgreSQL до multi-stage контейнеров, Argo CD и Grafana.'
              : 'TuneCloud ships with a full production DevOps lifecycle: automated Rust & Postgres CI, hardened containers, Argo CD GitOps, and Prometheus observability.'}
          </p>
        </div>
      </Reveal>

      <Reveal delay={80}>
        <div className="infra-track" role="tablist" aria-label="Delivery pipeline stages">
          {INFRA_STEPS.map((item, i) => {
            const Icon = STEP_ICONS[item.id];
            const isSelected = selected === i;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-controls="infra-detail-panel"
                className={`infra-step ${isSelected ? 'is-active' : ''}`}
                onClick={() => setSelected(i)}
              >
                <span className="infra-number">{item.number}</span>
                <span className="infra-icon">
                  {item.id === 'ci' ? <GitHubIcon size={21} /> : <Icon size={21} />}
                </span>
                <h3>{item.title}</h3>
                <p>{item.subtitle[lang]}</p>
                {i < INFRA_STEPS.length - 1 && (
                  <ArrowRight className="infra-arrow" size={16} aria-hidden="true" />
                )}
              </button>
            );
          })}
        </div>

        <div className="infra-detail" id="infra-detail-panel" role="tabpanel">
          <div className="infra-detail-copy">
            <span className="infra-detail-badge">
              {current.number} · {current.title}
            </span>
            <p>{current.summary[lang]}</p>
          </div>
          <div className="infra-detail-tags">
            {current.tags.map((tag) => (
              <span key={tag}>{tag}</span>
            ))}
          </div>
        </div>

        <div className="infra-footer">
          <a className="text-link" href={GITOPS_URL} target="_blank" rel="noreferrer">
            <span>
              {lang === 'ru'
                ? 'Открыть репозиторий TuneCloud-GitOps'
                : 'Inspect TuneCloud-GitOps repository'}
            </span>
            <ArrowUpRight size={15} />
          </a>
        </div>
      </Reveal>
    </section>
  );
}
