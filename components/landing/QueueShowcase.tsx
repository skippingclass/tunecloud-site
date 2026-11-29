'use client';
/* eslint-disable @next/next/no-img-element */

import { ArrowUpRight, Heart, ListMusic, Music2 } from 'lucide-react';
import { REPO_URL, type Lang } from '@/lib/i18n';
import { Reveal } from './Reveal';

interface QueueShowcaseProps {
  lang: Lang;
}

export function QueueShowcase({ lang }: QueueShowcaseProps) {
  return (
    <section className="control-feature wrap">
      <Reveal className="control-copy">
        <div className="section-index">
          {lang === 'ru' ? '03 — УПРАВЛЕНИЕ ОЧЕРЕДЬЮ' : '03 — QUEUE & PLAYBACK'}
        </div>
        <h2>
          {lang === 'ru' ? (
            <>
              Хорошая очередь.
              <br />
              <span>Никакого хаоса.</span>
            </>
          ) : (
            <>
              Clean queue.
              <br />
              <span>Zero clutter.</span>
            </>
          )}
        </h2>
        <p>
          {lang === 'ru'
            ? 'Поставь нужное следующим, перетащи лишнее вниз или сохрани поток в плейлист. Очередь и позиция восстанавливаются на твоём устройстве для каждого аккаунта отдельно.'
            : 'Queue tracks next, drag to reorder, or save the active flow into a playlist. Queue state and playback position restore automatically per account.'}
        </p>

        <ul className="clean-list">
          <li>
            <ListMusic size={17} />
            <span>
              {lang === 'ru'
                ? 'Перетаскивание треков и навигация с клавиатуры'
                : 'Drag & drop reordering and keyboard navigation'}
            </span>
          </li>
          <li>
            <Music2 size={17} />
            <span>
              {lang === 'ru'
                ? 'Двойной клик, ПКМ-меню и переход к любому фит-артисту'
                : 'Double-click to play, right-click menu, instant featured artist jump'}
            </span>
          </li>
          <li>
            <Heart size={17} />
            <span>
              {lang === 'ru'
                ? 'Сохранение всей очереди в плейлист за один клик'
                : 'Save the current active queue into a playlist in one click'}
            </span>
          </li>
        </ul>

        <a className="text-link" href={`${REPO_URL}#features`} target="_blank" rel="noreferrer">
          <span>{lang === 'ru' ? 'Все возможности на GitHub' : 'Explore all features on GitHub'}</span>
          <ArrowUpRight size={15} />
        </a>
      </Reveal>

      <Reveal delay={100}>
        <div className="queue-visual">
          <div className="queue-visual-glow" aria-hidden="true" />
          <img
            src="/media/queue-panel.webp"
            alt={lang === 'ru' ? 'Панель очереди TuneCloud' : 'TuneCloud queue panel'}
            loading="lazy"
          />
          <div className="keyboard-note">
            <div className="kbd-group">
              <kbd>Space</kbd>
              <kbd>Ctrl</kbd>
              <kbd>Shift</kbd>
              <kbd>F</kbd>
            </div>
            <span>
              {lang === 'ru' ? 'Меньше кликов. Больше музыки.' : 'Fewer clicks. More music.'}
            </span>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
