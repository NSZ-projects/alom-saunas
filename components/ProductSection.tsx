import Image from 'next/image';

import { ProductCta } from '@/components/ProductCta';
import { Sigil } from '@/components/Sigil';
import { Product } from '@/content/site';

interface ProductSectionProps {
  /** The lead product carries the section heading above it, so it needs more room. */
  lead?: boolean;
  product: Product;
}

export const ProductSection = ({ lead = false, product }: ProductSectionProps) => {
  const media = (
    <div
      className="frame aspect-[4/5] max-h-[min(760px,85vh)] w-full"
      data-slide={product.imageSide}
    >
      <div className="absolute inset-0 scale-[1.12]" data-parallax>
        <Image
          alt={product.imageAlt}
          className="object-cover"
          fill
          sizes="(max-width: 760px) 100vw, 45vw"
          src={product.image}
        />
      </div>
    </div>
  );

  /* Only the media carries data-slide: below 760px that attribute doubles as the
     ordering hook that hoists the photograph above the copy. */
  const copy = (
    <div data-reveal>
      <div className="flex items-center gap-4">
        <Sigil color={product.accent} name={product.sigil} />
        <span className="font-serif text-[44px] leading-none" style={{ color: product.accent }}>
          {product.numeral}
        </span>
      </div>
      <h3 className="mt-5 font-serif text-[34px] leading-tight font-normal">{product.heading}</h3>
      <div className="mt-5 flex max-w-[46ch] flex-col gap-4">
        {product.body.map((paragraph) => (
          <p className="text-ink/70 text-[15px] leading-[1.9]" key={paragraph}>
            {paragraph}
          </p>
        ))}
      </div>
      <p className="mt-6 max-w-[40ch] font-serif text-[19px] leading-[1.5]">{product.closing}</p>
      <ProductCta accent={product.accent} enquiryLabel={product.enquiryLabel} label={product.cta} />
    </div>
  );

  const Wrapper = lead ? 'div' : 'section';

  return (
    <Wrapper
      className={`relative overflow-hidden ${lead ? '' : 'section-short'}`}
      id={`creation-${product.id}`}
      style={
        lead
          ? undefined
          : { background: product.background, borderTop: `1px solid ${product.borderColor}` }
      }
    >
      {/* Brand sigil as a watermark (guide: 4–12% opacity), on the side away from the photo. */}
      <div
        aria-hidden
        className={`pointer-events-none absolute top-1/2 -translate-y-1/2 opacity-[0.08] max-[760px]:hidden ${
          product.imageSide === 'left' ? '-right-16' : '-left-16'
        }`}
      >
        <Sigil color={product.accent} name={product.sigil} size={420} />
      </div>
      <div className="shell auto-grid relative items-center gap-[clamp(32px,5vw,64px)]">
        {product.imageSide === 'left' ? (
          <>
            {media}
            {copy}
          </>
        ) : (
          <>
            {copy}
            {media}
          </>
        )}
      </div>
    </Wrapper>
  );
};
