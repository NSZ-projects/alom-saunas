import { FlameMark } from '@/components/FlameMark';
import { AFTERCARE } from '@/content/site';

export const Aftercare = () => (
  <section className="section-tall bg-ink text-bone" id="aftercare">
    <div className="shell-narrow">
      <p className="eyebrow text-sand flex items-center gap-2.5" data-reveal>
        <FlameMark color="var(--color-ember)" />
        {AFTERCARE.eyebrow}
      </p>

      <h2 className="word-reveal mt-7 max-w-[22ch] font-serif text-[clamp(34px,4.2vw,62px)] leading-[1.3] font-normal">
        {AFTERCARE.heading}
      </h2>

      <div className="auto-grid mt-10 gap-[clamp(36px,5vw,72px)] min-[760px]:mt-14" data-reveal>
        <div className="flex flex-col gap-6">
          {AFTERCARE.columnOne.map((paragraph) => (
            <p className="text-bone/72 text-base leading-[1.95]" key={paragraph}>
              {paragraph}
            </p>
          ))}
        </div>
        <div className="flex flex-col gap-8">
          {AFTERCARE.columnTwo.map((paragraph) => (
            <p className="text-bone/72 text-base leading-[1.95]" key={paragraph}>
              {paragraph}
            </p>
          ))}
          <p className="text-ember font-serif text-[19px]">{AFTERCARE.pullLine}</p>
        </div>
      </div>
    </div>
  </section>
);
