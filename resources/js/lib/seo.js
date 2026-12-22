import { siteConfig } from '../../../config/site.js';
import { applyDocumentLocale, getLocale } from './i18n.js';

function normalizeBase(url) {
  return url.endsWith('/') ? url : `${url}/`;
}

/** URL absolut ke sebuah path di dalam situs (menghormati trailing slash). */
export function siteUrl(path = '') {
  const base = normalizeBase(siteConfig.url);
  const clean = String(path || '').replace(/^\/+/, '');
  return clean ? new URL(clean, base).href : base;
}

/** URL absolut untuk rute hash (dipakai og:url agar tautan berbagi menunjuk ke halaman yang tepat). */
export function shareUrl(hashPath = '/') {
  const base = normalizeBase(siteConfig.url);
  if (!hashPath || hashPath === '/') return base;
  return `${base}#${hashPath}`;
}

/** URL absolut dari aset lokal (mis. `/assets/articles/x.svg`) untuk metadata/schema.org. */
export function absoluteAsset(assetPath) {
  const value = String(assetPath || '').trim();
  if (!value) return '';
  if (/^https?:\/\//i.test(value)) return value;
  if (value.startsWith('data:')) return '';
  const base = normalizeBase(siteConfig.url);
  const baseUrl = new URL(base);
  if (value.startsWith('//')) return '';
  if (value.startsWith('/')) {
    const basePath = baseUrl.pathname.endsWith('/') ? baseUrl.pathname : `${baseUrl.pathname}/`;
    // Path sudah membawa base Vite (mis. `/Fajar-Dwi-Putra/assets/...`): cukup tambahkan origin.
    if (basePath !== '/' && value.startsWith(basePath)) return `${baseUrl.origin}${value}`;
    // Path situs relatif terhadap root domain: gabungkan ke subpath situs.
    return new URL(value.replace(/^\/+/, ''), base).href;
  }
  return new URL(value, base).href;
}

function upsertMeta(attribute, key, content) {
  if (!content) return;
  let element = document.head.querySelector(`meta[${attribute}="${key}"]`);
  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }
  element.setAttribute('content', content);
}

function upsertCanonical(href) {
  let element = document.head.querySelector('link[rel="canonical"]');
  if (!element) {
    element = document.createElement('link');
    element.setAttribute('rel', 'canonical');
    document.head.appendChild(element);
  }
  element.setAttribute('href', href);
}

/**
 * Terapkan metadata unik per rute: title, description, canonical, Open Graph, Twitter card,
 * robots, dan JSON-LD spesifik rute (`script#route-jsonld`). Metadata statis di index.html
 * (Person, WebSite, FAQPage) tetap dipertahankan.
 */
export function applyRouteMeta({
  title,
  description,
  hashPath = '/',
  type = 'website',
  image = 'og-image.png',
  imageAlt = 'FAJAR_ — IT Infrastructure, DevOps & Cybersecurity Portfolio',
  jsonLd = null,
  noindex = false,
}) {
  const base = normalizeBase(siteConfig.url);
  const canonical = base;
  const pageUrl = shareUrl(hashPath);
  const imageUrl = /^https?:\/\//i.test(image) ? image : siteUrl(image);

  applyDocumentLocale();
  document.title = title;
  upsertMeta('name', 'description', description);
  upsertMeta('name', 'robots', noindex ? 'noindex,follow' : 'index,follow');
  upsertMeta('property', 'og:locale', getLocale() === 'id' ? 'id_ID' : 'en_US');
  upsertMeta('property', 'og:title', title);
  upsertMeta('property', 'og:description', description);
  upsertMeta('property', 'og:type', type);
  upsertMeta('property', 'og:url', pageUrl);
  upsertMeta('property', 'og:image', imageUrl);
  upsertMeta('property', 'og:image:alt', imageAlt);
  upsertMeta('name', 'twitter:title', title);
  upsertMeta('name', 'twitter:description', description);
  upsertMeta('name', 'twitter:image', imageUrl);
  upsertMeta('name', 'twitter:image:alt', imageAlt);
  upsertCanonical(canonical);

  const existing = document.getElementById('route-jsonld');
  if (existing) existing.remove();
  if (jsonLd) {
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.id = 'route-jsonld';
    script.textContent = JSON.stringify(jsonLd).replace(/</g, '\\u003c');
    document.head.appendChild(script);
  }
}
