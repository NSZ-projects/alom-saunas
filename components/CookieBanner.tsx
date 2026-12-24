'use client';

import { useState, useSyncExternalStore } from 'react';

import { useSite } from '@/context/site';
import { COOKIE_BANNER } from '@/content/site';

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

  const accept = () => {
    try {
      localStorage.setItem(COOKIE_BANNER.storageKey, '1');
    } catch {
      // Nothing to persist to — dismissing for this session is the best we can do.
    }
    setDismissed(true);
  };

  if (!visible) return null;

  /* Overlays the page and never moves it. One compact row keeps the hero's buttons clear on phones. */
  return (
    <div
      className="bg-ink text-bone fixed inset-x-0 bottom-0 z-[80] flex items-center justify-between gap-4 px-[clamp(20px,4vw,44px)] py-4 max-[760px]:py-3"
      style={{ boxShadow: '0 -6px 24px rgb(0 0 0 / 0.25)' }}
    >
      <p className="text-bone/72 text-[13px] leading-[1.6] max-[760px]:text-xs max-[760px]:leading-[1.5]">
        {COOKIE_BANNER.text}{' '}
        <button className="text-ember underline" onClick={openPrivacy} type="button">
          {COOKIE_BANNER.linkLabel}
        </button>
        .
      </p>
      <button
        className="rounded-button bg-copper text-bone hover:bg-copper-dark shrink-0 px-6 py-2.5 text-[11px] font-semibold tracking-[0.22em] uppercase transition-colors duration-[300ms]"
        onClick={accept}
        type="button"
      >
        {COOKIE_BANNER.accept}
      </button>
    </div>
  );
};
