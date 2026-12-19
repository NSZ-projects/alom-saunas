'use client';

import Image from 'next/image';
import { useCallback, useEffect, useRef, useState } from 'react';

import { HERO, HERO_SLIDES } from '@/content/site';

const pad = (n: number) => String(n).padStart(2, '0');

const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export const HeroImmersive = () => {
  const [slide, setSlide] = useState(0);
  const frames = useRef<(HTMLDivElement | null)[]>([]);

  const go = useCallback(
    (next: number) => setSlide((next + HERO_SLIDES.length) % HERO_SLIDES.length),
    [],
  );

  /* Restart the slow push-in from rest whenever a frame comes back up, so every
     slide gets the full drift rather than resuming mid-way. */
  useEffect(() => {
    if (prefersReducedMotion()) return;

    const frame = frames.current[slide];
    if (!frame) return;

    frame.style.transition = 'opacity 2.2s ease';
    frame.style.transform = 'scale(1)';
    const id = requestAnimationFrame(() => {
      frame.style.transition = `opacity 2.2s ease, transform ${HERO.interval + 4}s linear`;
      frame.style.transform = 'scale(1.07)';
    });

    return () => cancelAnimationFrame(id);
  }, [slide]);

  /* The timer is keyed on `slide`, so stepping through manually also resets the dwell. */
  useEffect(() => {
    const timer = setInterval(() => go(slide + 1), HERO.interval * 1000);
    return () => clearInterval(timer);
  }, [go, slide]);

  return (
    <header
      className="bg-ink text-bone relative flex h-[100dvh] flex-col items-center justify-center overflow-hidden px-[clamp(24px,5vw,48px)] text-center"
      style={{ paddingBottom: 'var(--cookie-pad, 0px)' }}
    >
      {HERO_SLIDES.map(({ alt, src }, index) => (
        <div
          className="absolute inset-0"
          key={src}
          ref={(el) => {
            frames.current[index] = el;
          }}
          style={{ opacity: index === slide ? 1 : 0, transition: 'opacity 2.2s ease' }}
        >
          <Image
            alt={alt}
            className="object-cover"
            fill
            priority={index === 0}
            sizes="100vw"
            src={src}
          />
        </div>
      ))}

      {/* Copper haze, centre falloff and vertical scrim — none of them take pointer events */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 mix-blend-soft-light"
        style={{
          background:
            'radial-gradient(120% 70% at 50% 62%, rgb(180 106 76 / 0.55), transparent 62%)',
          animation: 'haze 16s ease-in-out infinite',
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background: 'radial-gradient(60% 55% at 50% 46%, rgb(20 20 20 / 0.42), transparent 68%)',
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, rgb(20 20 20 / 0.58) 0%, rgb(20 20 20 / 0.3) 42%, rgb(20 20 20 / 0.68) 88%, rgb(20 20 20 / 0.4) 100%)',
        }}
      />

      <div
        className="pointer-events-none relative z-10 flex flex-col items-center"
        style={{ animation: 'heroFade 1.4s var(--ease-expo) both' }}
      >
        <p className="eyebrow text-sand mb-7 tracking-[0.38em]">{HERO.eyebrow}</p>
        <h1 className="max-w-[15ch] font-serif text-[clamp(44px,6.4vw,92px)] leading-[1.12] font-normal">
          {HERO.heading}
        </h1>
        <p className="text-bone/72 mt-7 max-w-[44ch] text-base leading-[1.8]">{HERO.body}</p>
        <div className="pointer-events-auto mt-10 flex flex-wrap items-center justify-center gap-4">
          <a className="btn btn-primary" href={HERO.primaryCta.href}>
            {HERO.primaryCta.label}
          </a>
          <a className="btn btn-ghost-light" href={HERO.secondaryCta.href}>
            {HERO.secondaryCta.label}
          </a>
        </div>
      </div>

      <div
        aria-hidden
        className="text-bone/55 pointer-events-none absolute left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-1.5 text-[10px] font-medium tracking-[0.34em] uppercase"
        style={{
          bottom: 'calc(40px + var(--cookie-pad, 0px))',
          animation: 'scrollcue 2.6s ease-in-out infinite',
        }}
      >
        {HERO.scrollCue}
        <span className="text-base leading-none">⌄</span>
      </div>

      <button
        aria-label="Previous image"
        className="text-bone/50 hover:text-bone absolute top-1/2 left-[clamp(12px,2vw,28px)] z-10 -translate-y-1/2 font-serif text-[40px] leading-none transition-opacity duration-[300ms]"
        onClick={() => go(slide - 1)}
        type="button"
      >
        ‹
      </button>
      <button
        aria-label="Next image"
        className="text-bone/50 hover:text-bone absolute top-1/2 right-[clamp(12px,2vw,28px)] z-10 -translate-y-1/2 font-serif text-[40px] leading-none transition-opacity duration-[300ms]"
        onClick={() => go(slide + 1)}
        type="button"
      >
        ›
      </button>

      <div
        className="absolute right-[clamp(20px,4vw,44px)] z-10 flex flex-col items-end gap-1.5"
        style={{ bottom: 'calc(32px + var(--cookie-pad, 0px))' }}
      >
        <p aria-live="polite" className="text-bone/45 text-[11px] font-medium tracking-[0.16em]">
          {pad(slide + 1)} / {pad(HERO_SLIDES.length)}
        </p>
        <p className="text-bone/30 text-[9px] tracking-[0.08em]">
          Photo by{' '}
          <a
            className="hover:text-bone/80 decoration-bone/20 underline underline-offset-2 transition-colors"
            href={`${HERO_SLIDES[slide].credit.href}?utm_source=alom_saunas&utm_medium=referral`}
            rel="noreferrer"
            target="_blank"
          >
            {HERO_SLIDES[slide].credit.name}
          </a>{' '}
          on{' '}
          <a
            className="hover:text-bone/80 decoration-bone/20 underline underline-offset-2 transition-colors"
            href="https://unsplash.com?utm_source=alom_saunas&utm_medium=referral"
            rel="noreferrer"
            target="_blank"
          >
            Unsplash
          </a>
        </p>
      </div>
    </header>
  );
};
