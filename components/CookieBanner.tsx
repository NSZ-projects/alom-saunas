'use client';

import { useEffect, useState, useSyncExternalStore } from 'react';

import { useSite } from '@/context/site';
import { COOKIE_BANNER } from '@/content/site';

/** Room the hero leaves for the banner while it is on screen. */
const HERO_PAD = '110px';

const setHeroPad = (value: string) =>
  document.documentElement.style.setProperty('--cookie-pad', value);

const subscribe = (onChange: () => void) => {
  window.addEventListener('storage', onChange);
  return () => window.removeEventListener('storage', onChange);
};

/** A blocked localStorage (private mode, strict settings) counts as "not yet consented". */
const readConsent = () => {
  try {
    return Boolean(localStorage.getItem(COOKIE_BANNER.storageKey));
  } catch {
    return false;
  }
};

/* The server can't know, so it renders nothing and the banner appears on hydration. */
const assumeConsented = () => true;

export const CookieBanner = () => {
  const { openPrivacy } = useSite();
  const consented = useSyncExternalStore(subscribe, readConsent, assumeConsented);
  const [dismissed, setDismissed] = useState(false);

  const visible = !consented && !dismissed;

  useEffect(() => {
    setHeroPad(visible ? HERO_PAD : '0px');
  }, [visible]);

  const accept = () => {
    try {
      localStorage.setItem(COOKIE_BANNER.storageKey, '1');
    } catch {
      // Nothing to persist to — dismissing for this session is the best we can do.
    }
    setDismissed(true);
  };

  if (!visible) return null;

  return (
    <div
      className="bg-ink text-bone fixed inset-x-0 bottom-0 z-[80] flex flex-wrap items-center justify-between gap-4 px-[clamp(20px,4vw,44px)] py-4"
      style={{ boxShadow: '0 -6px 24px rgb(0 0 0 / 0.25)' }}
    >
      <p className="text-bone/72 text-[13px] leading-[1.6]">
        {COOKIE_BANNER.text}{' '}
        <button className="text-ember underline" onClick={openPrivacy} type="button">
          {COOKIE_BANNER.linkLabel}
        </button>
        .
      </p>
      <button
        className="rounded-button bg-copper text-bone hover:bg-copper-dark px-6 py-2.5 text-[11px] font-semibold tracking-[0.22em] uppercase transition-colors duration-[300ms]"
        onClick={accept}
        type="button"
      >
        {COOKIE_BANNER.accept}
      </button>
    </div>
  );
};
