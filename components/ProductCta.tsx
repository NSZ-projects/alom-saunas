'use client';

import { useSite } from '@/context/site';

interface ProductCtaProps {
  accent: string;
  /** Product name written into the enquiry form's placeholder and payload. */
  enquiryLabel: string;
  label: string;
}

export const ProductCta = ({ accent, enquiryLabel, label }: ProductCtaProps) => {
  const { selectProduct } = useSite();

  return (
    <a
      className="mt-8 inline-block border-b pb-1 text-xs font-medium tracking-[0.22em] uppercase transition-opacity duration-[300ms] hover:opacity-70"
      href="#enquire"
      onClick={() => selectProduct(enquiryLabel)}
      style={{ color: accent, borderColor: accent }}
    >
      {label}
    </a>
  );
};
