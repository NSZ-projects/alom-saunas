'use client';

import Image from 'next/image';
import { useEffect, useRef } from 'react';

import type { GalleryPhoto } from '@/content/projects';

/** Horizontal travel, in px, that counts as a swipe. */
const SWIPE = 50;

interface LightboxProps {
  index: number | null;
  onChange: (index: number | null) => void;
  photos: GalleryPhoto[];
}

/**
 * Full-screen photo viewer, a second modal <dialog> stacked above the project
 * modal: Esc closes only the topmost dialog, and focus goes back to the photo
 * that opened it. Arrow keys and on-screen buttons step through; touch swipes.
 */
export const Lightbox = ({ index, onChange, photos }: LightboxProps) => {
  const dialog = useRef<HTMLDialogElement>(null);
  const swipeFrom = useRef<number | null>(null);
  const open = index !== null;
  const photo = open ? photos[index] : undefined;

  useEffect(() => {
    const element = dialog.current;
    if (!element) return;
    if (open && !element.open) element.showModal();
    if (!open && element.open) element.close();
  }, [open]);

  const step = (by: number) =>
    index !== null && onChange((index + by + photos.length) % photos.length);

  return (
    <dialog
      aria-label="Photo viewer"
      className="lightbox"
      onClose={(event) => event.target === dialog.current && onChange(null)}
      onKeyDown={(event) => {
        if (event.key === 'ArrowRight') step(1);
        if (event.key === 'ArrowLeft') step(-1);
      }}
      onPointerDown={(event) => {
        swipeFrom.current = event.clientX;
      }}
      onPointerUp={(event) => {
        if (swipeFrom.current === null) return;
        const travel = event.clientX - swipeFrom.current;
        swipeFrom.current = null;
        if (Math.abs(travel) >= SWIPE) step(travel < 0 ? 1 : -1);
      }}
      ref={dialog}
    >
      {photo && (
        <div className="flex h-full flex-col">
          <div className="text-bone/70 flex items-center justify-between px-5 py-4 text-[11px] tracking-[0.2em] uppercase">
            <span aria-live="polite">
              {index! + 1} / {photos.length}
            </span>
            <button
              aria-label="Close photo"
              className="text-bone hover:text-ember flex h-10 w-10 items-center justify-center text-3xl leading-none transition-colors"
              onClick={() => onChange(null)}
              type="button"
            >
              ×
            </button>
          </div>

          <div className="relative min-h-0 flex-1 touch-pan-y select-none">
            <Image
              alt={photo.alt}
              className="object-contain"
              draggable={false}
              fill
              key={photo.src}
              sizes="100vw"
              src={photo.src}
            />
            <button
              aria-label="Previous photo"
              className="lightbox-nav left-3"
              onClick={() => step(-1)}
              type="button"
            >
              ‹
            </button>
            <button
              aria-label="Next photo"
              className="lightbox-nav right-3"
              onClick={() => step(1)}
              type="button"
            >
              ›
            </button>
          </div>

          <div className="min-h-[84px] px-5 py-4 text-center">
            <p className="text-bone/70 text-[11px] tracking-[0.2em] uppercase">{photo.caption}</p>
            <p className="text-bone/85 mt-1.5 text-sm leading-[1.6]">{photo.description}</p>
          </div>
        </div>
      )}
    </dialog>
  );
};
