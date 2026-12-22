# AGENTS.md — Fajar Dwi Putra Personal Portfolio

Panduan singkat untuk agent (Command Code CLI / VS Code) saat bekerja di repo ini.

## Stack

- Vite 7 + Vanilla JavaScript (ES Modules) + Tailwind CSS 3 (tanpa framework UI).
- Modul mengikuti struktur mirip Laravel: `app/Data` (konten single source of truth), `config/site.js`, `bootstrap/app.js`, `resources/js/components`, `resources/js/lib`, `routes/web.js`.
- Tanpa CDN runtime: Tailwind, ikon Lucide, dan font Fontsource dibundel dari `node_modules`.
- Node.js `>= 22.12.0` (disarankan Node 22 LTS+).

## Perintah

| Perintah | Fungsi |
| --- | --- |
| `npm run dev` | Dev server Vite di `http://127.0.0.1:5173` |
| `npm run lint` | ESLint seluruh file JS/MJS |
| `npm run test` | Vitest (jsdom) untuk `store`, `utils`, logika inquiry |
| `npm run build` | Build produksi ke `dist/` + `scripts/postbuild.mjs` |
| `npm run test:smoke` | Validasi hasil build `dist/` (file wajib, SEO, tanpa CDN, aset lokal) |
| `npm run verify` | `lint` → `test` → `build` → `test:smoke` (jalankan sebelum selesai) |
| `npm run format` / `format:check` | Prettier |
| `npm run assets` | Regenerasi favicon/og-image |

## Konvensi & catatan penting

- Konten (portfolio, artikel seed, komentar) di `app/Data/`; jangan duplikasi data di komponen.
- Multi-bahasa: UI copy + konten portfolio (hero/works/services/process/about/FAQ) ada di `app/Data/translations.js` (EN & ID) dan `app/Data/portfolio.js` (`portfolio.en` / `portfolio.id`); komponen memakai `t()` / `tList()` / `getPortfolio()` dari `resources/js/lib/i18n.js`. Artikel & komentar tidak diterjemahkan. Locale default `en`, disimpan di localStorage (`fajar_locale_v1`), switcher EN/ID di header.
- Identitas/email/sosial/URL situs di `config/site.js`.
- Komponen UI di `resources/js/components/`; helper bersama di `resources/js/lib/`.
- Ikon diimpor dari `resources/js/lib/icons.js` (Lucide tree-shaken) — jangan pakai CDN.
- Styling: utilitas Tailwind + CSS kustom di `resources/css/app.css`; dukung `prefers-reduced-motion`.
- Routing hash di `resources/js/router.js`; SEO meta/JSON-LD/robots/sitemap dihasilkan plugin pada `vite.config.js`.
- Akun/komentar/admin adalah demo localStorage di `resources/js/lib/store.js` — bukan batas keamanan nyata; signup publik selalu `reader`.
- Form inquiry: validasi semua field + honeypot; POST ke `VITE_INQUIRY_ENDPOINT` atau fallback draft email (`mailto:`).
- Env `VITE_*` opsional: `VITE_BASE`, `VITE_SITE_URL`, `VITE_INQUIRY_ENDPOINT`, `VITE_LINKEDIN_URL`, `VITE_TWITTER_SITE` (lihat README dan `.env.example`).
- Tes ada di `tests/`; tambah/ubah tes saat mengubah logika `lib/` atau inquiry.
- Copy UI situs berbahasa Inggris; dokumentasi repo berbahasa Indonesia.
- Repo memakai git object format SHA-256; workflow CI menyetel `GIT_DEFAULT_HASH: sha256` — jangan dihapus. Deploy GitHub Pages via `.github/workflows/ci.yml`.
- Selesai tugas: jalankan `npm run verify` dan pastikan lolos.
