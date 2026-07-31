import Image from 'next/image';

import { TESTIMONIALS } from '@/content/site';

export const Testimonials = () => (
  <section className="section-tall bg-ink text-bone" id="voices">
    <div className="shell">
      <p className="eyebrow text-ember text-center" data-reveal>
        {TESTIMONIALS.eyebrow}
      </p>

      <div className="auto-grid mt-20 gap-[clamp(36px,5vw,72px)]" data-reveal>
        {TESTIMONIALS.items.map(({ attribution, image, imageAlt, quote }) => (
          <figure key={attribution + quote}>
            <div className="frame-card bg-bone/6 aspect-[16/10]">
              {image && (
                <Image
                  alt={imageAlt}
                  className="object-cover"
                  fill
                  sizes="(max-width: 760px) 100vw, 50vw"
                  src={image}
                />
              )}
            </div>
            <blockquote className="text-bone/85 mt-8 font-serif text-[26px] leading-[1.6]">
              {quote}
            </blockquote>
            <figcaption className="text-bone/50 mt-6 text-xs tracking-[0.22em] uppercase">
              {attribution}
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  </section>
);
