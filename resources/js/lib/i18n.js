import { translations } from '../../../app/Data/translations.js';
import { portfolio } from '../../../app/Data/portfolio.js';

export const LOCALES = ['en', 'id'];
export const LOCALE_STORAGE_KEY = 'fajar_locale_v1';
const DEFAULT_LOCALE = 'en';
const OG_LOCALES = { en: 'en_US', id: 'id_ID' };

function normalizeLocale(value) {
  const locale = String(value || '').trim().toLowerCase();
  return LOCALES.includes(locale) ? locale : DEFAULT_LOCALE;
}

export function getLocale() {
  try {
    return normalizeLocale(localStorage.getItem(LOCALE_STORAGE_KEY));
  } catch {
    return DEFAULT_LOCALE;
  }
}

function lookup(dictionary, key) {
  return String(key || '')
    .split('.')
    .reduce((node, part) => (node && typeof node === 'object' ? node[part] : undefined), dictionary);
}

function interpolate(template, vars) {
  if (!vars) return template;
  return template.replace(/\{(\w+)\}/g, (match, name) =>
    Object.prototype.hasOwnProperty.call(vars, name) ? String(vars[name]) : match,
  );
}

export function t(key, vars) {
  const locale = getLocale();
  const localized = lookup(translations[locale], key);
  if (typeof localized === 'string') return interpolate(localized, vars);
  const fallback = lookup(translations[DEFAULT_LOCALE], key);
  return typeof fallback === 'string' ? interpolate(fallback, vars) : String(key);
}

export function tList(key) {
  const locale = getLocale();
  for (const candidate of [locale, DEFAULT_LOCALE]) {
    const value = lookup(translations[candidate], key);
    if (Array.isArray(value)) return value;
  }
  return [];
}

export function applyDocumentLocale(locale = getLocale()) {
  const next = normalizeLocale(locale);
  if (typeof document !== 'undefined') {
    document.documentElement.lang = next;
    const meta = document.querySelector('meta[property="og:locale"]');
    if (meta) meta.setAttribute('content', OG_LOCALES[next]);
  }
  return next;
}

export function setLocale(locale) {
  const next = normalizeLocale(locale);
  try {
    localStorage.setItem(LOCALE_STORAGE_KEY, next);
  } catch {
    // Storage can be unavailable; the document still switches for this load.
  }
  applyDocumentLocale(next);
  return next;
}

export function getPortfolio(locale = getLocale()) {
  const next = normalizeLocale(locale);
  return portfolio[next] || portfolio[DEFAULT_LOCALE];
}

export function commentCount(count) {
  const total = Number(count) || 0;
  return t(total === 1 ? 'common.commentOne' : 'common.commentMany', { count: total });
}

export function responseCount(count) {
  const total = Number(count) || 0;
  return t(total === 1 ? 'common.responseOne' : 'common.responseMany', { count: total });
}

export function articleTotal(count) {
  const total = Number(count) || 0;
  return t(total === 1 ? 'common.articleTotalOne' : 'common.articleTotalMany', { count: total });
}
