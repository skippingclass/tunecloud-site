'use client';

import { useEffect, useRef, useState } from 'react';
import { Play, Pause, Maximize2 } from 'lucide-react';
import type { Lang } from '@/lib/i18n';

interface InlineDemoProps {
  label: string;
  lang: Lang;
  onExpand?: () => void;
}

export function InlineDemo({ label, lang, onExpand }: InlineDemoProps) {
  const video = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      video.current?.play().catch(() => {});
    }
  }, []);

  const toggle = () => {
    const el = video.current;
    if (!el) return;
    if (el.paused) el.play().catch(() => {});
    else el.pause();
  };

  return (
    <div className="inline-demo">
      <video
        ref={video}
        src="/media/lyrics.mp4"
        poster="/media/lyrics.webp"
        loop
        muted
        playsInline
        aria-label={label}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onTimeUpdate={() => {
          const el = video.current;
          if (el?.duration) setProgress(el.currentTime / el.duration);
        }}
      />

      <div className="inline-demo-controls">
        <span className="inline-demo-badge">
          <span className="status-dot" />
          {lang === 'ru' ? 'ЗАПИСЬ ИНТЕРФЕЙСА' : 'UI RECORDING'}
        </span>

        <div className="inline-demo-actions">
          <button
            type="button"
            className="inline-demo-btn"
            aria-label={
              playing
                ? lang === 'ru'
                  ? 'Приостановить демо'
                  : 'Pause demo'
                : lang === 'ru'
                  ? 'Воспроизвести демо'
                  : 'Play demo'
            }
            onClick={toggle}
          >
            {playing ? <Pause size={13} /> : <Play size={13} fill="currentColor" />}
            <span>{playing ? (lang === 'ru' ? 'Пауза' : 'Pause') : lang === 'ru' ? 'Смотреть' : 'Play'}</span>
          </button>

          {onExpand && (
            <button
              type="button"
              className="inline-demo-btn inline-demo-btn--icon"
              aria-label={lang === 'ru' ? 'Открыть на весь экран' : 'Open fullscreen preview'}
              title={lang === 'ru' ? 'На весь экран' : 'Fullscreen preview'}
              onClick={onExpand}
            >
              <Maximize2 size={13} />
            </button>
          )}
        </div>
      </div>

      <div className="inline-progress" aria-hidden="true">
        <i style={{ transform: `scaleX(${progress})` }} />
      </div>
    </div>
  );
}
