'use client';

import { useEffect } from 'react';

/** Milliseconds each successive word waits before it rises into place. */
const STAGGER = 60;

/**
 * Splits `.word-reveal` headings into per-word spans and staggers them in on
 * scroll. The trailing space stays inside each span (`white-space: pre`) so the
 * heading remains selectable and readable to screen readers as one string.
 */
export const useWordReveal = () => {
  useEffect(() => {
    const headings = [...document.querySelectorAll<HTMLElement>('.word-reveal')];
    if (headings.length === 0) return;

    headings.forEach((heading) => {
      const words = (heading.textContent ?? '').split(' ');
      heading.textContent = '';
      words.forEach((word, index) => {
        const span = document.createElement('span');
        span.textContent = index === words.length - 1 ? word : `${word} `;
        span.style.transitionDelay = `${index * STAGGER}ms`;
        heading.appendChild(span);
      });
    });

    const observer = new IntersectionObserver(
      (entries) =>
        entries
          .filter((entry) => entry.isIntersecting)
          .forEach((entry) => {
            entry.target.setAttribute('data-shown', '');
            observer.unobserve(entry.target);
          }),
      { threshold: 0.3 },
    );

    headings.forEach((heading) => observer.observe(heading));

    return () => observer.disconnect();
  }, []);
};
