import Image from 'next/image';

import { CRAFT } from '@/content/site';

export const Craft = () => (
  <section className="section-tall" id="craft">
    <div className="shell auto-grid items-center gap-[clamp(36px,6vw,88px)]">
      <div className="frame aspect-[4/5]" data-slide="left">
        <div className="absolute inset-0 scale-[1.12]" data-parallax>
          <Image
            alt={CRAFT.imageAlt}
            className="object-cover"
            fill
            sizes="(max-width: 760px) 100vw, 45vw"
            src={CRAFT.image}
          />
        </div>
      </div>

      <div data-reveal>
        <p className="eyebrow text-copper">{CRAFT.eyebrow}</p>
        <h2 className="display mt-6">{CRAFT.heading}</h2>

        <div className="mt-7 flex flex-col gap-5">
          {CRAFT.body.map((paragraph) => (
            <p className="text-ink/70 text-base leading-[1.9]" key={paragraph}>
              {paragraph}
            </p>
          ))}
        </div>
      </div>
    </div>
  </section>
);
