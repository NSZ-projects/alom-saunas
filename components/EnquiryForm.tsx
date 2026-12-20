'use client';

import { useActionState } from 'react';

import { submitEnquiry } from '@/app/actions/enquiry';
import { useSite } from '@/context/site';
import { ENQUIRE } from '@/content/site';
import { HONEYPOT_FIELD, IDLE_STATE } from '@/lib/enquiry';

const FIELD_CLASS =
  'w-full border-0 border-b border-ink/30 bg-transparent pb-2.5 text-[15px] outline-none transition-colors focus:border-copper';

const LABEL_CLASS = 'block text-[11px] font-medium uppercase tracking-[0.22em] text-ink/55';

interface FieldProps {
  label: string;
  name: string;
  required?: boolean;
  type?: string;
}

const Field = ({ label, name, required = false, type = 'text' }: FieldProps) => (
  <label className="block">
    <span className={LABEL_CLASS}>
      {label}
      {required && ' *'}
    </span>
    <input
      className={`${FIELD_CLASS} mt-3`}
      id={name}
      name={name}
      required={required}
      type={type}
    />
  </label>
);

export const EnquiryForm = () => {
  const { openPrivacy, selectedProduct } = useSite();
  const [state, formAction, pending] = useActionState(submitEnquiry, IDLE_STATE);

  if (state.status === 'success')
    return (
      <div className="rounded-card border-ink/14 border px-[clamp(28px,5vw,48px)] py-[clamp(40px,8vh,64px)] text-center">
        <p className="font-serif text-[30px]">{ENQUIRE.successHeading}</p>
        <p className="text-ink/70 mt-4 text-sm leading-[1.8]">{ENQUIRE.successBody}</p>
      </div>
    );

  return (
    <form
      action={formAction}
      className="grid [grid-template-columns:repeat(auto-fit,minmax(min(100%,200px),1fr))] gap-x-6 gap-y-[22px]"
      noValidate={false}
    >
      <label aria-hidden className="hp-field">
        Leave this field blank
        <input autoComplete="off" name={HONEYPOT_FIELD} tabIndex={-1} type="text" />
      </label>

      <input name="product" type="hidden" value={selectedProduct} />

      <Field label="Name" name="name" required />
      <Field label="Email" name="email" required type="email" />
      <Field label="Phone" name="phone" type="tel" />
      <Field label="Postcode" name="postcode" />

      <label className="col-span-full block">
        <span className={LABEL_CLASS}>Your project *</span>
        <textarea
          className={`${FIELD_CLASS} mt-3 resize-y`}
          id="message"
          name="message"
          placeholder={
            selectedProduct
              ? `Tell us about the property and the ${selectedProduct.toLowerCase()} you have in mind.`
              : ENQUIRE.placeholder
          }
          required
          rows={3}
        />
      </label>

      <label className="text-ink/70 col-span-full flex items-start gap-3 text-[13px] leading-[1.6]">
        <input className="accent-copper mt-1" name="consent" required type="checkbox" />
        <span>
          {ENQUIRE.consentLabel}{' '}
          <button className="text-copper underline" onClick={openPrivacy} type="button">
            {ENQUIRE.consentLinkLabel}
          </button>
          .
        </span>
      </label>

      {state.status === 'error' && (
        <p className="text-terracotta col-span-full text-[13px]" role="alert">
          {state.message}
        </p>
      )}

      <button
        className="rounded-button bg-copper text-bone hover:bg-ink col-span-full justify-self-start px-9 py-4 text-xs font-medium tracking-[0.24em] uppercase transition-colors duration-[300ms] disabled:opacity-60"
        disabled={pending}
        type="submit"
      >
        {pending ? 'Sending…' : ENQUIRE.submitLabel}
      </button>
    </form>
  );
};
