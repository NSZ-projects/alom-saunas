'use client';

import { useEffect } from 'react';

const SELECTOR = '[data-reveal], [data-slide]';

const markShown = (el: Element) => el.setAttribute('data-shown', '');

/** Anything already on the first screen is shown outright — it should never animate in. */
const isAboveFold = (el: Element) => el.getBoundingClientRect().top < window.innerHeight * 0.9;

/**
 * One shared observer for every reveal and slide-in on the page. Elements opt in
 * with a data attribute, so the sections themselves stay server components.
 */
export const useReveal = () => {
  useEffect(() => {
    const elements = [...document.querySelectorAll(SELECTOR)];
    elements.filter(isAboveFold).forEach(markShown);

    const observer = new IntersectionObserver(
      (entries) =>
        entries
          .filter((entry) => entry.isIntersecting)
          .forEach((entry) => {
            markShown(entry.target);
            observer.unobserve(entry.target);
          }),
      { threshold: 0.12 },
    );

    elements.filter((el) => !isAboveFold(el)).forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);
};
