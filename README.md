# Fajar Dwi Putra Personal Portfolio

Portfolio statis modular untuk Fajar Dwi Putra / Deon2817. Project ini dibuat ulang dari single `index.html` menjadi struktur project yang lebih rapi dan mudah dijalankan di laptop lain.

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
public/                 Aset publik statis, termasuk config browser CDNesources/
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

- `app/Data/portfolio.js` — konten utama portfolio.
- `resources/js/components/` — komponen tampilan.
- `bootstrap/app.js` — menu, filter, modal, form, toast, dan animasi skill bar.
- `resources/css/app.css` — style custom.
- `routes/web.js` — daftar navigasi section.
- `config/site.js` — identitas website.

