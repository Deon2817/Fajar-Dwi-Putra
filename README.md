# Fajar Dwi Putra Personal Portfolio

Portfolio statis modular untuk **Fajar Dwi Putra / Deon2817** — IT Infrastructure & R&D Engineer. Dibangun dengan **Vite + Vanilla JavaScript (ES Modules) + Tailwind CSS**, tanpa CDN runtime: Tailwind, ikon Lucide, dan font (Inter, JetBrains Mono, Space Grotesk via Fontsource) dibundel dari `node_modules`.

- **Primary role:** IT Infra & R&D Engineer
- **Academic track:** Institut Teknologi Tangerang Selatan (ITTS) — B.Sc. Information Technology
- **Fokus:** multi-site networking, Proxmox VE, Wazuh SIEM, n8n + local Ollama, dan web deployment

## Menjalankan di lokal

Butuh Node.js `>= 22.12.0` (disarankan Node 22 LTS atau lebih baru).

```bash
npm install
npm run dev
```

Buka URL yang ditampilkan Vite, biasanya:

```text
http://127.0.0.1:5173
```

## Script

| Script | Fungsi |
| --- | --- |
| `npm run dev` | Dev server Vite di `127.0.0.1:5173` |
| `npm run build` | Build produksi ke `dist/` lalu menjalankan `scripts/postbuild.mjs` (`404.html` + `.nojekyll`) |
| `npm run preview` | Menyajikan `dist/` secara lokal |
| `npm run lint` | ESLint untuk seluruh file JS/MJS |
| `npm run test` | Unit test Vitest (jsdom) untuk `store`, `utils`, dan logika inquiry |
| `npm run test:smoke` | Memeriksa hasil build `dist/`: file wajib, metadata SEO, tidak ada CDN runtime, referensi aset lokal valid |
| `npm run verify` | Rangkaian lengkap: lint → test → build → smoke |
| `npm run format` / `format:check` | Prettier |
| `npm run assets` | Regenerasi favicon, apple-touch-icon, dan `og-image.png` dari `scripts/generate-brand-assets.mjs` |

## Konfigurasi environment

Vite hanya mengekspos variabel berawalan `VITE_`. Salin `.env.example` menjadi `.env` bila perlu; semua bersifat opsional dan memiliki default yang aman.

| Variabel | Default | Kegunaan |
| --- | --- | --- |
| `VITE_BASE` | `/` | Base path build. Untuk GitHub Pages project site gunakan `/Fajar-Dwi-Putra/` |
| `VITE_SITE_URL` | `https://deon2817.github.io/Fajar-Dwi-Putra/` | URL absolut untuk canonical, `og:url`, `og:image`, `robots.txt`, `sitemap.xml`, dan JSON-LD |
| `VITE_INQUIRY_ENDPOINT` | _(kosong)_ | Endpoint POST JSON form inquiry (Formspree/Web3Forms/API sendiri). Kosong = submit membuka draft email (`mailto:`) berisi brief lengkap |
| `VITE_LINKEDIN_URL` | _(kosong)_ | URL profil LinkedIn asli. Selama kosong, tautan LinkedIn tidak ditampilkan di Hero maupun menu |
| `VITE_TWITTER_SITE` | _(kosong)_ | Akun X/Twitter (mis. `@handle`) untuk `twitter:site`. Tidak dirender selama kosong |

## Struktur folder

Struktur ini terinspirasi dari struktur Laravel:

```text
app/
  Data/                 Konten portfolio, seed artikel & komentar (single source of truth)
  Http/Controllers/     Placeholder jika nanti migrasi ke backend
bootstrap/
  app.js                Interaksi beranda: jam, typewriter, menu, filter, modal, form, toast
config/
  site.js               Identitas, email, sosial, URL situs, endpoint inquiry
public/
  assets/articles/      9 diagram SVG untuk cover & isi artikel
  favicon*, og-image, site.webmanifest
resources/
  css/app.css           Source Tailwind + style kustom (grid, blueprint, marquee, reduced-motion)
  js/
    app.js              Merakit shell, beranda, interaksi, dan router
    router.js           Subhalaman: articles, detail, write, admin, login, signup, privacy, terms, 404
    components/         Komponen tampilan per fitur
    lib/                store (localStorage), utils, icons (Lucide tree-shaken), seo, inquiry
routes/
  web.js                Daftar navigasi bernomor (01–08)
scripts/
  generate-brand-assets.mjs, postbuild.mjs, smoke-build.mjs
tests/                  Unit test Vitest
docs/                   PRD & checklist fitur
.github/workflows/ci.yml  CI + deploy GitHub Pages
index.html              Entry point Vite
vite.config.js          Konfigurasi Vite + plugin SEO (robots.txt, sitemap.xml, meta, JSON-LD)
```

## Fitur utama

- **Beranda:** Hero (typewriter, kartu `SYS.SPEC`, marquee), Latest Articles, Selected Works (filter + modal studi kasus aksesibel), Services, About, Process, FAQ, Contact.
- **Engineering Journal:** daftar artikel, detail dengan renderer markdown-lite aman, komentar, alur *pending comment* tamu → signup → auto-post.
- **Mode demo lokal (P0-01 sementara):** akun pembaca, artikel, komentar, dan admin console tersimpan di `localStorage` browser. Signup publik **selalu** menghasilkan role `reader`; email owner dicadangkan dan ditolak saat signup. Untuk demo, gunakan tombol **"Enter owner console (demo)"** di `#/login` atau `#/admin`. Ini bukan autentikasi aman — backend belum dipilih (lihat PRD §16 Q1).
- **Form kontak:** validasi seluruh field (termasuk brief), honeypot anti-spam, POST JSON ke `VITE_INQUIRY_ENDPOINT` bila diisi, atau fallback draft email lengkap dengan konfirmasi eksplisit.
- **SEO:** title/description/canonical/OG/Twitter unik per rute, JSON-LD `Person`, `WebSite`, `FAQPage`, `BlogPosting`, `robots.txt`, `sitemap.xml`, favicon set, `site.webmanifest`, `og-image.png` 1200×630.
- **Aksesibilitas:** skip link, landmark `<main>`, dialog menu & modal dengan `role="dialog"`, `aria-modal`, focus trap, `inert`, pengembalian fokus, kontras AA, dukungan `prefers-reduced-motion`.
- **Legal:** `#/privacy` dan `#/terms`, tertaut di footer.

## Dokumentasi produk

- [`docs/PRD.md`](docs/PRD.md) — Product Requirements Document: tujuan, persona, kebutuhan fungsional & non-fungsional, model data, arsitektur, risiko, dan roadmap.
- [`docs/FEATURE-CHECKLIST.md`](docs/FEATURE-CHECKLIST.md) — checklist fitur yang sudah ada, backlog fitur (P0–P3), status penyelesaian P0, dan gate rilis.

## Deploy ke GitHub Pages

Situs live di **<https://deon2817.github.io/Fajar-Dwi-Putra/>** (GitHub Pages, source **GitHub Actions** / `build_type: workflow`). Deploy terakhir yang terverifikasi: commit `57b16d0` — [run CI & Deploy #50468586790](https://github.com/Deon2817/Fajar-Dwi-Putra/actions/runs/50468586790) sukses (verify → deploy).

Workflow [`.github/workflows/ci.yml`](.github/workflows/ci.yml) berjalan pada `push` ke `main`, pull request, dan manual dispatch:

1. `verify`: `actions/checkout@v5` → `actions/setup-node@v5` (Node 22, cache npm) → `actions/configure-pages@v5` → `npm ci` → `npm run lint` → `npm run test` → `npm run build` (dengan `VITE_BASE=/Fajar-Dwi-Putra/` dan `VITE_SITE_URL=https://deon2817.github.io/Fajar-Dwi-Putra/`) → `npm run test:smoke` → `actions/upload-pages-artifact@v4`.
2. `deploy` (hanya push ke `main`): deploy `dist/` via `actions/deploy-pages@v4` ke environment `github-pages`.

> **Catatan SHA-256:** repository ini memakai object format git SHA-256 (`extensions.objectformat=sha256`). Step checkout karena itu menyetel `GIT_DEFAULT_HASH: sha256`; tanpa env tersebut `git init` runner memakai SHA-1 dan `actions/checkout` gagal dengan `couldn't find remote ref <sha>`. Jangan hapus env ini.

Untuk repository baru, sekali saja di **Settings → Pages → Build and deployment → Source: GitHub Actions** (sudah aktif untuk repo ini; API: `POST /repos/Deon2817/Fajar-Dwi-Putra/pages` dengan `{"build_type":"workflow"}`). Pastikan environment `github-pages` mengizinkan deploy dari branch `main`.

Bila memakai domain kustom atau hosting lain, set `VITE_SITE_URL` (dan `VITE_BASE` bila bukan root) saat build. `postbuild.mjs` menyalin `index.html` ke `404.html` dan menulis `.nojekyll`.

### Build & deploy manual

```bash
npm run verify
npm run preview   # cek dist/ secara lokal
```

Untuk GitHub Pages project site:

```bash
# PowerShell
$env:VITE_BASE='/Fajar-Dwi-Putra/'; $env:VITE_SITE_URL='https://deon2817.github.io/Fajar-Dwi-Putra/'; npm run build
```

### Rollback

- **Via GitHub Actions:** buka tab **Actions** → pilih run deploy yang sukses sebelumnya → **Re-run all jobs** dari commit tersebut, atau revert commit bermasalah di `main` (`git revert <sha>` lalu push) sehingga workflow deploy berjalan lagi dengan konten sebelumnya.
- **Manual:** checkout commit/tag stabil → jalankan build dengan env yang sama → unggah isi `dist/` ke branch `gh-pages` atau hosting statis.
- Riwayat deploy ada di tab Actions/environments `github-pages`; tidak ada database atau migrasi server yang perlu di-rollback karena situs statis.

## Catatan keamanan & batasan saat ini

- Lapisan akun/admin adalah **demo lokal di browser** (localStorage). Otorisasi owner ditegakkan di klien untuk keperluan demo, bukan batas keamanan nyata; data tidak tersinkron antar perangkat dan hilang bila data situs dibersihkan.
- Pengiriman inquiry end-to-end baru aktif bila `VITE_INQUIRY_ENDPOINT` diisi; tanpa itu form membuka draft email di aplikasi email pengunjung.
- URL LinkedIn asli belum diisi (tautan disembunyikan), dan beberapa klaim faktual (ketersediaan, response time, uptime, persentase skill) masih menunggu verifikasi pemilik — lihat PRD §16.
