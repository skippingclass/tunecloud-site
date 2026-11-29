'use client';

import { useState } from 'react';
import { ArrowUpRight, Check, Copy, Terminal } from 'lucide-react';
import { DOCKER_STEPS, HELM_STEPS, REPO_URL, type Lang } from '@/lib/i18n';
import { Reveal } from './Reveal';

interface QuickstartTerminalProps {
  lang: Lang;
}

function renderCodeLines(code: string) {
  return code.split('\n').map((line, i) => {
    const trimmed = line.trim();
    if (!trimmed) return <span key={i} className="code-line code-line--empty">{' '}</span>;
    if (trimmed.startsWith('#')) {
      return (
        <span key={i} className="code-line code-line--comment">
          {line}
        </span>
      );
    }
    const envMatch = line.match(/^([A-Z0-9_]+)=(.*)$/);
    if (envMatch) {
      return (
        <span key={i} className="code-line">
          <span className="code-key">{envMatch[1]}</span>
          <span className="code-op">=</span>
          <span className="code-val">{envMatch[2]}</span>
        </span>
      );
    }
    return (
      <span key={i} className="code-line">
        <span className="code-prompt">$ </span>
        <span>{line}</span>
      </span>
    );
  });
}

export function QuickstartTerminal({ lang }: QuickstartTerminalProps) {
  const [mode, setMode] = useState<'docker' | 'helm'>('docker');
  const [step, setStep] = useState(0);
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState(false);

  const steps = mode === 'docker' ? DOCKER_STEPS : HELM_STEPS;
  const activeStep = steps[Math.min(step, steps.length - 1)];

  const switchMode = (next: 'docker' | 'helm') => {
    setMode(next);
    setStep(0);
    setCopied(false);
    setCopyError(false);
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(activeStep.code);
      setCopied(true);
      setCopyError(false);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopyError(true);
    }
  };

  return (
    <section className="start-section wrap" id="start">
      <Reveal>
        <div className="section-index">
          {lang === 'ru' ? '07 — БЫСТРЫЙ СТАРТ' : '07 — QUICKSTART SETUP'}
        </div>
        <div className="feature-heading">
          <h2>
            {lang === 'ru' ? (
              <>
                Твой сервер.
                <br />
                <span>Запуск за пару минут.</span>
              </>
            ) : (
              <>
                Your server.
                <br />
                <span>Up in minutes.</span>
              </>
            )}
          </h2>
          <p>
            {lang === 'ru'
              ? 'Для старта достаточно Docker Compose и папки с музыкой. Для кластеров доступны готовые Helm-чарты.'
              : 'All you need is Docker Compose and your music folder — or deploy straight into Kubernetes with Helm.'}
          </p>
        </div>
      </Reveal>

      <Reveal delay={80}>
        <div className="setup-mode-bar" role="tablist" aria-label="Deployment method">
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'docker'}
            onClick={() => switchMode('docker')}
          >
            Docker Compose
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'helm'}
            onClick={() => switchMode('helm')}
          >
            Kubernetes · Helm
          </button>
        </div>

        <div className="setup-grid">
          <div className="setup-steps" role="tablist" aria-label="Setup steps">
            {steps.map((item, i) => (
              <button
                key={`${mode}-${item.name.en}`}
                type="button"
                role="tab"
                aria-selected={step === i}
                aria-controls="setup-code"
                onClick={() => {
                  setStep(i);
                  setCopied(false);
                  setCopyError(false);
                }}
              >
                <span className="setup-step-num">0{i + 1}</span>
                <div>
                  <strong>{item.name[lang]}</strong>
                  <p>{item.text[lang]}</p>
                </div>
                <ArrowUpRight size={16} />
              </button>
            ))}
          </div>

          <div className="terminal-card" id="setup-code" role="tabpanel">
            <div className="terminal-top">
              <span className="terminal-title">
                <Terminal size={14} />
                {mode === 'docker' ? 'DOCKER COMPOSE' : 'HELM / KUBERNETES'}
              </span>
              <button
                type="button"
                className={`terminal-copy ${copied ? 'is-copied' : ''}`}
                onClick={copy}
                aria-label={
                  copied
                    ? lang === 'ru'
                      ? 'Скопировано'
                      : 'Copied'
                    : lang === 'ru'
                      ? 'Скопировать команды'
                      : 'Copy commands'
                }
              >
                {copied ? <Check size={14} /> : <Copy size={14} />}
                <span>
                  {copied
                    ? lang === 'ru'
                      ? 'Скопировано'
                      : 'Copied'
                    : lang === 'ru'
                      ? 'Копировать'
                      : 'Copy'}
                </span>
              </button>
            </div>

            <div className="terminal-content">
              <span className="terminal-label">{activeStep.label[lang]}</span>
              <pre>
                <code>{renderCodeLines(activeStep.code)}</code>
              </pre>
              {copyError && (
                <p role="alert" className="terminal-error">
                  {lang === 'ru'
                    ? 'Не удалось скопировать — выдели команды вручную.'
                    : 'Failed to copy. Please select commands manually.'}
                </p>
              )}
            </div>

            <a href={`${REPO_URL}#quickstart`} target="_blank" rel="noreferrer">
              <span>
                {lang === 'ru'
                  ? 'Полная документация и .env.example'
                  : 'Complete documentation & .env.example'}
              </span>
              <ArrowUpRight size={15} />
            </a>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
