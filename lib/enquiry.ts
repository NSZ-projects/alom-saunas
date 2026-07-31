export type Enquiry = {
  consent: boolean;
  email: string;
  message: string;
  name: string;
  phone: string;
  postcode: string;
  /** Product the visitor clicked through from, if any. */
  product: string;
};

export type EnquiryState = {
  message: string;
  status: 'idle' | 'success' | 'error';
};

export const IDLE_STATE: EnquiryState = { message: '', status: 'idle' };

/** Name of the decoy field bots fill in and people never see. */
export const HONEYPOT_FIELD = 'company';

const text = (formData: FormData, key: string) => String(formData.get(key) ?? '').trim();

export const parseEnquiry = (formData: FormData): Enquiry => ({
  consent: formData.get('consent') === 'on',
  email: text(formData, 'email'),
  message: text(formData, 'message'),
  name: text(formData, 'name'),
  phone: text(formData, 'phone'),
  postcode: text(formData, 'postcode'),
  product: text(formData, 'product'),
});

export const isHoneypotTripped = (formData: FormData) => text(formData, HONEYPOT_FIELD) !== '';

export const isEmail = (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

export const isValidEnquiry = ({ consent, email, message, name }: Enquiry) =>
  name !== '' && isEmail(email) && message !== '' && consent;

export const formatEnquiry = (enquiry: Enquiry) =>
  [
    `Name: ${enquiry.name}`,
    `Email: ${enquiry.email}`,
    `Phone: ${enquiry.phone || '—'}`,
    `Postcode: ${enquiry.postcode || '—'}`,
    `Interested in: ${enquiry.product || '—'}`,
    '',
    enquiry.message,
  ].join('\n');
