import { PROCESS } from '@/content/site';

export const Process = () => (
  <section className="section border-ink/10 border-t" id="process">
    <div className="shell">
      <div data-reveal>
        <p className="eyebrow text-copper">{PROCESS.eyebrow}</p>
        <h2 className="display mt-6 max-w-[24ch]">{PROCESS.heading}</h2>
      </div>

      {/* Five steps: one column, then two, then all five in a row once they fit. */}
      <div
        className="mt-14 grid grid-cols-1 gap-[clamp(28px,3vw,44px)] min-[640px]:grid-cols-2 min-[1180px]:grid-cols-5"
        data-reveal
      >
        {PROCESS.steps.map(({ accent, body, closing, name, numeral }) => (
          <div key={numeral} style={{ borderTop: `1px solid ${accent}`, paddingTop: 22 }}>
            <span className="font-serif text-[34px] leading-none" style={{ color: accent }}>
              {numeral}
            </span>
            <h3 className="mt-4 font-serif text-[22px] font-normal">{name}</h3>
            <p className="text-ink/70 mt-3 text-sm leading-[1.85]">{body}</p>
            {closing && <p className="mt-4 font-serif text-[16px] leading-[1.5]">{closing}</p>}
          </div>
        ))}
      </div>
    </div>
  </section>
);
