'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQ_ITEMS, type Lang } from '@/lib/i18n';
import { Reveal } from './Reveal';

interface FaqSectionProps {
  lang: Lang;
}

export function FaqSection({ lang }: FaqSectionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="faq wrap" id="faq">
      <Reveal>
        <div className="section-index">
          {lang === 'ru' ? '08 — ВОПРОСЫ И ОТВЕТЫ' : '08 — FAQ'}
        </div>
        <h2>{lang === 'ru' ? 'Без загадок.' : 'Questions & Answers.'}</h2>
        <p className="faq-intro">
          {lang === 'ru'
            ? 'Коротко про устройство сервера, аудиоформаты, Subsonic-клиенты и лицензию.'
            : 'Quick answers about hosting, audio quality, Subsonic clients, and licensing.'}
        </p>
      </Reveal>

      <Reveal delay={80} className="faq-list">
        {FAQ_ITEMS.map((item, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div key={item.q.en} className={`faq-item ${isOpen ? 'is-open' : ''}`}>
              <button
                type="button"
                className="faq-trigger"
                aria-expanded={isOpen}
                onClick={() => setOpenIndex(isOpen ? null : idx)}
              >
                <span>{item.q[lang]}</span>
                <ChevronDown size={18} />
              </button>
              <div className="faq-panel" aria-hidden={!isOpen}>
                <div>
                  <p>{item.a[lang]}</p>
                </div>
              </div>
            </div>
          );
        })}
      </Reveal>
    </section>
  );
}
