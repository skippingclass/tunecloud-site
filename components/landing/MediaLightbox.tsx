'use client';
/* eslint-disable @next/next/no-img-element */

import { useEffect } from 'react';
import { X, Disc3, Play } from 'lucide-react';
import type { Lang } from '@/lib/i18n';

export interface LightboxMedia {
  kind: 'image' | 'video';
  src: string;
  poster?: string;
  title: string;
  caption?: string;
}

interface MediaLightboxProps {
  media: LightboxMedia | null;
  lang: Lang;
  onClose: () => void;
}

export function MediaLightbox({ media, lang, onClose }: MediaLightboxProps) {
  useEffect(() => {
    if (!media) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [media, onClose]);

  if (!media) return null;

  return (
    <div
      className="lightbox-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={media.title}
      onClick={onClose}
    >
      <div className="lightbox-dialog" onClick={(e) => e.stopPropagation()}>
        <div className="lightbox-header">
          <span className="lightbox-title">
            {media.kind === 'video' ? <Play size={14} fill="currentColor" /> : <Disc3 size={15} />}
            <span>{media.title}</span>
          </span>
          <button
            type="button"
            className="lightbox-close"
            onClick={onClose}
            aria-label={lang === 'ru' ? 'Закрыть просмотр' : 'Close preview'}
          >
            <X size={18} />
          </button>
        </div>

        <div className="lightbox-body">
          {media.kind === 'video' ? (
            <video
              src={media.src}
              poster={media.poster}
              controls
              autoPlay
              loop
              muted
              playsInline
            />
          ) : (
            <img src={media.src} alt={media.title} />
          )}
        </div>

        {media.caption && <p className="lightbox-caption">{media.caption}</p>}
      </div>
    </div>
  );
}
