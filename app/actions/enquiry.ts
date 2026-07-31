'use server';

import { ENQUIRE } from '@/content/site';
import {
  EnquiryState,
  formatEnquiry,
  isHoneypotTripped,
  isValidEnquiry,
  parseEnquiry,
} from '@/lib/enquiry';

const SUCCESS: EnquiryState = { message: '', status: 'success' };
const INVALID: EnquiryState = { message: ENQUIRE.errorMessage, status: 'error' };
const FAILED: EnquiryState = {
  message: 'Something went wrong sending your enquiry. Please email us directly.',
  status: 'error',
};

const send = async (subject: string, body: string) => {
  const apiKey = process.env.RESEND_API_KEY;

  // Without a key the site still works end to end; the enquiry is logged rather than lost.
  if (!apiKey) {
    console.info('[enquiry] RESEND_API_KEY not set — enquiry not emailed:\n', body);
    return true;
  }

  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: process.env.ENQUIRY_FROM_EMAIL ?? 'Álom Saunas <onboarding@resend.dev>',
      to: [process.env.ENQUIRY_TO_EMAIL ?? 'hello@alomsaunas.co.uk'],
      subject,
      text: body,
    }),
  });

  if (!response.ok) console.error('[enquiry] Resend rejected the send:', await response.text());

  return response.ok;
};

export const submitEnquiry = async (
  _previous: EnquiryState,
  formData: FormData,
): Promise<EnquiryState> => {
  // A filled decoy field means a bot: answer as though it worked, send nothing.
  if (isHoneypotTripped(formData)) return SUCCESS;

  const enquiry = parseEnquiry(formData);
  if (!isValidEnquiry(enquiry)) return INVALID;

  const subject = enquiry.product
    ? `Enquiry — ${enquiry.product} — ${enquiry.name}`
    : `Enquiry — ${enquiry.name}`;

  return (await send(subject, formatEnquiry(enquiry))) ? SUCCESS : FAILED;
};
