'use client';

import { AlomLogo } from '@/components/AlomLogo';
import { useSite } from '@/context/site';
import { PRIVACY, SITE } from '@/content/site';

export const Footer = () => {
  const { openPrivacy } = useSite();

  return (
    <footer className="bg-ink text-bone flex flex-wrap items-center justify-between gap-6 px-[clamp(24px,5vw,44px)] py-[30px]">
      <AlomLogo className="w-[108px]" />
      <div className="text-bone/55 flex flex-wrap items-center gap-6 text-[11px] tracking-[0.06em]">
        <button className="text-ember hover:text-bone" onClick={openPrivacy} type="button">
          {PRIVACY.heading}
        </button>
        <span>{SITE.footer}</span>
      </div>
    </footer>
  );
};
