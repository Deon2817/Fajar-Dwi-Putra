import { beforeEach, describe, expect, it } from 'vitest';
import { translations } from '../app/Data/translations.js';
import { portfolio } from '../app/Data/portfolio.js';
import {
  articleTotal,
  commentCount,
  getLocale,
  getPortfolio,
  LOCALE_STORAGE_KEY,
  responseCount,
  setLocale,
  t,
  tList,
} from '../resources/js/lib/i18n.js';

function shape(value) {
  if (Array.isArray(value)) return { type: 'array', items: value.map(shape) };
  if (value && typeof value === 'object') {
    const out = {};
    for (const key of Object.keys(value).sort()) out[key] = shape(value[key]);
    return { type: 'object', keys: out };
  }
  return typeof value;
}

function ensureOgLocaleMeta() {
  let meta = document.querySelector('meta[property="og:locale"]');
  if (!meta) {
    meta = document.createElement('meta');
    meta.setAttribute('property', 'og:locale');
    meta.setAttribute('content', 'en_US');
    document.head.appendChild(meta);
  }
  return meta;
}

beforeEach(() => {
  localStorage.clear();
  document.documentElement.lang = '';
});

describe('locale state', () => {
  it('defaults to English and falls back when stored value is invalid', () => {
    expect(getLocale()).toBe('en');
    localStorage.setItem(LOCALE_STORAGE_KEY, 'id');
    expect(getLocale()).toBe('id');
    localStorage.setItem(LOCALE_STORAGE_KEY, 'fr');
    expect(getLocale()).toBe('en');
  });

  it('persists the selected locale and updates document lang and og:locale', () => {
    const meta = ensureOgLocaleMeta();
    expect(setLocale('id')).toBe('id');
    expect(localStorage.getItem(LOCALE_STORAGE_KEY)).toBe('id');
    expect(document.documentElement.lang).toBe('id');
    expect(meta.getAttribute('content')).toBe('id_ID');

    expect(setLocale('en')).toBe('en');
    expect(document.documentElement.lang).toBe('en');
    expect(meta.getAttribute('content')).toBe('en_US');
  });
});

describe('translations', () => {
  it('returns localized strings and interpolates variables', () => {
    expect(t('common.readArticle')).toBe('Read article');
    expect(t('common.commentOne', { count: 3 })).toBe('3 comment');
    expect(t('common.commentMany', { count: 3 })).toBe('3 comments');

    setLocale('id');
    expect(t('common.readArticle')).toBe('Baca artikel');
    expect(t('common.commentMany', { count: 3 })).toBe('3 komentar');
    expect(t('header.backHomeAria', { brand: 'FAJAR_' })).toBe('FAJAR_ — Kembali ke beranda');
  });

  it('falls back to English when a localized key is missing', () => {
    setLocale('id');
    const saved = translations.id.common.readArticle;
    delete translations.id.common.readArticle;
    try {
      expect(t('common.readArticle')).toBe('Read article');
    } finally {
      translations.id.common.readArticle = saved;
    }
  });

  it('returns the key when no translation exists', () => {
    expect(t('missing.key')).toBe('missing.key');
  });

  it('keeps identical key structure between English and Indonesian dictionaries', () => {
    expect(shape(translations.en)).toEqual(shape(translations.id));
  });

  it('exposes the scope options list per locale', () => {
    setLocale('en');
    expect(tList('contact.scopeOptions')[0]).toBe('Single Deployment / Audit');
    setLocale('id');
    expect(tList('contact.scopeOptions')[0]).toBe('Penerapan Tunggal / Audit');
  });
});

describe('portfolio data', () => {
  it('keeps identical structure for both locales and returns the selected locale', () => {
    expect(shape(portfolio.en)).toEqual(shape(portfolio.id));
    expect(getPortfolio('en').hero.roles[0]).toBe('IT Infrastructure');
    expect(getPortfolio('id').hero.roles[0]).toBe('Infrastruktur TI');
    expect(getPortfolio('id').services[0].title).toBe('Rekayasa Jaringan & Infrastruktur');
  });
});

describe('count helpers', () => {
  it('formats counts using the active locale', () => {
    expect(commentCount(1)).toBe('1 comment');
    expect(commentCount(4)).toBe('4 comments');
    expect(responseCount(2)).toBe('2 responses');
    expect(articleTotal(1)).toBe('1 article total');
    setLocale('id');
    expect(commentCount(4)).toBe('4 komentar');
    expect(responseCount(2)).toBe('2 tanggapan');
    expect(articleTotal(3)).toBe('Total 3 artikel');
  });
});
