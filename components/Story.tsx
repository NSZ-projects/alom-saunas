import { FlameMark } from '@/components/FlameMark';
import { STORY } from '@/content/site';

export const Story = () => (
  <section
    className="bg-ink text-bone px-[clamp(24px,5vw,48px)] py-[clamp(56px,5.6vw,84px)]"
    id="story"
  >
    <div className="shell-narrow">
      <p className="eyebrow text-sand flex items-center gap-2.5" data-reveal>
        <FlameMark color="var(--color-ember)" />
        {STORY.eyebrow}
      </p>

      <h2 className="word-reveal mt-7 max-w-[22ch] font-serif text-[clamp(34px,4.2vw,62px)] leading-[1.3] font-normal">
        {STORY.heading}
      </h2>

      <div className="auto-grid mt-10 gap-[clamp(36px,5vw,72px)] min-[760px]:mt-14" data-reveal>
        <div className="flex flex-col gap-6">
          {STORY.columnOne.map((paragraph) => (
            <p className="text-bone/72 text-base leading-[1.95]" key={paragraph}>
              {paragraph}
            </p>
          ))}
        </div>
        <div className="flex flex-col gap-8">
          {STORY.columnTwo.map((paragraph) => (
            <p className="text-bone/72 text-base leading-[1.95]" key={paragraph}>
              {paragraph}
            </p>
          ))}
          <p className="text-ember font-serif text-[19px]">{STORY.pullLine}</p>
        </div>
      </div>
    </div>
  </section>
);
