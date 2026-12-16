# Fajar Dwi Putra Personal Portfolio

Portfolio statis modular untuk **Fajar Dwi Putra / Deon2817** — IT Infrastructure & R&D Engineer. Project ini direstrukturisasi dari single `index.html` menjadi struktur project yang lebih rapi dan mudah dijalankan di laptop lain.

- **Primary role:** IT Infra & R&D Engineer
- **Academic track:** Institut Teknologi Tangerang Selatan (ITTS) — B.Sc. Information Technology
- **Fokus:** multi-site networking, Proxmox VE, Wazuh SIEM, n8n + local Ollama, dan web deployment

## Menjalankan di lokal

```bash
npm install
npm run dev
```

Buka URL yang ditampilkan Vite, biasanya:

```text
http://127.0.0.1:5173
```

## Build produksi

```bash
npm run build
npm run preview
```

Hasil build ada di folder `dist/`.

## Struktur folder

Struktur ini terinspirasi dari struktur Laravel pada artikel Proweb:

```text
app/
  Data/                 Data portfolio yang dirender ke halaman
  Http/Controllers/     Placeholder jika nanti migrasi ke backend
bootstrap/              Inisialisasi interaksi browser
config/                 Konfigurasi aplikasi/site
public/                 Aset publik statis, termasuk config browser CDN
resources/
  css/                  Source CSS
  js/                   Source JavaScript dan komponen UI
routes/                 Daftar section/navigasi halaman
database/               Placeholder migrasi/seeder jika nanti memakai backend
tests/                  Placeholder testing
index.html              Entry point Vite
vite.config.js          Konfigurasi Vite
package.json            Script dan dependency Node.js
```

## File penting

- `app/Data/portfolio.js` — konten utama portfolio (hero, works, services, about, FAQ). Academic track ITTS ada di `hero.specs`.
- `resources/js/components/` — komponen tampilan.
- `bootstrap/app.js` — menu, filter, modal, form, toast, dan animasi skill bar.
- `resources/css/app.css` — style custom.
- `routes/web.js` — daftar navigasi section.
- `config/site.js` — identitas website.

## Deploy

Jalankan `npm run build`, lalu deploy isi folder `dist/` ke hosting statis atau GitHub Pages (misalnya melalui branch `gh-pages`).
