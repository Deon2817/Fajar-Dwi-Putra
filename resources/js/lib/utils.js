import { t } from './i18n.js';

function dateLocale(locale) {
  return locale === 'id' ? 'id-ID' : 'en-GB';
}

export function escapeHtml(value) {
  return String(value ?? '').replace(/[&<>"']/g, (char) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  })[char]);
}

export function sanitizeImageUrl(value) {
  const url = String(value || '').trim();
  if (!url) return '';
  // Tolak protocol-relative URL (//host/...) dan skema lain selain http(s), path situs, atau data URL gambar.
  if (/^(https?:\/\/|\/(?!\/)|\.\/(?!\/)|data:image\/(png|jpe?g|gif|webp|svg\+xml);base64,)/i.test(url)) return url;
  return '';
}

export function assetUrl(path) {
  const base = (import.meta.env && import.meta.env.BASE_URL) || '/';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  const cleanPath = String(path || '').replace(/^\/+/, '');
  return `${normalizedBase}${cleanPath}`;
}

/**
 * Mengubah URL aset situs (mis. `/assets/articles/x.svg`) menjadi path yang menghormati `base` Vite
 * (root `/` maupun subpath GitHub Pages `/Fajar-Dwi-Putra/`). URL eksternal & data URL dibiarkan apa adanya.
 */
export function publicAsset(value) {
  const url = sanitizeImageUrl(value);
  if (!url) return '';
  if (url.startsWith('/') && !url.startsWith('//')) return assetUrl(url);
  return url;
}

export function isValidEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(value || '').trim());
}

export function readImageFile(file, maxWidth = 1280) {
  return new Promise((resolve, reject) => {
    if (!file || !file.type || !file.type.startsWith('image/')) {
      reject(new Error(t('errors.utils.imageFileInvalid')));
      return;
    }
    const reader = new FileReader();
    reader.onerror = () => reject(new Error(t('errors.utils.imageFileRead')));
    reader.onload = () => {
      const dataUrl = String(reader.result || '');
      if (file.type === 'image/svg+xml' || file.type === 'image/gif') {
        resolve(dataUrl);
        return;
      }
      const image = new Image();
      image.onload = () => {
        try {
          const scale = Math.min(1, maxWidth / image.width);
          const canvas = document.createElement('canvas');
          canvas.width = Math.max(1, Math.round(image.width * scale));
          canvas.height = Math.max(1, Math.round(image.height * scale));
          const context = canvas.getContext('2d');
          context.drawImage(image, 0, 0, canvas.width, canvas.height);
          resolve(canvas.toDataURL('image/webp', 0.82));
        } catch {
          resolve(dataUrl);
        }
      };
      image.onerror = () => resolve(dataUrl);
      image.src = dataUrl;
    };
    reader.readAsDataURL(file);
  });
}

export function formatDate(iso, locale = 'en') {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return '';
  return new Intl.DateTimeFormat(dateLocale(locale), { day: '2-digit', month: 'short', year: 'numeric' }).format(date);
}

export function formatDateTime(iso, locale = 'en') {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return '';
  return new Intl.DateTimeFormat(dateLocale(locale), {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).format(date);
}
