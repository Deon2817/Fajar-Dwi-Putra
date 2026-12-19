# Feature Checklist — Fajar Dwi Putra Portfolio

Dokumen pendamping [`PRD.md`](./PRD.md). Berisi inventaris fitur yang **sudah ada** (terverifikasi di kode & browser) dan **belum ada** sebagai pilihan/referensi pengembangan.

**Cara pakai**

- `[x]` = fitur sudah ada & terverifikasi berjalan.
- `[ ]` = belum ada / belum layak produksi → kandidat pekerjaan. Ganti menjadi `[x]` setelah selesai.
- `⚠` = sudah ada tetapi ada catatan kualitas/keamanan yang wajib dibaca.
- **Effort:** `S` < 1 hari · `M` 1–3 hari · `L` 1–2 minggu · `XL` > 2 minggu.
- **Dampak:** Tinggi / Sedang / Rendah (terhadap tujuan di PRD §3).
- ID item (`P0-01`, `P1-04`, dst.) dipakai sebagai rujukan di PRD dan di tabel roadmap.

---

## 1. Ringkasan

| Bagian | Item | Selesai | Sisa |
| --- | --- | --- | --- |
| A. Fitur yang sudah ada | 62 | 62 | 0 |
| B. Backlog fitur yang belum ada (P0–P3) | 41 | 5 penuh + 3 sebagian (P0) | 33 P1–P3 + 3 P0 menunggu keputusan/endpoint |
| C. Gate rilis (Definition of Done) | 16 | 6 | 10 |

**Sebaran backlog B:**

| Prioritas | Fokus | Jumlah |
| --- | --- | --- |
| **P0** | Blocker sebelum publikasi — keamanan, form, build, SEO, aksesibilitas, CI/CD, privasi | 8 |
| **P1** | Kualitas inti & konten — edit artikel, backup, pencarian, moderasi, akun lengkap, QA | 13 |
| **P2** | Pertumbuhan & pengalaman — analytics, newsletter, PWA, tema, CMS, halaman Now/Uses | 12 |
| **P3** | Eksperimen & diferensiasi — terminal mode, audio artikel, AI assistant, dsb. | 8 |

> **Aturan main:** selesaikan **P0** dulu. Jangan menambah item P2/P3 selama masih ada P0 terbuka.

---

## 2. A. Fitur yang Sudah Ada (Verified)

Diverifikasi dari kode sumber, penelusuran langsung di `http://127.0.0.1:5173`, dan audit Lighthouse pada 19 Desember 2026.

### A1. Fondasi, Navigasi & Shell

- [x] **A1.1 Header bar informatif** — email klik-untuk-salin + toast, jam Jakarta live (WIB, update tiap detik), indikator "Available for work", area auth dinamis, tautan Articles (≥ lg) & GitHub/DEON2817 (≥ xl).
- [x] **A1.2 Overlay menu fullscreen** — 8 rute bernomor + catatan; tutup via tombol, ESC, atau klik tautan; scroll body terkunci; `role="dialog"`, `aria-modal`, fokus awal ke tombol Close, focus trap Tab, latar `inert`, fokus kembali ke tombol Menu.
- [x] **A1.3 Hash routing + halaman 404** — `#/articles`, `#/articles/:id`, `#/write`, `#/admin`, `#/login`, `#/signup`, `#/privacy`, `#/terms`; rute tak dikenal & artikel tak dikenal menampilkan 404 (noindex) dengan CTA.
- [x] **A1.4 Deep link section beranda** — `#home`, `#works`, `#services`, `#about`, `#process`, `#faq`, `#contact` menggulir halus; urutan render = urutan menu (Home 01 → Works 02 → Services 03 → About 04 → Process 05 → FAQ 06 → Contact 07); strip *Latest Articles* tanpa nomor di antara Hero dan Works.
- [x] **A1.5 Footer & Back-to-top** — brand, hak cipta dengan tahun dinamis, tautan section, tautan Articles, Privacy (`#/privacy`), Terms (`#/terms`), tombol kembali ke atas.
- [x] **A1.6 Toast notification global** — komponen toast reusable (`showToast`) untuk aksi salin, login, publikasi, komentar, hapus.
- [x] **A1.7 Auth UI reaktif** — login/logout langsung memperbarui header & overlay menu; tautan Admin hanya muncul untuk owner.

### A2. Beranda — Hero & Identitas

- [x] **A2.1 Headline typewriter** — `FAJAR` → `DWI` → `PUTRA` berulang; menghormati `prefers-reduced-motion` (berhenti di "FAJAR").
- [x] **A2.2 Role line, handle & narasi** — 3 peran, handle `@DEON2817`, statement, ringkasan.
- [x] **A2.3 CTA ganda** — "Start a project" → `#contact`; "See selected works" → `#works`.
- [x] **A2.4 Kartu `SYS.SPEC // NODE-01`** — 5 baris spesifikasi, status `OPERATIONAL`, tautan GitHub, salin email; tautan LinkedIn hanya dirender bila `VITE_LINKEDIN_URL` diisi (saat ini kosong → disembunyikan, tanpa placeholder).
- [x] **A2.5 Marquee ticker keahlian** — 6 item berjalan mulus, ikut berhenti saat reduced-motion.

### A3. Beranda — Selected Works

- [x] **A3.1 5 studi kasus data-driven** — 3 infrastructure, 1 web, 1 security, dengan tag, tahun, metrik, ringkasan, stack.
- [x] **A3.2 Filter kategori** — All, Infra & DevOps, Cybersecurity, Web & AI; mendukung kategori ganda (`infra security`).
- [x] **A3.3 Kartu works bervisual** — mock diagram SVG untuk topology/telemetry/pipeline/web + mock terminal untuk security.
- [x] **A3.4 Modal detail studi kasus** — scope, ringkasan, architectural highlights, stack; kartu dapat diaktifkan dengan Enter/Space; `role="dialog"`, `aria-modal`, `aria-labelledby`/`aria-describedby`, focus trap, latar `inert`, tutup via tombol/backdrop/ESC, fokus kembali ke kartu pemicu; belum punya URL sendiri (P1-06).
- [x] **A3.5 Layout kartu tidak seragam** — kartu ke-5 tampil lebar (span 2 kolom) agar ritme grid tidak monoton.

### A4. Beranda — Services, Process, About, FAQ, Contact

- [x] **A4.1 3 layanan** — `INFRA`, `SECOPS`, `AUTO-WEB`; masing-masing judul, deskripsi, 4 poin kemampuan.
- [x] **A4.2 Integrasi layanan → form kontak** — tombol "Start a project" memilih layanan terkait di `<select>` lalu scroll ke `#contact`.
- [x] **A4.3 3 fase proses** — Discover & Audit, Architect & Harden, Deploy & Observe, dengan output tiap fase dan ikon.
- [x] **A4.4 Narasi About** — lead + 2 paragraf, 3 fakta kunci (Sites, Uptime, Self-hosted), timeline 4 entri (3 pengalaman + 1 pendidikan).
- [x] **A4.5 Skill bar & tag teknologi** — 5 bar beranimasi sekali saat masuk viewport (IntersectionObserver) + 6 tag stack dari `about.stackTags` di `app/Data/portfolio.js`; label "Self-assessed" dan catatan "not audited certifications"; `role="meter"` dengan `aria-valuetext`.
- [x] **A4.6 Akordeon FAQ** — 4 item, mode single-open (klik item terbuka akan menutupnya); bernomor `06 /FAQ`.
- [x] **A4.7 Info kontak langsung** — salin email, tautan GitHub, lokasi + zona waktu WIB.
- [x] **A4.8 Form inquiry** — nama*, email*, layanan (3 + konsultasi), engagement scope (4 opsi), brief proyek*; validasi seluruh field termasuk brief (`lib/inquiry.js`), honeypot `company_website`, error `role="alert"` + fokus ke field salah; POST JSON ke `VITE_INQUIRY_ENDPOINT` bila diisi; fallback draft `mailto:` berisi brief lengkap + link cadangan; status sukses/gagal eksplisit + toast + reset. ⚠ Pengiriman email end-to-end & auto-reply menunggu endpoint nyata (Q4).

### A5. Journal / Articles

- [x] **A5.1 Halaman daftar artikel** — kartu dengan cover, tanggal, jumlah komentar, tag, judul, excerpt, penulis; CTA "Write article" (owner) / "Sign in to comment" (tamu).
- [x] **A5.2 Halaman detail artikel** — breadcrumb kembali, tag, judul, metadata, cover, excerpt, isi artikel, diskusi.
- [x] **A5.3 Renderer konten markdown-lite** — paragraf (pisah baris kosong), subjudul `## `, gambar `![caption](url)`; seluruh teks di-escape (aman dari HTML injection).
- [x] **A5.4 Cover otomatis** — inferensi topik dari kata kunci judul/excerpt/isi/tag → salah satu dari 4 SVG; fallback `blueprint-notes.svg`.
- [x] **A5.5 Daftar komentar** — inisial avatar, nama, minat layanan, timestamp, isi; empty state bila belum ada.
- [x] **A5.6 Form komentar auth-aware** — teks panduan berbeda untuk tamu vs pengguna login; maksimal 2000 karakter; error inline.
- [x] **A5.7 Pending comment flow** — komentar tamu disimpan di `sessionStorage`, diarahkan ke `#/signup`, lalu otomatis diterbitkan setelah verifikasi akun dan kembali ke artikel.
- [x] **A5.8 Write page owner-only** — judul, excerpt, tag (≤ 6), cover URL/upload, konten; validasi panjang di store; publikasi → redirect ke detail + toast.
- [x] **A5.9 Upload cover dengan kompresi** — file gambar diperkecil (maks. 1280 px) dan dikonversi ke WebP (0,82) sebagai data URL + preview langsung.
- [x] **A5.10 Seed & migrasi versi** — 4 artikel + 3 komentar seed; `SEED_VERSION = 3` menambal artikel seed lama tanpa menimpa artikel buatan owner.
- [x] **A5.11 404 artikel** — ID tidak dikenal menampilkan halaman "Article not found".

### A6. Akun & Autentikasi (Demo LocalStorage)

- [x] **A6.1 Signup** — nama, email, minat layanan, password + konfirmasi; akun langsung aktif (sesi dibuat) dengan role `reader`.
- [x] **A6.2 Validasi signup** — nama ≥ 2, format email, email unik, password ≥ 6, konfirmasi harus sama; **email owner selalu ditolak** saat signup (reserved), sehingga tidak ada jalur pendaftaran publik menjadi owner.
- [x] **A6.3 Login / logout** — verifikasi email + hash password; logout membersihkan sesi dan memperbarui UI; akun demo owner tanpa password diarahkan memakai tombol demo atau menyetel password di Admin.
- [x] **A6.4 Sesi persisten** — `localStorage` menyimpan `userId` aktif sampai logout.
- [x] **A6.5 Hint konfirmasi password live** — status cocok/tidak cocok dengan `role="status"` + `aria-live="polite"` dan warna border.
- [x] **A6.6 Auto-post pending comment** — setelah login/signup berhasil, draft komentar langsung diterbitkan.
- [x] **A6.7 Transparansi mode demo** — halaman auth menampilkan catatan bahwa akun & data tersimpan di browser.
- [x] **A6.8 Hash password** — SHA-256 via WebCrypto dengan salt statis `fajar-portfolio::` + fallback DJB2. ⚠ Bukan KDF yang layak produksi dan seluruh hash tersimpan di localStorage.

### A7. Admin Console (Demo LocalStorage)

- [x] **A7.1 Guard tampilan admin** — non-owner melihat layar "Admin access required" dengan aksi masuk / ganti akun + tombol eksplisit "Enter owner console (demo)"; owner melihat console dengan banner "Local demo mode".
- [x] **A7.2 Kartu statistik** — jumlah artikel, komentar, dan akun pembaca (non-admin).
- [x] **A7.3 Kelola artikel** — daftar dengan thumbnail, tanggal, jumlah komentar, tag; aksi View & Delete (konfirmasi, cascade hapus komentar).
- [x] **A7.4 Daftar akun pembaca** — nama, email, minat layanan, tanggal daftar.
- [x] **A7.5 Ubah password owner** — current, baru, konfirmasi, hint live, pesan error/sukses, tombol disabled saat proses; akun demo owner yang belum punya password dapat menyetel password baru tanpa current password.
- [x] **A7.6 Moderasi komentar** — daftar semua komentar terbaru dengan penulis, minat, waktu, tautan artikel, isi; aksi Delete dengan konfirmasi.
- [x] **A7.7 Shortcut admin** — tombol "Public journal" dan "Write article".

### A8. Desain, Aksesibilitas Dasar & Kualitas

- [x] **A8.1 Design token konsisten** — obsidian, surface, hairline, offwhite, muted, accent `#FF4D00`, volt `#E5FF00`; Space Grotesk / Inter / JetBrains Mono.
- [x] **A8.2 Latar grid & blueprint** — grid body 64 px, `blueprint-grid` oranye, `blueprint-grid-volt` untuk kartu bergantian.
- [x] **A8.3 `prefers-reduced-motion`** — animasi & transisi dinonaktifkan, caret typewriter statis, scroll otomatis.
- [x] **A8.4 Escape HTML** — helper `escapeHtml` dipakai untuk konten artikel, komentar, nama, judul, tag.
- [x] **A8.5 Sanitasi URL gambar** — hanya `http(s)`, path `/`, `./`, atau `data:image/...;base64` yang diterima.
- [x] **A8.6 Layout responsif** — breakpoint Tailwind `sm/md/lg/xl`; menu overlay & grid menyesuaikan ponsel.
- [x] **A8.7 Meta dasar & SEO teknis** — title/description/canonical/OG/Twitter unik per rute (via `resources/js/lib/seo.js`), `robots.txt`, `sitemap.xml`, JSON-LD `Person`/`WebSite`/`FAQPage`/`BlogPosting`/`WebPage`, favicon set, `og-image.png` 1200×630, `site.webmanifest`, theme-color, lang `en`, class `dark`.
- [x] **A8.8 Struktur folder modular** — data, config, routes, bootstrap, komponen, lib, CSS terpisah.
- [x] **A8.9 Build tooling & QA** — Vite `^7.2.7`; script `dev` / `build` / `preview` / `lint` / `test` / `test:smoke` / `verify` / `assets` / `format`; Tailwind + PostCSS + Lucide + Fontsource dibundel lokal; ESLint, Prettier, Vitest (24 test) tersedia.
- [x] **A8.10 Siap GitHub Pages** — `.nojekyll` dan `404.html` dihasilkan `scripts/postbuild.mjs`; workflow CI + deploy di `.github/workflows/ci.yml`.
- [x] **A8.11 Audit terbaru (19 Des 2026)** — Lighthouse Accessibility/Best Practices/SEO = **100** di beranda, articles, detail, privacy, terms, login, signup, admin, write, 404; 0 error konsol; tanpa peringatan CDN Tailwind.

---

## 3. B. Checklist Fitur yang Belum Ada (Backlog Pilihan)

Setiap item berisi konteks, rekomendasi, dan definisi selesai. Pilih sesuai prioritas dan kapasitas.

### B0. P0 — Blocker Sebelum Publikasi (Wajib)

- [ ] **P0-01 · Autentikasi & otorisasi owner yang aman** — `Effort: L` · `Dampak: Tinggi` · **Status: 🟡 Selesai sebagian (interim) — menunggu keputusan Q1**
  - **Masalah:** `isOwner()` hanya mencocokkan nama + email; `signupUser()` menerima pendaftaran dengan nama & email owner selama keduanya cocok → siapa pun yang tahu dua data itu bisa menjadi "owner". Semua data (termasuk hash password & email pembaca) ada di localStorage dan dapat dimanipulasi lewat devtools. Data tidak tersinkron antar perangkat dan hilang bila storage dibersihkan.
  - **Rekomendasi:** pilih satu — (A) tetap statis: artikel via Git CMS, komentar via Giscus, hapus auth palsu; (B) backend ringan (Supabase/Firebase): Auth + Postgres + RLS + Storage; (C) API sendiri (Laravel/Express) + sesi cookie `httpOnly; Secure; SameSite`. Minimal sementara jika belum siap: **tutup pendaftaran owner** dan tampilkan admin sebagai mode demo lokal yang eksplisit.
  - **Sudah dikerjakan (interim):** signup publik selalu ditolak untuk email owner (case-insensitive) dan semua akun baru ber-role `reader`; `isOwner()` mewajibkan `role === 'owner'` + email owner; akun owner lama dimigrasikan dari nama+email; admin diakses lewat tombol eksplisit "Enter owner console (demo)" (`enableLocalOwnerDemo()`) dengan banner mode demo lokal; `changePassword` mengizinkan set password tanpa current hanya bila `passwordHash` kosong; sanitasi user tidak membocorkan hash.
  - **Belum (butuh keputusan Q1):** otorisasi ditegakkan di server, sesi kedaluwarsa & dapat dicabut, data lintas perangkat konsisten, KDF password kuat.

- [ ] **P0-02 · Form kontak benar-benar mengirim & menyimpan inquiry** — `Effort: M` · `Dampak: Tinggi` · **Status: 🟡 Selesai sebagian — kode siap, endpoint & auto-reply menunggu Q4**
  - **Masalah:** Submit hanya memformat teks konfirmasi lokal; `#project-details` tidak dibaca; tidak ada email/penyimpanan; prospek tidak punya cara lanjut selain menyalin email manual.
  - **Rekomendasi:** kirim semua field (termasuk brief) ke endpoint (Formspree/Web3Forms/Resend + serverless function/API sendiri); tambahkan honeypot atau Cloudflare Turnstile; auto-reply opsional; simpan inquiry untuk dikelola admin; tambahkan opsi WhatsApp/mailto sebagai fallback.
  - **Sudah dikerjakan:** validasi semua field termasuk brief (20–4000 karakter) dengan error `role="alert"` dan fokus ke field salah; honeypot `company_website`; `submitInquiry()` POST JSON (semua field + source + submittedAt) ke `VITE_INQUIRY_ENDPOINT` bila diisi, dengan status sukses/gagal jelas + toast + reset; fallback `mailto:` berisi brief lengkap + konfirmasi eksplisit "press Send" + tautan cadangan; diuji unit test.
  - **Belum:** pengiriman email end-to-end ke `idtfc99@gmail.com` (butuh endpoint nyata), auto-reply, penyimpanan/daftar inquiry di admin (P1-10).

- [x] **P0-03 · Hilangkan CDN runtime & amankan supply chain** — `Effort: S–M` · `Dampak: Tinggi` · **Selesai**
  - **Masalah:** Tailwind Play CDN, Lucide `@latest` dari unpkg, dan Google Fonts eksternal — tampilan bergantung jaringan pihak ketiga dan rawan berubah.
  - **Rekomendasi:** pasang Tailwind sebagai devDependency dan pindahkan konfigurasi dari `public/config/tailwind.browser.js`; bundel Lucide dari paket npm (import ikon yang dipakai saja); self-host font (Fontsource/woff2 lokal + `font-display: swap`); pin semua versi.
  - **Hasil:** Tailwind `^3.4.19` via PostCSS (`tailwind.config.js`, `postcss.config.js`); `public/config/tailwind.browser.js` dihapus; `lucide@^1.94.0` dengan 20 ikon tree-shaken via `lib/icons.js` (`refreshIcons`); font `@fontsource-variable/*` di-import di `app.js`; smoke test menolak `cdn.tailwindcss.com`, `unpkg.com`, `fonts.googleapis.com`, `fonts.gstatic.com`, `window.lucide`.

- [x] **P0-04 · SEO teknis & metadata lengkap** — `Effort: M` · `Dampak: Tinggi` · **Selesai**
  - **Masalah:** Lighthouse SEO 80/83; `robots.txt` tidak ada; `sitemap.xml`, canonical, favicon, `og:image`, `twitter:image`, JSON-LD belum ada; semua rute memakai title/description yang sama; URL hash tidak terindeks sebagai halaman terpisah.
  - **Rekomendasi:** tambah `public/robots.txt` + sitemap; favicon set + `site.webmanifest`; og-image 1200×630; perbarui `<title>`, description, canonical per rute; JSON-LD `Person`, `BlogPosting`, `FAQPage`; pertimbangkan prerender/SSG untuk URL bersih.
  - **Hasil:** plugin `portfolio-seo` di `vite.config.js` menghasilkan `robots.txt`, `sitemap.xml`, canonical, OG/Twitter, dan JSON-LD `Person`/`WebSite`/`FAQPage`; `lib/seo.js` memperbarui title/description/canonical/OG/JSON-LD per rute (`BlogPosting` untuk artikel, `noindex` untuk 404/admin); aset brand via `scripts/generate-brand-assets.mjs`; Lighthouse SEO **100** di semua rute diuji. Catatan: `twitter:site` tidak dirender tanpa akun; URL hash belum terindeks terpisah (P2-05).

- [x] **P0-05 · Aksesibilitas: perbaiki temuan audit & pola dialog** — `Effort: M` · `Dampak: Tinggi` · **Selesai**
  - **Masalah:** Lighthouse menemukan kontras warna kurang di beranda dan tidak ada landmark `<main>` di subhalaman; modal proyek & overlay menu tidak semantik dan tidak menjebak fokus; tidak ada skip link; input memakai `outline-none` dengan indikator fokus tipis.
  - **Rekomendasi:** bungkus `#subpage-view` dengan `<main>`; sesuaikan token kontras hingga ≥ 4,5:1; tambah skip link; `role="dialog"`, `aria-modal="true"`, focus trap, `inert` latar, kembalikan fokus ke pemicu; uji dengan keyboard.
  - **Hasil:** `<main id="main-content" tabindex="-1">` membungkus beranda & subhalaman dengan skip link; tombol accent memakai teks `obsidian` (kontras AA) dan placeholder `muted` penuh; modal proyek & menu overlay `role="dialog"` + `aria-modal` + focus trap + `inert` + restore fokus + ESC/backdrop; kartu works dapat dioperasikan keyboard; fokus dipindah ke `<main>` saat ganti rute; Lighthouse Accessibility **100** di semua rute diuji.

- [ ] **P0-06 · Konsistensi konten, tautan & klaim** — `Effort: S` · `Dampak: Tinggi` · **Status: 🟡 Selesai sebagian — menunggu verifikasi klaim pemilik (Q8)**
  - **Masalah:** tautan LinkedIn generik; urutan section di halaman bertentangan dengan nomor menu; FAQ tidak ada di menu; klaim "Available for work", "Response time < 24 hours", "99.9% uptime", "Verified" pada skill bar belum tentu akurat; seluruh konten berbahasa Inggris untuk audiens Indonesia.
  - **Rekomendasi:** isi URL LinkedIn asli; selaraskan urutan render dengan nomor; masukkan FAQ ke menu; verifikasi setiap klaim dengan pemilik, beri konteks pada persentase skill; putuskan bahasa utama (P1-12).
  - **Sudah dikerjakan:** LinkedIn placeholder dihapus dari config dan tautannya disembunyikan sampai `VITE_LINKEDIN_URL` diisi; urutan render = urutan menu (FAQ `06`, Process `05` setelah About `04`); `routes/web.js` 01–08; label `Self-assessed` + catatan "not audited certifications" pada skill bar; label "Verified" dihapus; response time & ketersediaan diambil dari `config/site.js` (bukan hard-coded); stack tag About dipindah ke `app/Data/portfolio.js`.
  - **Belum:** konfirmasi pemilik atas klaim "Available for work", "Typically within 24 hours", "99.9% uptime", dan angka skill (Q8); keputusan bahasa (Q3).

- [x] **P0-07 · Build, CI/CD & deploy yang dapat direproduksi** — `Effort: S–M` · `Dampak: Tinggi` · **Selesai — live di GitHub Pages (19 Des 2026)**
  - **Masalah:** belum ada workflow deploy; fitur journal/admin masih berupa perubahan working tree yang belum di-commit; `.env.example` tidak pernah dipakai kode; belum ada lint/test; `engines` Node tidak ditulis; `dist/` lokal bisa basi.
  - **Rekomendasi:** commit fitur journal/admin; tambah GitHub Actions (`npm ci` → lint/test → build → deploy Pages) dengan `404.html`; tulis `engines.node`; dokumentasikan `.env.example`; tambah smoke test build.
  - **Hasil:** `package.json` dengan `engines.node >=22.12.0` dan script `build` (+postbuild `404.html`/`.nojekyll`), `lint`, `test`, `test:smoke`, `verify`, `assets`, `format`; `eslint.config.js`, `.prettierrc.json`; unit test Vitest (`tests/store.test.js`, `tests/utils.test.js`, 24 test); `scripts/smoke-build.mjs`; workflow `.github/workflows/ci.yml` (checkout SHA-256 aware → setup-node → configure-pages → `npm ci` → lint → test → build dengan `VITE_BASE=/Fajar-Dwi-Putra/` & `VITE_SITE_URL=https://deon2817.github.io/Fajar-Dwi-Putra/` → smoke → upload artifact → deploy-pages); Pages diaktifkan dengan `build_type: workflow`; README berisi konfigurasi env, deploy, catatan SHA-256, dan prosedur rollback; seluruh perubahan di-commit & di-push ke `main`.
  - **Verifikasi deploy:** commit `57b16d0` → [run 50468586790](https://github.com/Deon2817/Fajar-Dwi-Putra/actions/runs/50468586790) sukses (verify + deploy). Live di <https://deon2817.github.io/Fajar-Dwi-Putra/>: HTTP 200, title & aset hash terbaru termuat, `robots.txt`/`sitemap.xml`/`site.webmanifest`/`og-image.png`/SVG artikel 200, fallback 404 memakai `404.html` + app termuat, 0 error konsol. Catatan: repo memakai object format git SHA-256 sehingga checkout menyetel `GIT_DEFAULT_HASH: sha256` (checkout SHA-1 gagal `couldn't find remote ref`).

- [x] **P0-08 · Privasi & halaman legal dasar** — `Effort: S` · `Dampak: Sedang` · **Selesai**
  - **Masalah:** situs mengumpulkan nama, email, minat layanan, dan komentar tanpa kebijakan privasi; belum ada mekanisme consent untuk analytics; UU PDP relevan begitu data disimpan di server.
  - **Rekomendasi:** halaman `#/privacy` & `#/terms`, tautkan di footer; jelaskan data, tujuan, retensi, cara menghapus; analytics hanya setelah consent; siapkan alur hapus akun saat backend tersedia.
  - **Hasil:** `resources/js/components/legal.js` + rute `#/privacy` dan `#/terms` (metadata & WebPage JSON-LD, `noindex` tidak); tertaut di footer; menjelaskan data inquiry, penyimpanan demo lokal, hosting logs, hak UU PDP No. 27/2022, dan cara menghapus data lokal; belum ada analytics/tracking sehingga tidak ada cookie yang berjalan.

### B1. P1 — Kualitas Inti & Konten (Sangat Disarankan)

- [ ] **P1-01 · Edit artikel, draft/publish, preview & slug** — `Effort: M–L` · `Dampak: Tinggi`
  - Saat ini artikel hanya bisa dibuat & dihapus, ID acak (`art_...`), tanpa draft/preview.
  - Tambah: edit, simpan draft, jadwalkan, preview, slug URL terbaca (`#/articles/zero-trust-homelab`), riwayat perubahan.
  - **Selesai jika:** owner dapat memperbaiki typo/ menambah isi artikel lama tanpa menghapus dan kehilangan komentarnya.

- [ ] **P1-02 · Penyimpanan gambar yang andal** — `Effort: M` · `Dampak: Sedang`
  - Masalah: cover dikonversi ke data URL dan disimpan di localStorage (kuota ±5 MB); beberapa unggahan dapat memenuhi kuota dan `writeJson` menelan error tanpa memberi tahu pengguna; gambar orphan saat artikel dihapus.
  - Rekomendasi: object storage/CDN (Supabase Storage, Cloudflare R2, S3) atau minimal batas ukuran + peringatan kuota + pembersihan gambar yatim + pesan error yang terlihat.
  - **Selesai jika:** unggah beberapa gambar besar tidak merusak penyimpanan dan pengguna mendapat pesan jelas saat gagal.

- [ ] **P1-03 · Export / Import / Backup data lokal** — `Effort: S` · `Dampak: Sedang`
  - Ekspor seluruh users/articles/comments sebagai JSON, impor kembali, dan reset ke seed; berguna sebagai jembatan sebelum backend ada.
  - **Selesai jika:** data dapat dipindahkan antar browser/perangkat dan dipulihkan setelah dibersihkan.

- [ ] **P1-04 · Pencarian, filter tag, urutan & halaman tag** — `Effort: M` · `Dampak: Sedang`
  - Tambah kotak pencarian judul/excerpt/isi, filter berdasarkan tag, urutan (terbaru/terlama), halaman tag (`#/articles/tag/security`), dan pagination/load more bila artikel > 12.
  - **Selesai jika:** artikel lama dapat ditemukan dalam ≤ 2 interaksi.

- [ ] **P1-05 · Reading time, artikel terkait, bagikan & RSS** — `Effort: S` · `Dampak: Sedang`
  - Estimasi waktu baca, 2–3 artikel terkait berdasarkan tag, tombol salin tautan/bagikan, feed RSS/Atom di `/feed.xml`, dan tombol "copy link" dengan toast.
  - **Selesai jika:** feed valid (validator RSS) dan muncul tombol bagikan di setiap artikel.

- [ ] **P1-06 · Halaman studi kasus permanen + visual asli** — `Effort: M` · `Dampak: Tinggi`
  - Saat ini studi kasus hanya modal tanpa URL dan visualnya mock SVG. Tambah rute `#/works/:slug` dengan latar masalah, peran, tantangan, solusi, hasil terukur, pelajaran, screenshot/diagram asli (disensor bila perlu).
  - **Selesai jika:** tiap studi kasus dapat dibagikan sebagai tautan & muncul di sitemap.

- [ ] **P1-07 · Bukti sosial & CV** — `Effort: M` · `Dampak: Tinggi`
  - Tombol unduh CV (PDF, versi EN/ID), 2–4 testimoni dengan nama/jabatan (dengan izin), logo klien, studi kasus dengan angka dampak, tautan WhatsApp/booking.
  - **Selesai jika:** minimal 1 CV, 2 testimoni, dan 3 studi kasus dengan hasil terukur tampil.

- [ ] **P1-08 · Moderasi & interaksi komentar lanjutan** — `Effort: L` · `Dampak: Sedang`
  - Balasan (thread), edit/hapus komentar milik sendiri, lapor komentar, urutan/tandai, moderasi pre-approval opsional, rate limit, notifikasi email ke owner, dan tombol hapus komentar langsung di halaman artikel untuk owner.
  - **Selesai jika:** spam/komentar tidak pantas dapat dicegah dan ditindak cepat; penulis dapat memperbaiki komentarnya.

- [ ] **P1-09 · Kelengkapan akun** — `Effort: L` · `Dampak: Sedang`
  - Reset password via email, verifikasi email, "remember me", kedaluwarsa sesi, ubah nama/minat/password sendiri, hapus akun, dan re-autentikasi sebelum aksi sensitif.
  - **Selesai jika:** pengguna dapat memulihkan akses tanpa bantuan owner dan dapat menghapus datanya sendiri.

- [ ] **P1-10 · Form kontak lanjutan** — `Effort: M` · `Dampak: Tinggi`
  - Validasi inline (email regex, pesan per field), memakai `#project-details`, auto-reply ke pengirim, daftar inquiry di admin dengan status (baru/dibalas/arsip), anti-spam (honeypot + Turnstile), dan perlindungan rate limit.
  - **Selesai jika:** inquiry tercatat, dapat ditindaklanjuti dari admin, dan pengirim menerima konfirmasi otomatis.

- [ ] **P1-11 · Admin lanjutan** — `Effort: M` · `Dampak: Sedang`
  - Kelola inquiry, kelola akun pembaca (suspend/hapus/reset), edit artikel dari admin, log aktivitas (login, hapus, ubah password), ekspor data, dan indikator artikel draft.
  - **Selesai jika:** seluruh operasi konten & komunitas dapat dilakukan tanpa menyentuh devtools/localStorage.

- [ ] **P1-12 · Keputusan bahasa: English-only atau bilingual ID/EN** — `Effort: S (keputusan) / L (implementasi)` · `Dampak: Sedang`
  - Saat ini seluruh konten berbahasa Inggris. Pilih: tetap English-only (dokumentasikan alasannya), atau tambah toggle bahasa dengan kamus UI + konten paralel (atau terjemahan artikel).
  - **Selesai jika:** keputusan tertulis di PRD; bila bilingual, `hreflang` & metadata per bahasa tersedia.

- [ ] **P1-13 · QA & tooling rekayasa** — `Effort: M` · `Dampak: Sedang`
  - ESLint + Prettier, unit test untuk `store.js`/`utils.js`/`inquiry.js` (Vitest), `scripts/smoke-build.mjs`, dan job `verify` di CI **sudah berjalan** (lihat P0-07).
  - Tersisa: smoke test E2E (Playwright) untuk home, filter works, buka modal, artikel, signup → komentar, admin delete; axe untuk aksesibilitas; pre-commit hook.
  - **Selesai jika:** `npm test` & `npm run lint` hijau dan berjalan di CI pada setiap PR; E2E & axe menutup alur utama.

### B2. P2 — Pertumbuhan & Pengalaman (Pilihan)

- [ ] **P2-01 · Analytics privasi + event pelacakan** — `Effort: S` · `Dampak: Sedang`
  - Plausible/Umami (tanpa cookie) atau GA4; event: klik CTA "Start a project", submit form, buka modal works, baca artikel 75%, daftar akun. Pasang setelah consent/privacy selesai.
  - **Selesai jika:** dashboard menampilkan metrik KPI di PRD §13.

- [ ] **P2-02 · Newsletter** — `Effort: M` · `Dampak: Sedang`
  - Form langganan (Buttondown/Listmonk self-hosted) dengan double opt-in, halaman arsip, dan kirim notifikasi artikel baru.
  - **Selesai jika:** daftar & konfirmasi berfungsi; ada halaman kebijakan email.

- [ ] **P2-03 · Command palette & pencarian global** — `Effort: M` · `Dampak: Sedang`
  - `Ctrl/⌘ + K` untuk lompat ke section, artikel, dan aksi (salin email, buka GitHub); pencarian artikel lintas halaman.
  - **Selesai jika:** dapat dioperasikan dengan keyboard dan hasil relevan.

- [ ] **P2-04 · Pengalaman baca artikel** — `Effort: S` · `Dampak: Sedang`
  - Reading progress bar, daftar isi otomatis dari `##`, syntax highlighting blok kode, tombol kembali ke atas di artikel, dan estimasi waktu baca.
  - **Selesai jika:** artikel teknis dengan blok kode tampil rapi & mudah dinavigasi.

- [ ] **P2-05 · Pre-render / SSG untuk URL bersih & OG image per artikel** — `Effort: L` · `Dampak: Sedang`
  - Pindah ke Astro/Eleventy (atau plugin prerender) agar `/articles/:slug` nyata, terindeks penuh, dan og-image dibuat otomatis. Terkait Opsi C di §4.
  - **Selesai jika:** setiap artikel dapat diakses tanpa `#`, terindeks, dan punya OG image sendiri.

- [ ] **P2-06 · PWA: installable & offline fallback** — `Effort: M` · `Dampak: Rendah`
  - `public/site.webmanifest` + ikon 192/512 + favicon sudah tersedia; **tersisa** service worker untuk cache shell & halaman yang pernah dibuka, ikon maskable, dan halaman offline.
  - **Selesai jika:** lolos cek installability dan tetap terbuka saat offline.

- [ ] **P2-07 · Tema terang opsional + preferensi** — `Effort: M` · `Dampak: Rendah`
  - Situs saat ini dark-only. Tambah tema terang ("paper/blueprint") dengan toggle, hormati `prefers-color-scheme`, simpan preferensi, pastikan kontras AA di kedua tema.
  - **Selesai jika:** kedua tema lolos audit kontras & konsisten di semua halaman.

- [ ] **P2-08 · Micro-interaction & view transitions** — `Effort: S` · `Dampak: Rendah`
  - Transisi halus antar subhalaman, reveal section saat scroll, animasi filter works, umpan balik fokus/hover yang konsisten — semua dengan `prefers-reduced-motion`.
  - **Selesai jika:** tidak ada layout shift & animasi non-esensial berhenti saat reduced-motion.

- [ ] **P2-09 · Status ketersediaan & info faktual dari config** — `Effort: S` · `Dampak: Sedang`
  - Sebagian sudah jalan: `availableForWork`, `responseTime`, lokasi, dan zaman sudah dibaca dari `config/site.js` (header, hero, kontak). **Tersisa:** `last updated` artikel dan konsistensi badge ketersediaan di semua permukaan.
  - **Selesai jika:** mengubah satu nilai config memperbarui semua tampilan terkait.

- [ ] **P2-10 · Headless / Git-based CMS** — `Effort: M–L` · `Dampak: Sedang`
  - Keystatic/Decap (Git-based, gratis) atau Sanity untuk mengelola artikel, works, dan profil lewat UI tanpa menyentuh kode; preview draft. Menjadi tulang punggung Opsi A.
  - **Selesai jika:** owner dapat menerbitkan artikel dari CMS dan situs ter-deploy otomatis.

- [ ] **P2-11 · Halaman "Now" dan "Uses"** — `Effort: S` · `Dampak: Sedang`
  - "Now": fokus saat ini (pekerjaan, studi, proyek yang dikerjakan, bacaan). "Uses": perangkat, homelab, tools (Proxmox, MikroTik, n8n, Ollama, dsb.) dengan tautan afiliasi bila relevan.
  - **Selesai jika:** kedua halaman terbit dan ditautkan dari menu/footer.

- [ ] **P2-12 · Booking konsultasi** — `Effort: S` · `Dampak: Sedang`
  - Sematkan Cal.com/Calendly (atau tautan WhatsApp) untuk slot konsultasi 30 menit; tampilkan durasi, zona waktu, dan persiapan yang diperlukan.
  - **Selesai jika:** prospek dapat memesan slot tanpa pertukaran email awal.

### B3. P3 — Eksperimen & Diferensiasi (Opsional)

- [ ] **P3-01 · Terminal mode / CLI palsu untuk navigasi** — `Effort: M` · `Dampak: Rendah`
  - Ketik perintah (`help`, `ls works`, `cat article`, `contact`, `sudo hire-me`) untuk bernavigasi; sejalan dengan estetika terminal situs. Sediakan fallback tombol biasa.
  - **Selesai jika:** dapat ditutup/diabaikan dengan mudah dan tidak mengganggu aksesibilitas.

- [ ] **P3-02 · Diagram topologi interaktif di studi kasus** — `Effort: L` · `Dampak: Sedang`
  - Diagram VLAN/topologi yang dapat di-hover/klik per node (site, VLAN, firewall), dengan legend dan mode teks alternatif.
  - **Selesai jika:** informatif tanpa membocorkan data sensitif dan dapat diakses via keyboard.

- [ ] **P3-03 · Versi audio artikel (Kokoro TTS lokal)** — `Effort: L` · `Dampak: Rendah`
  - Audio artikel dihasilkan pipeline self-hosted (n8n + Kokoro) + player + transkrip + RSS podcast. Konsisten dengan keahlian yang dipromosikan.
  - **Selesai jika:** player dapat diakses keyboard & screen reader serta audio punya transkrip.

- [ ] **P3-04 · Guestbook / reaksi / penghitung baca** — `Effort: M` · `Dampak: Rendah`
  - Reaksi ringan per artikel/works, guestbook, atau view counter; butuh backend ringan.
  - **Selesai jika:** tidak dapat disalahgunakan untuk spam dan tidak memperlambat muat halaman.

- [ ] **P3-05 · Webmention / IndieWeb** — `Effort: M` · `Dampak: Rendah`
  - Terima webmention dari blog lain dan tampilkan di artikel; kirim webmention saat artikel baru terbit.
  - **Selesai jika:** endpoint webmention berfungsi & dimoderasi.

- [ ] **P3-06 · Asisten AI RAG tentang profil & artikel** — `Effort: XL` · `Dampak: Sedang`
  - Chatbot "tanya Fajar" berbasis Ollama + embedding artikel/portofolio, dengan guardrail (tidak mengarang, sitasi sumber, rate limit), berjalan lokal via n8n.
  - **Selesai jika:** jawaban akurat dengan sumber, biaya nol per query, dan ada fallback ke kontak.

- [ ] **P3-07 · Widget status lab/uptime self-hosted** — `Effort: M` · `Dampak: Rendah`
  - Menampilkan status layanan lab/n8n/Proxmox yang relevan (status page sederhana) — hanya jika tidak membuka informasi sensitif.
  - **Selesai jika:** data status diambil dari sumber aman dan gagal secara anggun.

- [ ] **P3-08 · Easter egg / mode CRT** — `Effort: S` · `Dampak: Rendah`
  - Mis. Konami code atau tombol tersembunyi mengaktifkan mode CRT (scanline, phosphor) atau pesan terminal lucu; nonaktif saat reduced-motion.
  - **Selesai jika:** tidak mengganggu penggunaan normal dan dapat dimatikan.

---

## 4. Pilihan Arah Pengembangan

Tiga paket yang bisa dipilih. Semua paket tetap menyelesaikan P0 kecuali disebut lain.

| Aspek | **Opsi A — Static++** (Rekomendasi jangka pendek) | **Opsi B — Backend Ringan** | **Opsi C — Rebuild SSG** |
| --- | --- | --- | --- |
| Inti | Tetap statis; artikel via Git CMS; komentar pihak ketiga; form endpoint | Pertahankan UI sekarang; Supabase/Firebase untuk auth, DB, storage | Tulis ulang dengan Astro/Eleventy + Markdown/MDX |
| Auth & owner | Tidak ada auth sendiri; owner = pemilik repo/CMS | Auth nyata + RLS; role owner/reader | Auth via provider atau tanpa akun (Giscus) |
| Artikel | Keystatic/Decap → commit → auto-deploy | Tabel `articles` + editor di admin | Konten Markdown di repo, bisa pakai CMS Git |
| Komentar | Giscus (GitHub Discussions) | Tabel `comments` + moderasi di admin | Giscus atau backend ringan |
| Form kontak | Formspree/Web3Forms/Resend | Serverless function + DB | Form endpoint + DB opsional |
| Effort total | M (1–2 minggu) | L (3–5 minggu) | L–XL (4–8 minggu) |
| Biaya | Rp0 | Rp0–150 rb/bln | Rp0–100 rb/bln |
| Kelebihan | Paling cepat aman, tanpa biaya, minim perawatan | Fitur admin/komunitas yang sudah ada tetap hidup & tersinkron | Performa & SEO terbaik, URL bersih, OG image otomatis |
| Kekurangan | Fitur signup/admin lokal dibuang atau jadi demo | Perlu belajar/merawat backend, RLS, backup | Menulis ulang komponen; kehilangan sebagian investasi UI saat ini |
| Item checklist yang relevan | P0-01 s.d. P0-08, P1-03, P1-06, P1-07, P2-10, P1-12 | P0-01, P0-02, P1-01, P1-02, P1-08 s.d. P1-11, P2-01 | P0-03 s.d. P0-07, P0-01, P1-01, P1-04 s.d. P1-06, P2-05 |

**Rekomendasi:** mulai dengan **Opsi A** untuk segera membuat situs layak publik dan mengumpulkan traffic nyata; siapkan Opsi B bila fitur komunitas (akun, komentar, admin) terbukti dipakai. Opsi C paling masuk akal bila target utama adalah SEO artikel jangka panjang.

---

## 5. Matriks Prioritas (Dampak × Effort)

| | **Effort kecil (S)** | **Effort besar (M–XL)** |
| --- | --- | --- |
| **Dampak tinggi** | **Quick Wins:** P0-03, P0-06, P0-08, P1-05, P2-09 | **Proyek utama:** P0-01, P0-02, P0-04, P0-05, P1-06, P1-07, P1-12 (implementasi) |
| **Dampak sedang–rendah** | **Isi jeda:** P1-03, P2-01, P2-04, P2-08, P3-08 | **Pertimbangkan nanti:** P1-08, P1-09, P2-05, P2-10, P3-02, P3-06 |

---

## 6. Urutan Eksekusi yang Disarankan

| Sprint | Fokus | Item | Output yang terlihat |
| --- | --- | --- | --- |
| **Sprint 0** (Minggu 1) | Aman & rapi untuk publik | P0-03, P0-04, P0-05, P0-06, P0-07, P0-08, P1-13 (dasar) | ✅ **Selesai 19 Des 2026:** tanpa CDN, Lighthouse A11y/BP/SEO 100, CI/CD & rollback siap, live di <https://deon2817.github.io/Fajar-Dwi-Putra/>, tautan placeholder hilang, halaman legal tersedia, jalur klaim owner ditutup. Sisa: konfirmasi klaim Q8 |
| **Sprint 1** (Minggu 2–3) | Inti bisnis: inquiry & auth aman | P0-01 (Opsi A/B), P0-02, P1-03, P1-10 (dasar) | Form masuk email, data bisa di-backup, auth nyata menggantikan demo lokal. **Butuh keputusan Q1 & Q4** |
| **Sprint 2** (Minggu 4–6) | Kualitas konten | P1-01, P1-02, P1-04, P1-05, P1-06, P1-12 | Artikel bisa diedit & dicari, studi kasus punya URL |
| **Sprint 3** (Minggu 7–8) | Bukti sosial & komunitas | P1-07, P1-08, P1-09, P1-11 | CV, testimoni, akun & moderasi lengkap |
| **Sprint 4+** | Pertumbuhan | Pilih dari P2/P3 | Analytics, newsletter, PWA, eksperimen |

---

## 7. C. Gate Rilis (Definition of Done)

Centang semuanya sebelum situs diumumkan ke publik:

- [ ] **C1** Semua item P0 selesai, atau ditunda dengan keputusan tertulis di PRD. — *Status: 5/8 penuh (P0-03/04/05/07/08); P0-01, P0-02, P0-06 sebagian dengan keputusan sementara tercatat di PRD §16.1.*
- [x] **C2** Build produksi tidak memuat CDN runtime; konsol bersih dari warning Tailwind. — *Diverifikasi `npm run test:smoke` + browser.*
- [ ] **C3** Lighthouse semua halaman: Performance ≥ 90, Accessibility ≥ 95, Best Practices ≥ 95, SEO ≥ 95 (mobile & desktop). — *A11y/BP/SEO = 100 di semua rute; Performance belum diukur.*

> Catatan: Lighthouse di lingkungan otomasi ini hanya mengukur Accessibility, Best Practices, dan SEO (bukan benchmark Performance). Skor A11y/BP/SEO = 100 untuk beranda, articles, detail, privacy, terms, login, signup, admin, write, dan 404.

- [x] **C4** Uji keyboard-only lolos untuk skip link, menu, modal, form kontak, artikel, auth, admin. — *Diverifikasi di Chromium via otomasi (fokus, Tab trap, ESC, restore fokus, submit form).*
- [ ] **C5** Uji pembaca layar dasar (NVDA/VoiceOver) untuk alur utama. — *Belum diuji manual dengan screen reader.*
- [x] **C6** Tidak ada tautan placeholder (LinkedIn, dsb.). — *LinkedIn disembunyikan sampai URL asli diisi; tidak ada `linkedin.com` generik.*
- [ ] **C7** Semua klaim (uptime, response time, skill, ketersediaan) terverifikasi pemilik. — *Menunggu jawaban Q8; skill sudah berlabel "self-assessed".*
- [ ] **C8** Form kontak teruji end-to-end sampai email masuk, termasuk anti-spam. — *Validasi, honeypot, POST endpoint, dan fallback mailto sudah teruji lokal/unit; email end-to-end menunggu endpoint nyata (Q4).*
- [ ] **C9** Tidak ada jalur client-side untuk menjadi owner; akun uji biasa tidak bisa mengakses admin. — *Eskalasi lewat signup sudah ditutup & reader tidak bisa membuka admin; namun data localStorage masih bisa dimanipulasi karena belum ada backend (Q1).*
- [ ] **C10** Backup/export data tersedia dan pernah diuji restore. — *Belum (P1-03).*
- [x] **C11** Halaman 404, privacy policy, dan terms tersedia & tertaut. — *`#/privacy`, `#/terms`, dan 404 (termasuk `dist/404.html`) tersedia.*
- [ ] **C12** Tampilan dicek di lebar 360, 390, 768, 1024, dan 1440 px. — *Baru dicek di viewport otomasi (±1000 px); breakpoint Tailwind responsif.*
- [ ] **C13** Diuji di Chrome, Firefox, Edge, dan Safari versi terbaru. — *Baru Chromium.*
- [x] **C14** Push ke `main` → build & deploy otomatis; prosedur rollback terdokumentasi. — *Push `57b16d0` → [run 50468586790](https://github.com/Deon2817/Fajar-Dwi-Putra/actions/runs/50468586790) sukses (verify + deploy); live di <https://deon2817.github.io/Fajar-Dwi-Putra/>; rollback di README.*
- [ ] **C15** Analytics/error monitoring aktif (jika dipakai) dan berjalan setelah consent. — *Belum ada analytics (Q6).*
- [x] **C16** README, PRD, dan checklist sinkron dengan kondisi terbaru. — *Diperbarui 19 Des 2026.*
