'use client';

import { useEffect, useRef } from 'react';

import { useSite } from '@/context/site';
import { PRIVACY } from '@/content/site';

const FOCUSABLE = 'a[href], button, input, textarea, [tabindex]:not([tabindex="-1"])';

export const PrivacyModal = () => {
  const { closePrivacy, privacyOpen } = useSite();
  const card = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!privacyOpen) return;

    const previousFocus = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    card.current?.querySelector<HTMLElement>(FOCUSABLE)?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') return closePrivacy();
      if (event.key !== 'Tab') return;

      const items = [...(card.current?.querySelectorAll<HTMLElement>(FOCUSABLE) ?? [])];
      if (items.length === 0) return;

      const [first] = items;
      const last = items[items.length - 1];
      const target = event.shiftKey
        ? document.activeElement === first && last
        : document.activeElement === last && first;

      if (target) {
        event.preventDefault();
        target.focus();
      }
    };

    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
      previousFocus?.focus();
    };
  }, [closePrivacy, privacyOpen]);

  if (!privacyOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[90] flex items-center justify-center bg-[rgb(20_20_20/0.6)] px-6"
      onClick={closePrivacy}
    >
      <div
        aria-labelledby="privacy-heading"
        aria-modal
        className="rounded-card bg-bone relative max-h-[80vh] w-full max-w-[560px] overflow-y-auto px-[clamp(24px,4vw,40px)] py-[clamp(28px,4vw,40px)]"
        onClick={(event) => event.stopPropagation()}
        ref={card}
        role="dialog"
        style={{ boxShadow: '0 30px 80px rgb(0 0 0 / 0.35)' }}
      >
        <button
          aria-label="Close"
          className="text-ink/50 hover:text-ink absolute top-4 right-5 text-2xl leading-none"
          onClick={closePrivacy}
          type="button"
        >
          ×
        </button>
        <h2 className="font-serif text-[clamp(22px,2.2vw,28px)] font-normal" id="privacy-heading">
          {PRIVACY.heading}
        </h2>
        {PRIVACY.body.map((paragraph) => (
          <p className="text-ink/70 mt-5 text-sm leading-[1.8]" key={paragraph}>
            {paragraph}
          </p>
        ))}
      </div>
    </div>
  );
};
