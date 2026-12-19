'use client';

import { AlomLogo } from '@/components/AlomLogo';
import { useSite } from '@/context/site';
import { PRIVACY, SITE } from '@/content/site';

export const Footer = () => {
  const { openPrivacy } = useSite();

  return (
    /* Below 760px the link group dissolves (display: contents) so the privacy link
       shares the logo's row and the copyright line takes the full width under them. */
    <footer className="bg-ink text-bone flex flex-wrap items-center justify-between gap-x-6 gap-y-4 px-[clamp(24px,5vw,44px)] py-[30px]">
      <AlomLogo className="w-[108px]" />
      <div className="text-bone/55 flex flex-wrap items-center gap-6 text-[11px] tracking-[0.06em] max-[760px]:contents">
        <button className="text-ember hover:text-bone" onClick={openPrivacy} type="button">
          {PRIVACY.heading}
        </button>
        <span className="max-[760px]:w-full">{SITE.footer}</span>
      </div>
    </footer>
  );
};
