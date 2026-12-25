import Image from 'next/image';

import { TEAM } from '@/content/site';

export const Team = () => (
  <section className="section" id="team">
    <div className="shell-narrow">
      <div data-reveal>
        <p className="eyebrow text-copper">{TEAM.eyebrow}</p>
        <h2 className="display mt-6 max-w-[22ch]">{TEAM.heading}</h2>
      </div>

      <ul className="auto-grid mt-10 gap-[clamp(36px,5vw,72px)] min-[760px]:mt-14" data-reveal>
        {TEAM.members.map(({ bio, id, image, name, role }) => (
          <li key={id}>
            <div className="frame-card bg-birch/60 aspect-[4/5]">
              {image ? (
                <Image
                  alt={`Portrait of ${name}`}
                  className="object-cover"
                  fill
                  sizes="(max-width: 760px) 100vw, 520px"
                  src={image}
                />
              ) : (
                <p className="text-ink/70 absolute inset-0 flex items-center justify-center text-xs tracking-[0.22em] uppercase">
                  {TEAM.photoPlaceholder}
                </p>
              )}
            </div>
            <h3 className="mt-7 font-serif text-[26px] leading-snug font-normal">{name}</h3>
            <p className="text-copper-dark mt-2 text-xs font-medium tracking-[0.22em] uppercase">
              {role}
            </p>
            <p className="text-ink/80 mt-5 text-base leading-[1.9]">{bio}</p>
          </li>
        ))}
      </ul>
    </div>
  </section>
);
