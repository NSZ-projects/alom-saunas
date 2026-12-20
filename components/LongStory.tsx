import { LONG_STORY } from '@/content/site';

export const LongStory = () => (
  <section className="section bg-birch" id="long-story">
    <div className="shell-narrow">
      <div data-reveal>
        <p className="eyebrow text-copper">{LONG_STORY.eyebrow}</p>
        <h2 className="display mt-6 max-w-[22ch]">{LONG_STORY.heading}</h2>
      </div>

      <div className="auto-grid mt-10 gap-[clamp(36px,5vw,72px)] min-[760px]:mt-14" data-reveal>
        <div className="flex flex-col gap-6">
          {LONG_STORY.columnOne.map((paragraph) => (
            <p className="text-ink/80 text-base leading-[1.95]" key={paragraph}>
              {paragraph}
            </p>
          ))}
        </div>
        <div className="flex flex-col gap-8">
          {LONG_STORY.columnTwo.map((paragraph) => (
            <p className="text-ink/80 text-base leading-[1.95]" key={paragraph}>
              {paragraph}
            </p>
          ))}
          <p className="text-terracotta font-serif text-[19px]">{LONG_STORY.pullLine}</p>
        </div>
      </div>
    </div>
  </section>
);
