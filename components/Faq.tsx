import { FAQ } from '@/content/site';

export const Faq = () => (
  <section
    className="section bg-linen border-ink/10 border-t pt-[clamp(40px,4.4vw,72px)]"
    id="details"
  >
    {/* Narrower shell than the rest of the page: two columns of answers at this
        measure stay readable, where a 1320px shell would run too long. */}
    <div className="shell-narrow">
      <div data-reveal>
        <p className="eyebrow text-copper">{FAQ.eyebrow}</p>
        <h2 className="display mt-6">{FAQ.heading}</h2>
      </div>

      <dl
        className="mt-10 grid grid-cols-1 gap-x-[clamp(36px,4vw,64px)] gap-y-[clamp(28px,3vw,44px)] min-[760px]:mt-14 min-[760px]:grid-cols-2"
        data-reveal
      >
        {FAQ.items.map(({ answer, question }) => (
          <div key={question}>
            <dt className="font-serif text-[19px] font-normal">{question}</dt>
            <dd className="text-ink/70 mt-3 text-sm leading-[1.85]">{answer}</dd>
          </div>
        ))}
      </dl>
    </div>
  </section>
);
