'use client';

import { useParallax } from '@/hooks/useParallax';
import { useReveal } from '@/hooks/useReveal';
import { useWordReveal } from '@/hooks/useWordReveal';

/**
 * Mounts the page's scroll behaviours once. Keeping them here — driven by data
 * attributes — lets every section stay a server component.
 */
export const ScrollEffects = () => {
  useReveal();
  useParallax();
  useWordReveal();

  return null;
};
