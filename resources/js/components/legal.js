import { escapeHtml } from '../lib/utils.js';
import { getLocale } from '../lib/i18n.js';
import { translations } from '../../../app/Data/translations.js';

export const LEGAL_UPDATED = translations.en.legal.updated;

function currentLegal() {
  const locale = getLocale();
  const localized = translations[locale] && translations[locale].legal;
  const fallback = translations.en.legal;
  if (!localized) return fallback;
  return {
    ...fallback,
    ...localized,
    privacy: { ...fallback.privacy, ...localized.privacy },
    terms: { ...fallback.terms, ...localized.terms },
  };
}

function fillLegalText(value, config, legal) {
  const email = escapeHtml(config.email);
  const vars = {
    name: escapeHtml(config.name),
    location: escapeHtml(config.location),
    email,
    emailLink: `<a href="mailto:${email}" class="text-offwhite hover:text-accent underline underline-offset-4">${email}</a>`,
    endpointNote: config.inquiryEndpoint ? legal.privacy.endpointConfigured : legal.privacy.endpointFallback,
  };
  return String(value).replace(/\{(\w+)\}/g, (match, key) =>
    Object.prototype.hasOwnProperty.call(vars, key) ? vars[key] : match,
  );
}

function renderSections(sections, fill) {
  return sections
    .map((section, index) => {
      const paragraphs = (section.paragraphs || []).map((text) => `<p>${fill(text)}</p>`).join('');
      const bullets = section.bullets
        ? `<ul class="list-disc pl-5 space-y-2 marker:text-accent">${section.bullets.map((item) => `<li>${fill(item)}</li>`).join('')}</ul>`
        : '';
      return `<section class="pt-8 mt-8 border-t border-hairline first:pt-0 first:mt-0 first:border-t-0">
        <h2 class="font-display text-xl sm:text-2xl font-semibold text-offwhite mb-4"><span class="font-mono text-xs sm:text-sm text-accent mr-2">0${index + 1} /</span>${escapeHtml(section.heading)}</h2>
        <div class="space-y-4 text-sm sm:text-base text-muted leading-relaxed">${paragraphs}${bullets}</div>
      </section>`;
    })
    .join('');
}

function renderLegalPage({ copy, legal, config, backHref = '#/' }) {
  const fill = (value) => fillLegalText(value, config, legal);
  return `<section class="min-h-screen">
      <div class="max-w-[900px] mx-auto px-4 sm:px-8 py-12 sm:py-20">
        <a href="${backHref}" class="inline-flex items-center gap-2 font-mono text-xs text-muted hover:text-offwhite transition-colors"><i data-lucide="arrow-left" class="w-3.5 h-3.5"></i> ${escapeHtml(legal.backLabel)}</a>
        <div class="mt-8 pb-8 border-b border-hairline">
          <span class="font-mono text-xs text-accent uppercase tracking-widest block mb-3">${escapeHtml(copy.eyebrow)}</span>
          <h1 class="font-display text-3xl sm:text-5xl font-semibold tracking-tight text-offwhite uppercase">${escapeHtml(copy.title)}</h1>
          <p class="font-mono text-[11px] text-muted mt-4">${escapeHtml(legal.lastUpdated)} ${escapeHtml(legal.updated)} // ${escapeHtml(legal.contact)} <a href="mailto:${escapeHtml(config.email)}" class="text-offwhite hover:text-accent underline underline-offset-4">${escapeHtml(config.email)}</a></p>
          <p class="text-sm sm:text-base text-muted leading-relaxed mt-6">${fill(copy.intro)}</p>
        </div>
        <div class="mt-10">${renderSections(copy.sections, fill)}</div>
      </div>
    </section>`;
}

export function renderPrivacyPage(config) {
  const legal = currentLegal();
  return renderLegalPage({ copy: legal.privacy, legal, config, backHref: '#/' });
}

export function renderTermsPage(config) {
  const legal = currentLegal();
  return renderLegalPage({ copy: legal.terms, legal, config, backHref: '#/' });
}
