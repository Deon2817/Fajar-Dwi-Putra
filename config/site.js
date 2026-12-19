const env = (typeof import.meta !== 'undefined' && import.meta.env) || {};

function withTrailingSlash(url) {
  return String(url || '').endsWith('/') ? String(url) : `${url}/`;
}

// URL default mengikuti GitHub Pages project site (repo: Deon2817/Fajar-Dwi-Putra).
// Timpa lewat VITE_SITE_URL saat build bila memakai domain kustom.
const fallbackSiteUrl = 'https://deon2817.github.io/Fajar-Dwi-Putra/';

export const siteConfig = {
  name: 'Fajar Dwi Putra',
  brand: 'FAJAR_',
  handle: '@DEON2817',
  email: 'idtfc99@gmail.com',
  github: 'https://github.com/Deon2817',
  // Isi dengan URL profil LinkedIn asli (mis. https://www.linkedin.com/in/username).
  // Selama kosong, tautan LinkedIn tidak ditampilkan (tidak ada tautan placeholder).
  linkedin: env.VITE_LINKEDIN_URL || '',
  // Kosongkan bila akun X/Twitter belum ada; meta twitter:site hanya dirender bila diisi.
  twitter: env.VITE_TWITTER_SITE || '',
  location: 'Jakarta, Indonesia',
  timezone: 'Asia/Jakarta',
  availableForWork: true,
  responseTime: 'Typically within 24 hours (Mon–Fri, WIB)',
  url: withTrailingSlash(env.VITE_SITE_URL || fallbackSiteUrl),
  // Endpoint form inquiry (Formspree/Web3Forms/API sendiri). Kosong = fallback buka draft email.
  inquiryEndpoint: env.VITE_INQUIRY_ENDPOINT || '',
  title: 'FAJAR_ | IT Infrastructure, DevOps & Cybersecurity Portfolio',
  description:
    'Personal portfolio for Fajar Dwi Putra, focused on IT infrastructure, DevOps, cybersecurity, self-hosted AI automation, and production web platforms.',
};
