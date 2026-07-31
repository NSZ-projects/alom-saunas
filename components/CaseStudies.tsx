import Image from 'next/image';

import { CASE_STUDIES } from '@/content/site';

export const CaseStudies = () => (
  <section className="section border-ink/10 border-t" id="work">
    <div className="shell">
      <div data-reveal>
        <p className="eyebrow text-copper">{CASE_STUDIES.eyebrow}</p>
        <h2 className="display mt-6">{CASE_STUDIES.heading}</h2>
        <p className="text-ink/55 mt-5 max-w-[60ch] text-sm leading-[1.8]">{CASE_STUDIES.note}</p>
      </div>

      <div
        className="mt-14 grid [grid-template-columns:repeat(auto-fit,minmax(min(100%,340px),1fr))] gap-[clamp(28px,3.5vw,60px)]"
        data-reveal
      >
        {CASE_STUDIES.items.map((item, index) => (
          <article key={`${item.name}-${index}`}>
            <div className="frame-card bg-ink/6 aspect-[4/3]">
              {item.image && (
                <Image
                  alt={item.imageAlt}
                  className="object-cover"
                  fill
                  sizes="(max-width: 760px) 100vw, 33vw"
                  src={item.image}
                />
              )}
            </div>
            <p className="text-ink/50 mt-6 text-[11px] tracking-[0.2em] uppercase">{item.meta}</p>
            <h3 className="mt-3 font-serif text-[22px] font-normal">{item.name}</h3>
            <p className="text-ink/70 mt-4 text-sm leading-[1.8]">
              <strong className="font-semibold">Brief:</strong> {item.brief}
            </p>
            <p className="text-ink/70 mt-2 text-sm leading-[1.8]">
              <strong className="font-semibold">Materials:</strong> {item.materials}
            </p>
          </article>
        ))}
      </div>
    </div>
  </section>
);
