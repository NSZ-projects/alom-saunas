import { PROCESS } from '@/content/site';

export const Process = () => (
  <section className="section border-ink/10 border-t">
    <div className="shell">
      <div data-reveal>
        <p className="eyebrow text-copper">{PROCESS.eyebrow}</p>
        <h2 className="display mt-6 max-w-[24ch]">{PROCESS.heading}</h2>
      </div>

      <div
        className="mt-14 grid [grid-template-columns:repeat(auto-fit,minmax(min(100%,240px),1fr))] gap-[clamp(32px,4vw,56px)]"
        data-reveal
      >
        {PROCESS.steps.map(({ accent, body, name, numeral }) => (
          <div key={numeral} style={{ borderTop: `1px solid ${accent}`, paddingTop: 22 }}>
            <span className="font-serif text-[34px] leading-none" style={{ color: accent }}>
              {numeral}
            </span>
            <h3 className="mt-4 font-serif text-[22px] font-normal">{name}</h3>
            <p className="text-ink/70 mt-3 text-sm leading-[1.85]">{body}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);
