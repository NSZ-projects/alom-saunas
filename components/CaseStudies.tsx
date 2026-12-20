import Image from 'next/image';

import { ProjectModal } from '@/components/ProjectModal';
import { PROJECTS } from '@/content/projects';
import { CASE_STUDIES } from '@/content/site';

/* auto-fill (not auto-fit) keeps a lone card at one column's width instead of
   stretching it: one column on phones, two on tablets, three on desktop. */
export const CaseStudies = () => (
  <section className="section-short border-ink/10 border-t" id="work">
    <div className="shell">
      <div data-reveal>
        <p className="eyebrow text-copper">{CASE_STUDIES.eyebrow}</p>
        <h2 className="display mt-5">{CASE_STUDIES.heading}</h2>
      </div>

      <ul
        className="mt-10 grid [grid-template-columns:repeat(auto-fill,minmax(min(100%,310px),1fr))] gap-[clamp(20px,2.5vw,32px)]"
        data-reveal
      >
        {PROJECTS.map((project) => (
          <li key={project.slug}>
            <a
              aria-haspopup="dialog"
              className="group text-ink hover:text-ink block"
              href={`#project-${project.slug}`}
            >
              <div className="frame-card bg-ink/6 aspect-[4/3]">
                <Image
                  alt={project.cover.alt}
                  className="object-cover transition-transform duration-[600ms] ease-out group-hover:scale-[1.04]"
                  fill
                  sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 420px"
                  src={project.cover.src}
                />
              </div>
              {project.location && project.year && (
                <p className="text-ink/50 mt-5 text-[11px] tracking-[0.2em] uppercase">
                  {project.location} · {project.year}
                </p>
              )}
              <h3 className="mt-5 font-serif text-[22px] leading-snug font-normal">
                {project.title}
              </h3>
              <p className="text-ink/70 mt-2 text-sm leading-[1.8]">{project.summary}</p>
              <span className="text-copper border-copper mt-4 inline-block border-b pb-1 text-[11px] font-medium tracking-[0.22em] uppercase transition-opacity duration-[300ms] group-hover:opacity-70">
                {CASE_STUDIES.cardCta}
              </span>
            </a>
          </li>
        ))}
      </ul>
    </div>
    <ProjectModal />
  </section>
);
