import { EnquiryForm } from '@/components/EnquiryForm';
import { ENQUIRE, SITE } from '@/content/site';

export const Enquire = () => (
  <section
    className="px-[clamp(24px,5vw,48px)] pt-[clamp(44px,5vh,60px)] pb-[clamp(88px,11vh,120px)]"
    id="enquire"
  >
    <div className="shell">
      <div className="flex flex-col items-center text-center" data-reveal>
        <p className="eyebrow text-copper">{ENQUIRE.nationwideEyebrow}</p>
        {/* No measure cap — the line is meant to read as one, and only wraps on
            the narrowest phones, where text-balance splits it evenly. */}
        <p className="mt-5 font-serif text-[clamp(19px,1.8vw,25px)] leading-[1.4] text-balance">
          {ENQUIRE.nationwideLine}
        </p>
      </div>

      <div className="auto-grid mt-16 gap-[clamp(48px,6vw,80px)]" data-reveal>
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

          <div className="mt-8 flex flex-col gap-2 text-[15px]">
            <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
            <a href={SITE.phoneHref}>{SITE.phone}</a>
          </div>
          <p className="text-ink/40 mt-3 text-xs">{SITE.phoneNote}</p>
        </div>

        <EnquiryForm />
      </div>
    </div>
  </section>
);
