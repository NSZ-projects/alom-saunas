'use client';

import { useEffect } from 'react';

/** Maximum vertical travel, in px, at the extremes of the viewport. */
const TRAVEL = 28;

const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * Drifts `[data-parallax]` layers against the scroll inside their clipping
 * frame. The layer is pre-scaled to 1.12 so the travel never exposes an edge.
 */
export const useParallax = () => {
  useEffect(() => {
    if (prefersReducedMotion()) return;

    const layers = [...document.querySelectorAll<HTMLElement>('[data-parallax]')];
    if (layers.length === 0) return;

    let frame = 0;

    const paint = () => {
      frame = 0;
      layers.forEach((layer) => {
        const host = layer.parentElement?.getBoundingClientRect();
        if (!host || host.bottom < 0 || host.top > window.innerHeight) return;
        const progress = (host.top + host.height / 2 - window.innerHeight / 2) / window.innerHeight;
        layer.style.transform = `translateY(${(progress * -TRAVEL).toFixed(1)}px) scale(1.12)`;
      });
    };

    const schedule = () => {
      frame ||= requestAnimationFrame(paint);
    };

    paint();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, []);
};
