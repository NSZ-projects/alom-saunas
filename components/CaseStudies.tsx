import Image from 'next/image';

import { CASE_STUDIES } from '@/content/site';

const { project } = CASE_STUDIES;

export const CaseStudies = () => (
  <section className="section border-ink/10 border-t" id="work">
    <div className="shell">
      <div data-reveal>
        <p className="eyebrow text-copper">{CASE_STUDIES.eyebrow}</p>
        <h2 className="display mt-6">{CASE_STUDIES.heading}</h2>
      </div>

      <article className="mt-14">
        <div className="auto-grid items-center gap-[clamp(32px,5vw,64px)]">
          <div className="frame aspect-[4/3]" data-reveal>
            <Image
              alt={project.imageAlt}
              className="object-cover"
              fill
              sizes="(max-width: 760px) 100vw, 55vw"
              src={project.image}
            />
          </div>
          <div data-reveal>
            <p className="text-ink/50 text-[11px] tracking-[0.2em] uppercase">{project.meta}</p>
            <h3 className="mt-3 font-serif text-[34px] leading-tight font-normal">
              {project.name}
            </h3>
            <p className="text-ink/70 mt-5 max-w-[46ch] text-[15px] leading-[1.9]">
              <strong className="font-semibold">Brief:</strong> {project.brief}
            </p>
            <p className="text-ink/70 mt-3 max-w-[46ch] text-[15px] leading-[1.9]">
              <strong className="font-semibold">Materials:</strong> {project.materials}
            </p>
          </div>
        </div>

        <ul
          className="mt-[clamp(28px,3.5vw,48px)] grid [grid-template-columns:repeat(auto-fit,minmax(min(100%,220px),1fr))] gap-[clamp(16px,2.5vw,32px)]"
          data-reveal
        >
          {project.gallery.map((item) => (
            <li key={item.image}>
              <div className="frame-card aspect-[4/5]">
                <Image
                  alt={item.imageAlt}
                  className="object-cover"
                  fill
                  sizes="(max-width: 760px) 100vw, 30vw"
                  src={item.image}
                />
              </div>
              <p className="text-ink/50 mt-3 text-[11px] tracking-[0.2em] uppercase">
                {item.caption}
              </p>
            </li>
          ))}
        </ul>
      </article>
    </div>
  </section>
);
