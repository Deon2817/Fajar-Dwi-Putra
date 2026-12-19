import { copyFileSync, existsSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const dist = join(process.cwd(), 'dist');

if (!existsSync(dist)) {
  console.error('postbuild: folder dist tidak ditemukan. Jalankan "npm run build" terlebih dahulu.');
  process.exit(1);
}

// GitHub Pages butuh 404.html untuk fallback SPA saat URL non-hash dibuka langsung.
copyFileSync(join(dist, 'index.html'), join(dist, '404.html'));
// Pastikan aset statis tidak diproses Jekyll (relevan untuk deploy berbasis branch gh-pages).
writeFileSync(join(dist, '.nojekyll'), '');

console.log('postbuild: wrote dist/404.html and dist/.nojekyll');
