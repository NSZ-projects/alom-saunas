import { ProductSection } from '@/components/ProductSection';
import { CREATIONS_INTRO, PRODUCTS } from '@/content/site';

const RULE_COLORS = [
  'var(--color-copper)',
  'var(--color-terracotta)',
  'var(--color-stone-blue)',
  'var(--color-olive)',
];

const [lead, ...rest] = PRODUCTS;

export const Creations = () => (
  <>
    <section
      className="bg-tint-sauna px-[clamp(24px,5vw,48px)] pt-[clamp(88px,11vh,120px)] pb-[clamp(52px,6vh,76px)]"
      id="creations"
    >
      <div className="shell">
        <div className="flex flex-col items-center text-center" data-reveal>
          <p className="eyebrow text-copper">{CREATIONS_INTRO.eyebrow}</p>
          <h2 className="display mt-6">{CREATIONS_INTRO.heading}</h2>
          <div aria-hidden className="mt-8 flex gap-2.5">
            {RULE_COLORS.map((color) => (
              <span className="h-0.5 w-8" key={color} style={{ background: color }} />
            ))}
          </div>
        </div>

        <div className="mt-16">
          <ProductSection lead product={lead} />
        </div>
      </div>
    </section>

    {rest.map((product) => (
      <ProductSection key={product.id} product={product} />
    ))}
  </>
);
