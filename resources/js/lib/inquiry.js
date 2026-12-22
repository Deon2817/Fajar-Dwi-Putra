import { isValidEmail } from './utils.js';
import { t } from './i18n.js';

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
    errors.push(t('errors.inquiry.nameMin', { min: INQUIRY_LIMITS.nameMin }));
    fields.name = true;
  }
  if (!isValidEmail(data.email)) {
    errors.push(t('errors.inquiry.invalidEmail'));
    fields.email = true;
  }
  if (!data.service) {
    errors.push(t('errors.inquiry.serviceRequired'));
    fields.service = true;
  }
  if (!data.scope) {
    errors.push(t('errors.inquiry.scopeRequired'));
    fields.scope = true;
  }
  if (data.details.length < INQUIRY_LIMITS.detailsMin) {
    errors.push(t('errors.inquiry.detailsMin', { min: INQUIRY_LIMITS.detailsMin }));
    fields.details = true;
  }
  if (data.details.length > INQUIRY_LIMITS.detailsMax) {
    errors.push(t('errors.inquiry.detailsTooLong', { max: INQUIRY_LIMITS.detailsMax }));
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
  if (!url) throw new Error(t('errors.inquiry.endpointMissing'));
  const doFetch = fetchImpl || globalThis.fetch;
  if (typeof doFetch !== 'function') throw new Error(t('errors.inquiry.fetchUnavailable'));
  const payload = buildInquiryPayload(input, meta);
  const response = await doFetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify(payload),
  });
  if (!response || !response.ok) {
    throw new Error(t('errors.inquiry.httpError', { status: response ? response.status : 'network error' }));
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
