import { describe, expect, it } from 'vitest';
import {
  assetUrl,
  escapeHtml,
  formatDate,
  formatDateTime,
  isValidEmail,
  publicAsset,
  sanitizeImageUrl,
} from '../resources/js/lib/utils.js';
import {
  buildInquiryMailto,
  buildInquiryPayload,
  INQUIRY_LIMITS,
  normalizeInquiry,
  submitInquiry,
  validateInquiry,
} from '../resources/js/lib/inquiry.js';
import { absoluteAsset, shareUrl, siteUrl } from '../resources/js/lib/seo.js';

describe('escapeHtml', () => {
  it('escapes HTML special characters', () => {
    expect(escapeHtml(`<script>alert("x" & 'y')</script>`)).toBe(
      '&lt;script&gt;alert(&quot;x&quot; &amp; &#39;y&#39;)&lt;/script&gt;',
    );
  });

  it('handles null and undefined as empty strings', () => {
    expect(escapeHtml(null)).toBe('');
    expect(escapeHtml(undefined)).toBe('');
  });
});

describe('sanitizeImageUrl', () => {
  it('accepts http(s), local paths, and image data URLs', () => {
    expect(sanitizeImageUrl('https://example.com/a.png')).toBe('https://example.com/a.png');
    expect(sanitizeImageUrl('http://example.com/a.png')).toBe('http://example.com/a.png');
    expect(sanitizeImageUrl('/assets/articles/a.svg')).toBe('/assets/articles/a.svg');
    expect(sanitizeImageUrl('./cover.webp')).toBe('./cover.webp');
    expect(sanitizeImageUrl('data:image/png;base64,AAAA')).toBe('data:image/png;base64,AAAA');
    expect(sanitizeImageUrl('data:image/webp;base64,AAAA')).toBe('data:image/webp;base64,AAAA');
  });

  it('rejects script, protocol-relative, and non-image data URLs', () => {
    expect(sanitizeImageUrl('javascript:alert(1)')).toBe('');
    expect(sanitizeImageUrl('data:text/html;base64,AAAA')).toBe('');
    expect(sanitizeImageUrl('//evil.example/a.png')).toBe('');
    expect(sanitizeImageUrl('   ')).toBe('');
    expect(sanitizeImageUrl(null)).toBe('');
  });
});

describe('assetUrl & publicAsset', () => {
  it('prefixes local site paths with the Vite base URL', () => {
    expect(assetUrl('/assets/articles/a.svg')).toBe('/assets/articles/a.svg');
    expect(assetUrl('assets/articles/a.svg')).toBe('/assets/articles/a.svg');
    expect(publicAsset('/assets/articles/a.svg')).toBe('/assets/articles/a.svg');
  });

  it('keeps external URLs and drops unsafe ones', () => {
    expect(publicAsset('https://cdn.example/a.png')).toBe('https://cdn.example/a.png');
    expect(publicAsset('javascript:alert(1)')).toBe('');
    expect(publicAsset('//evil.example/a.png')).toBe('');
  });
});

describe('isValidEmail', () => {
  it('accepts typical addresses and rejects malformed ones', () => {
    expect(isValidEmail('budi@company.co.id')).toBe(true);
    expect(isValidEmail('  budi@company.co.id  ')).toBe(true);
    expect(isValidEmail('budi@company')).toBe(false);
    expect(isValidEmail('budi company@x.id')).toBe(false);
    expect(isValidEmail('')).toBe(false);
  });
});

describe('formatDate & formatDateTime', () => {
  it('formats valid ISO dates and ignores invalid input', () => {
    expect(formatDate('2026-01-05T10:20:30.000Z')).toBe('05 Jan 2026');
    expect(formatDateTime('2026-01-05T10:20:30.000Z')).toMatch(/^05 Jan 2026, \d{2}:\d{2}$/);
    expect(formatDate('not-a-date')).toBe('');
    expect(formatDateTime('')).toBe('');
  });
});

describe('seo URL helpers', () => {
  const base = 'https://deon2817.github.io/Fajar-Dwi-Putra/';

  it('resolves site and hash URLs against the configured site URL', () => {
    expect(siteUrl()).toBe(base);
    expect(siteUrl('og-image.png')).toBe(`${base}og-image.png`);
    expect(shareUrl('/')).toBe(base);
    expect(shareUrl('/articles/abc')).toBe(`${base}#/articles/abc`);
  });

  it('resolves local assets to absolute site URLs regardless of Vite base', () => {
    expect(absoluteAsset('/assets/articles/zero-trust-homelab.svg')).toBe(
      `${base}assets/articles/zero-trust-homelab.svg`,
    );
    expect(absoluteAsset('/Fajar-Dwi-Putra/assets/articles/zero-trust-homelab.svg')).toBe(
      `${base}assets/articles/zero-trust-homelab.svg`,
    );
    expect(absoluteAsset('https://cdn.example.com/a.png')).toBe('https://cdn.example.com/a.png');
    expect(absoluteAsset('data:image/png;base64,AAAA')).toBe('');
    expect(absoluteAsset('//evil.example/a.png')).toBe('');
    expect(absoluteAsset('')).toBe('');
  });
});

describe('inquiry validation', () => {
  const validInput = {
    name: 'Budi Santoso',
    email: 'Budi@Company.co.id',
    service: 'Cybersecurity & SIEM Hardening',
    scope: 'Single Deployment / Audit',
    details: 'We need a Wazuh SIEM rollout across two sites with PRTG alerting and hardening.',
  };

  it('normalizes input fields', () => {
    expect(normalizeInquiry({ name: '  Budi ', email: ' Budi@X.id ', service: ' A ', scope: ' B ', details: ' C ' })).toEqual({
      name: 'Budi',
      email: 'budi@x.id',
      service: 'A',
      scope: 'B',
      details: 'C',
    });
  });

  it('accepts a complete inquiry', () => {
    const result = validateInquiry(validInput);
    expect(result.valid).toBe(true);
    expect(result.errors).toEqual([]);
    expect(result.data.email).toBe('budi@company.co.id');
  });

  it('rejects every missing or invalid field', () => {
    const empty = validateInquiry({});
    expect(empty.valid).toBe(false);
    expect(empty.fields).toEqual({ name: true, email: true, service: true, scope: true, details: true });

    const badEmail = validateInquiry({ ...validInput, email: 'nope' });
    expect(badEmail.valid).toBe(false);
    expect(badEmail.fields.email).toBe(true);

    const shortBrief = validateInquiry({ ...validInput, details: 'too short' });
    expect(shortBrief.valid).toBe(false);
    expect(shortBrief.fields.details).toBe(true);

    const longBrief = validateInquiry({ ...validInput, details: 'x'.repeat(INQUIRY_LIMITS.detailsMax + 1) });
    expect(longBrief.valid).toBe(false);
    expect(longBrief.fields.details).toBe(true);
  });

  it('POSTs the complete inquiry payload to the configured endpoint', async () => {
    const calls = [];
    const fakeFetch = async (url, options) => {
      calls.push({ url, options });
      return { ok: true, status: 200 };
    };
    const payload = await submitInquiry('https://forms.example.test/inquiry', validInput, {
      meta: { submittedAt: '2026-01-01T00:00:00.000Z' },
      fetchImpl: fakeFetch,
    });

    expect(calls).toHaveLength(1);
    expect(calls[0].url).toBe('https://forms.example.test/inquiry');
    expect(calls[0].options.method).toBe('POST');
    expect(calls[0].options.headers['Content-Type']).toBe('application/json');
    expect(JSON.parse(calls[0].options.body)).toMatchObject({
      name: 'Budi Santoso',
      email: 'budi@company.co.id',
      service: 'Cybersecurity & SIEM Hardening',
      scope: 'Single Deployment / Audit',
      details: validInput.details,
      source: 'portfolio-contact-form',
      submittedAt: '2026-01-01T00:00:00.000Z',
    });
    expect(payload.details).toBe(validInput.details);
  });

  it('throws when the endpoint is missing, rejects, or the network fails', async () => {
    await expect(submitInquiry('', validInput, { fetchImpl: async () => ({ ok: true, status: 200 }) })).rejects.toThrow(
      /not configured/i,
    );
    await expect(
      submitInquiry('https://forms.example.test/inquiry', validInput, {
        fetchImpl: async () => ({ ok: false, status: 422 }),
      }),
    ).rejects.toThrow(/HTTP 422/);
    await expect(
      submitInquiry('https://forms.example.test/inquiry', validInput, {
        fetchImpl: async () => {
          throw new Error('offline');
        },
      }),
    ).rejects.toThrow(/offline/);
  });

  it('builds a payload and a complete mailto fallback', () => {
    const payload = buildInquiryPayload(validInput, { submittedAt: '2026-01-01T00:00:00.000Z' });
    expect(payload).toMatchObject({
      name: 'Budi Santoso',
      email: 'budi@company.co.id',
      service: 'Cybersecurity & SIEM Hardening',
      scope: 'Single Deployment / Audit',
      source: 'portfolio-contact-form',
      submittedAt: '2026-01-01T00:00:00.000Z',
    });

    const mailto = buildInquiryMailto('owner@example.com', validInput);
    expect(mailto.startsWith('mailto:owner@example.com?subject=')).toBe(true);
    const decoded = decodeURIComponent(mailto);
    expect(decoded).toContain('Name: Budi Santoso');
    expect(decoded).toContain('Email: budi@company.co.id');
    expect(decoded).toContain('Service interest: Cybersecurity & SIEM Hardening');
    expect(decoded).toContain('Engagement scope: Single Deployment / Audit');
    expect(decoded).toContain(validInput.details);
  });
});
