import { isValidEmail } from './utils.js';

export const INQUIRY_LIMITS = {
  nameMin: 2,
  detailsMin: 20,
  detailsMax: 4000,
};

export function normalizeInquiry(input = {}) {
  return {
    name: String(input.name || '').trim(),
    email: String(input.email || '').trim().toLowerCase(),
    service: String(input.service || '').trim(),
    scope: String(input.scope || '').trim(),
    details: String(input.details || '').trim(),
  };
}

export function validateInquiry(input) {
  const data = normalizeInquiry(input);
  const errors = [];
  const fields = {};

  if (data.name.length < INQUIRY_LIMITS.nameMin) {
    errors.push(`Please enter your name (at least ${INQUIRY_LIMITS.nameMin} characters).`);
    fields.name = true;
  }
  if (!isValidEmail(data.email)) {
    errors.push('Please enter a valid email address.');
    fields.email = true;
  }
  if (!data.service) {
    errors.push('Please choose a service interest.');
    fields.service = true;
  }
  if (!data.scope) {
    errors.push('Please choose an engagement scope.');
    fields.scope = true;
  }
  if (data.details.length < INQUIRY_LIMITS.detailsMin) {
    errors.push(`Please describe your project brief (at least ${INQUIRY_LIMITS.detailsMin} characters).`);
    fields.details = true;
  }
  if (data.details.length > INQUIRY_LIMITS.detailsMax) {
    errors.push(`Project brief must be ${INQUIRY_LIMITS.detailsMax} characters or fewer.`);
    fields.details = true;
  }

  return { data, errors, fields, valid: errors.length === 0 };
}

export function buildInquiryPayload(input, meta = {}) {
  const data = normalizeInquiry(input);
  return {
    ...data,
    source: meta.source || 'portfolio-contact-form',
    submittedAt: meta.submittedAt || new Date().toISOString(),
  };
}

/**
 * Kirim inquiry ke endpoint form (Formspree/Web3Forms/API sendiri) sebagai JSON.
 * Melempar Error dengan pesan yang dapat ditampilkan bila jaringan gagal atau respons non-2xx.
 */
export async function submitInquiry(endpoint, input, { meta = {}, fetchImpl } = {}) {
  const url = String(endpoint || '').trim();
  if (!url) throw new Error('Inquiry endpoint is not configured.');
  const doFetch = fetchImpl || globalThis.fetch;
  if (typeof doFetch !== 'function') throw new Error('Fetch API is not available in this browser.');
  const payload = buildInquiryPayload(input, meta);
  const response = await doFetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify(payload),
  });
  if (!response || !response.ok) {
    throw new Error(`Form endpoint responded with HTTP ${response ? response.status : 'network error'}.`);
  }
  return payload;
}

export function buildInquiryMailto(recipientEmail, input) {
  const data = normalizeInquiry(input);
  const to = String(recipientEmail || '').trim();
  const subject = `Project inquiry — ${data.service} (${data.scope}) — ${data.name}`;
  const body = [
    `Name: ${data.name}`,
    `Email: ${data.email}`,
    `Service interest: ${data.service}`,
    `Engagement scope: ${data.scope}`,
    '',
    'Project brief & objectives:',
    data.details,
  ].join('\n');
  return `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
