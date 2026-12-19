import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const dist = join(process.cwd(), 'dist');
const failures = [];

function check(condition, message) {
  if (!condition) failures.push(message);
}

function walk(dir) {
  return readdirSync(dir).flatMap((entry) => {
    const full = join(dir, entry);
    return statSync(full).isDirectory() ? walk(full) : [full];
  });
}

if (!existsSync(dist)) {
  console.error('smoke-build: dist/ tidak ditemukan. Jalankan "npm run build" terlebih dahulu.');
  process.exit(1);
}

const requiredFiles = [
  'index.html',
  '404.html',
  'robots.txt',
  'sitemap.xml',
  'favicon.svg',
  'favicon-32.png',
  'favicon-192.png',
  'favicon-512.png',
  'apple-touch-icon.png',
  'og-image.png',
  'site.webmanifest',
  '.nojekyll',
  'assets/articles/zero-trust-homelab.svg',
];

requiredFiles.forEach((file) => {
  check(existsSync(join(dist, file)), `file wajib tidak ada di dist/: ${file}`);
});

const indexHtml = readFileSync(join(dist, 'index.html'), 'utf8');
const notFoundHtml = existsSync(join(dist, '404.html')) ? readFileSync(join(dist, '404.html'), 'utf8') : '';
const robots = existsSync(join(dist, 'robots.txt')) ? readFileSync(join(dist, 'robots.txt'), 'utf8') : '';
const sitemap = existsSync(join(dist, 'sitemap.xml')) ? readFileSync(join(dist, 'sitemap.xml'), 'utf8') : '';

check(notFoundHtml === indexHtml, '404.html harus identik dengan index.html (fallback SPA)');
check(robots.includes('Sitemap:') && robots.includes('Allow: /'), 'robots.txt harus memuat Allow dan Sitemap');
check(sitemap.includes('<urlset') && sitemap.includes('<loc>'), 'sitemap.xml tidak valid');
check(indexHtml.includes('rel="canonical"'), 'index.html harus memuat canonical');
check(indexHtml.includes('property="og:image"'), 'index.html harus memuat og:image');
check(indexHtml.includes('application/ld+json'), 'index.html harus memuat JSON-LD');
const forbidden = [
  ['cdn.tailwindcss.com', 'Tailwind Play CDN masih dimuat'],
  ['unpkg.com', 'CDN unpkg masih dimuat'],
  ['fonts.googleapis.com', 'Google Fonts masih dimuat'],
  ['fonts.gstatic.com', 'Google Fonts (gstatic) masih dimuat'],
  ['window.lucide', 'Lucide global (window.lucide) masih dipakai'],
];

const textFiles = walk(dist).filter((file) => /\.(html|js|css|txt|xml|webmanifest)$/.test(file));
const distText = textFiles.map((file) => ({ file, content: readFileSync(file, 'utf8') }));

forbidden.forEach(([needle, label]) => {
  const hit = distText.find((item) => item.content.includes(needle));
  check(!hit, `${label}${hit ? ` (${hit.file.replace(dist, 'dist')})` : ''}`);
});

const localAssetRefs = distText.flatMap((item) =>
  item.file.endsWith('.html') || item.file.endsWith('.css')
    ? [...item.content.matchAll(/(?:href|src)="([^"]+)"/g)]
        .map((match) => match[1])
        .filter((url) => url.startsWith('/'))
        .filter((url) => !url.startsWith('//'))
        .map((url) => [item.file, url])
    : [],
);

localAssetRefs.forEach(([file, url]) => {
  const clean = url.split('#')[0].split('?')[0];
  if (!clean || clean === '/') return;
  const withoutBase = clean.replace(/^\/Fajar-Dwi-Putra\//, '/');
  check(existsSync(join(dist, withoutBase)), `referensi aset lokal tidak ditemukan: ${url} (di ${file.replace(dist, 'dist')})`);
});

if (failures.length) {
  console.error('smoke-build: GAGAL');
  failures.forEach((failure) => console.error(` - ${failure}`));
  process.exit(1);
}

console.log(`smoke-build: OK (${textFiles.length} file teks diperiksa, tanpa CDN runtime)`);
