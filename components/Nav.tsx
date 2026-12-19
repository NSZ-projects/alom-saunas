'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';

import { AlomLogo } from '@/components/AlomLogo';
import { NAV_LINKS } from '@/content/site';

/** Scroll distance, in px, at which the nav picks up its glass background. */
const GLASS_AT = 40;

export const Nav = () => {
  const [glass, setGlass] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setGlass(window.scrollY > GLASS_AT);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    const onKeyDown = (event: KeyboardEvent) => event.key === 'Escape' && setMenuOpen(false);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen]);

  return (
    <>
      <nav
        className="text-bone fixed inset-x-0 top-0 z-[60] flex items-center justify-between px-[clamp(20px,4vw,44px)] py-[clamp(10px,1.4vw,14px)] transition-[background,box-shadow] duration-[400ms] max-[760px]:px-4 max-[760px]:py-2.5"
        style={{
          background: glass ? 'rgb(24 24 24 / 0.46)' : 'transparent',
          backdropFilter: glass ? 'blur(7px) saturate(120%)' : 'none',
          WebkitBackdropFilter: glass ? 'blur(7px) saturate(120%)' : 'none',
          boxShadow: glass ? '0 1px 0 rgb(247 245 240 / 0.035)' : 'none',
        }}
      >
        <Link
          aria-label="Álom Saunas — back to top"
          className="block w-[132px] max-[760px]:w-[84px]"
          href="/#top"
        >
          <AlomLogo className="w-full" />
        </Link>

        <div className="flex items-center gap-[clamp(18px,2.4vw,34px)] max-[760px]:hidden">
          {NAV_LINKS.map(({ href, label }) => (
            <Link
              className="text-bone/85 hover:border-ember hover:text-ember border-b border-transparent pb-1 text-[10px] font-medium tracking-[0.26em] uppercase transition-[opacity,color,border-color] duration-[300ms]"
              href={href}
              key={href}
              style={{ textShadow: '0 1px 8px rgb(24 24 24 / 0.45)' }}
            >
              {label}
            </Link>
          ))}
          <Link
            className="rounded-button bg-copper text-bone hover:bg-copper-dark hover:text-bone px-[22px] py-3 text-[10px] font-semibold tracking-[0.22em] uppercase transition-colors duration-[300ms]"
            href="/#enquire"
          >
            Enquire
          </Link>
        </div>

        <button
          aria-controls="mobile-menu"
          aria-expanded={menuOpen}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          className="rounded-button hidden h-9 w-9 flex-col items-center justify-center gap-[5px] max-[760px]:flex"
          onClick={() => setMenuOpen((open) => !open)}
          type="button"
        >
          <span
            className="bg-bone h-[1.5px] w-[18px] transition-transform duration-[250ms]"
            style={{ transform: menuOpen ? 'translateY(6.5px) rotate(45deg)' : undefined }}
          />
          <span
            className="bg-bone h-[1.5px] w-[18px] transition-opacity duration-[200ms]"
            style={{ opacity: menuOpen ? 0 : 1 }}
          />
          <span
            className="bg-bone h-[1.5px] w-[18px] transition-transform duration-[250ms]"
            style={{ transform: menuOpen ? 'translateY(-6.5px) rotate(-45deg)' : undefined }}
          />
        </button>
      </nav>

      {menuOpen && (
        <div
          className="bg-ink/96 fixed inset-0 z-[59] flex flex-col items-center justify-center gap-[30px]"
          id="mobile-menu"
        >
          {NAV_LINKS.map(({ href, label }) => (
            <Link
              className="text-bone hover:text-ember font-serif text-2xl"
              href={href}
              key={href}
              onClick={() => setMenuOpen(false)}
            >
              {label}
            </Link>
          ))}
          <Link
            className="rounded-button bg-copper text-bone hover:bg-copper-dark hover:text-bone px-8 py-4 text-xs font-semibold tracking-[0.22em] uppercase"
            href="/#enquire"
            onClick={() => setMenuOpen(false)}
          >
            Enquire
          </Link>
        </div>
      )}
    </>
  );
};
