import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import type { Enquiry } from './enquiry.ts';
import {
  formatEnquiry,
  isEmail,
  isHoneypotTripped,
  isValidEnquiry,
  parseEnquiry,
} from './enquiry.ts';

const VALID: Enquiry = {
  consent: true,
  email: 'nandor@example.com',
  message: 'A garden sauna for two.',
  name: 'Nandor',
  phone: '',
  postcode: '',
  product: '',
};

const formOf = (entries: Record<string, string>) =>
  Object.entries(entries).reduce((form, [key, value]) => {
    form.append(key, value);
    return form;
  }, new FormData());

describe('enquiry', () => {
  describe('isEmail', () => {
    it('should accept a normal address', () => {
      assert.equal(isEmail('nandor@example.com'), true);
    });

    it('should reject an address with no domain', () => {
      assert.equal(isEmail('nandor@'), false);
    });

    it('should reject an empty string', () => {
      assert.equal(isEmail(''), false);
    });
  });

  describe('isValidEnquiry', () => {
    it('should accept an enquiry with every required field', () => {
      assert.equal(isValidEnquiry(VALID), true);
    });

    it('should reject a missing name', () => {
      assert.equal(isValidEnquiry({ ...VALID, name: '' }), false);
    });

    it('should reject a malformed email', () => {
      assert.equal(isValidEnquiry({ ...VALID, email: 'not-an-email' }), false);
    });

    it('should reject a missing message', () => {
      assert.equal(isValidEnquiry({ ...VALID, message: '' }), false);
    });

    it('should reject withheld consent', () => {
      assert.equal(isValidEnquiry({ ...VALID, consent: false }), false);
    });
  });

  describe('parseEnquiry', () => {
    it('should trim surrounding whitespace', () => {
      assert.equal(parseEnquiry(formOf({ name: '  Nandor  ' })).name, 'Nandor');
    });

    it('should read consent from the checkbox value', () => {
      assert.equal(parseEnquiry(formOf({ consent: 'on' })).consent, true);
    });

    it('should treat an absent checkbox as no consent', () => {
      assert.equal(parseEnquiry(formOf({})).consent, false);
    });

    it('should default absent optional fields to empty strings', () => {
      assert.equal(parseEnquiry(formOf({})).phone, '');
    });
  });

  describe('isHoneypotTripped', () => {
    it('should flag a filled decoy field', () => {
      assert.equal(isHoneypotTripped(formOf({ company: 'Acme' })), true);
    });

    it('should pass an empty decoy field', () => {
      assert.equal(isHoneypotTripped(formOf({ company: '' })), false);
    });

    it('should pass an absent decoy field', () => {
      assert.equal(isHoneypotTripped(formOf({})), false);
    });
  });

  describe('formatEnquiry', () => {
    it('should place the message last', () => {
      assert.ok(formatEnquiry(VALID).endsWith('A garden sauna for two.'));
    });

    it('should mark empty optional fields with a dash', () => {
      assert.ok(formatEnquiry(VALID).includes('Phone: —'));
    });

    it('should include the product when one was selected', () => {
      assert.ok(formatEnquiry({ ...VALID, product: 'Sauna' }).includes('Interested in: Sauna'));
    });
  });
});
