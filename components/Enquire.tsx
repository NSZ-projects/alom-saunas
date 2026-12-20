import { EnquiryForm } from '@/components/EnquiryForm';
import { ENQUIRE, SITE } from '@/content/site';

export const Enquire = () => (
  <section
    className="px-[clamp(24px,5vw,48px)] pt-[clamp(32px,3vw,48px)] pb-[clamp(56px,6.6vw,96px)]"
    id="enquire"
  >
    <div className="shell">
      <div className="auto-grid gap-[clamp(48px,6vw,80px)]" data-reveal>
        <div>
          <p className="eyebrow text-copper">{ENQUIRE.eyebrow}</p>
          <h2 className="mt-6 font-serif text-[clamp(26px,2.4vw,34px)] leading-tight font-normal">
            {ENQUIRE.heading}
          </h2>
          <div className="mt-6 flex max-w-[46ch] flex-col gap-4">
            {ENQUIRE.body.map((paragraph) => (
              <p className="text-ink/70 text-base leading-[1.9]" key={paragraph}>
                {paragraph}
              </p>
            ))}
          </div>

          <div className="mt-8 flex flex-col items-start gap-2 text-[15px]">
            <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
            <a href={SITE.phoneHref}>{SITE.phone}</a>
          </div>
        </div>

        <EnquiryForm />
      </div>
    </div>
  </section>
);
