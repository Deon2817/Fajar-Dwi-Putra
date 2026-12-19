# PRD — Personal Portfolio & Engineering Journal

**Fajar Dwi Putra** · `FAJAR_` · [@DEON2817](https://github.com/Deon2817)

| Field | Nilai |
| --- | --- |
| ID Dokumen | PRD-001 |
| Versi | 1.1 — Sprint 0 selesai (sebagian P0 tersisa keputusan owner) |
| Tanggal | 19 Desember 2026 |
| Pemilik Produk | Fajar Dwi Putra (Owner / Admin) |
| Status Produk | v1.1 — Situs statis live di <https://deon2817.github.io/Fajar-Dwi-Putra/> (GitHub Pages via Actions): build tanpa CDN, SEO, a11y, CI/CD, halaman legal, dan penutupan eskalasi klaim owner. Backend auth & endpoint inquiry belum aktif (menunggu §16) |
| Basis Analisis | Kode sumber terbaru + verifikasi browser `http://127.0.0.1:5173` & live Pages + Lighthouse (A11y/Best Practices/SEO = 100 di semua rute) + `npm run verify` + run CI/deploy 50468586790 |
| Dokumen Terkait | [`FEATURE-CHECKLIST.md`](./FEATURE-CHECKLIST.md) |

---

## 1. Ringkasan Eksekutif

Situs ini adalah **portofolio pribadi sekaligus jurnal teknis** milik Fajar Dwi Putra, IT Infrastructure & R&D Engineer yang berfokus pada multi-site networking, Proxmox VE, Wazuh SIEM, otomasi AI self-hosted (n8n + Ollama), dan pengembangan web produksi.

Saat ini situs sudah berjalan sebagai **aplikasi statis single-page berbasis Vite + Vanilla JavaScript** dengan dua lapis pengalaman:

1. **Portofolio publik** — Hero, Selected Works (dengan filter & modal studi kasus), Services, Process, About, FAQ, dan Contact.
2. **Engineering Journal** — daftar artikel, halaman baca, komentar pembaca, pendaftaran akun, serta *owner-only admin console* untuk mengelola artikel, komentar, akun pembaca, dan password.

Kesimpulan utama dari analisis:

- **Kekuatan:** identitas visual kuat dan konsisten (obsidian + aksentrik oranye + volt), arsitektur konten sudah dipisahkan ke `app/Data` & `config`, alur Journal → komentar → signup → auto-post sudah dirancang rapi, dan seluruh fitur berjalan tanpa error konsol.
- **Celah terbesar (kondisi awal):** lapisan akun/admin saat ini **hanya simulasi di browser (localStorage)** dan belum layak disebut aman untuk publik; form kontak belum benar-benar mengirim data; situs masih bergantung pada CDN runtime; metadata SEO, aksesibilitas dialog, dan pipeline deploy belum lengkap.
- **Status Sprint 0 (v1.1):** P0-03, P0-04, P0-05, P0-06 (kecuali verifikasi klaim & URL LinkedIn), P0-07, dan P0-08 sudah dikerjakan; CI & deploy GitHub Pages sukses dan situs live di <https://deon2817.github.io/Fajar-Dwi-Putra/>. P0-01 ditutup sementara dengan menolak signup email owner, memisahkan role `owner`/`reader`, dan menyediakan mode demo lokal eksplisit — otorisasi server belum ada sampai arah backend dipilih. P0-02 sudah memvalidasi seluruh field, mengirim JSON ke `VITE_INQUIRY_ENDPOINT` bila dikonfigurasi, dan fallback `mailto:` lengkap; email end-to-end menunggu endpoint nyata.
- **Rekomendasi:** selesaikan keputusan terbuka di §16 (Q1, Q2, Q4, Q8) lalu lanjut ke P1 sesuai urutan checklist.

---

## 2. Latar Belakang & Pernyataan Masalah

### 2.1 Konteks

Fajar bekerja penuh waktu sebagai IT Infrastructure & R&D Engineer, mengambil studi S1 Teknologi Informasi di ITTS, dan aktif menerima proyek freelance (infrastruktur jaringan, keamanan, otomasi, web). Portofolio ini menjadi "kartu nama digital" yang harus melayani tiga fungsi sekaligus:

- **Kredibilitas teknis** bagi perekrut, klien, dan jaringan profesional.
- **Kanal akuisisi** proyek (inquiry → diskusi → kerja sama).
- **Ruang berbagi pengetahuan** (artikel teknis + diskusi pembaca) yang membangun otoritas.

### 2.2 Masalah yang Ingin Diselesaikan

| # | Masalah | Dampak jika tidak diselesaikan |
| --- | --- | --- |
| M1 | Kredibilitas keahlian tersebar dan sulit dibuktikan dalam satu tempat | Perekrut/klien tidak mendapat gambaran utuh dalam < 2 menit |
| M2 | Tidak ada kanal inquiry yang benar-benar bekerja | Prospek hilang; pemilik tidak tahu ada yang menghubungi |
| M3 | Artikel teknis hanya tersimpan di catatan pribadi | Kurang *proof of work* dan jangkauan organik |
| M4 | Fitur komunitas (akun, komentar, admin) dibangun di atas localStorage | Kehilangan data, tidak sinkron antar perangkat, risiko keamanan |
| M5 | Situs bergantung pada layanan pihak ketiga saat runtime | Tampilan bisa rusak/lambat bila CDN diblokir atau berubah |

---

## 3. Tujuan Produk

### 3.1 Goals

| ID | Tujuan | Indikator |
| --- | --- | --- |
| G1 | Menyampaikan profil dan keahlian dalam ≤ 2 menit membaca | Pengunjung mencapai section Works/About/Contact |
| G2 | Menghasilkan inquiry proyek yang berkualitas | Form kontak berfungsi + minimal 2 inquiry/bulan (usulan) |
| G3 | Menjadi bukti kompetensi melalui studi kasus & artikel | 8 artikel dalam 3 bulan pertama (usulan) |
| G4 | Menjaga situs tetap murah, cepat, dan mudah dirawat oleh satu orang | Hosting statis, Lighthouse ≥ 95, publikasi artikel < 10 menit |
| G5 | Membangun interaksi pembaca yang sehat | Komentar sah tanpa spam; akun pembaca dapat dikelola owner |
| G6 | Memenuhi standar dasar keamanan, privasi, dan aksesibilitas | Lolos gate rilis di checklist |

### 3.2 Non-Goals (bukan tujuan versi ini)

- Bukan platform blogging multi-penulis atau media publikasi.
- Bukan toko online / sistem pembayaran.
- Bukan aplikasi SaaS; tidak ada dashboard untuk klien.
- Tidak mengejar fitur berat (chat real-time, video streaming) sebelum ada kebutuhan nyata.
- Tidak mengganti desain visual yang sudah ada pada fase stabilisasi.

---

## 4. Persona & Kebutuhan

| Persona | Profil | Kebutuhan Utama | Perjalanan di Situs |
| --- | --- | --- | --- |
| **Fajar** (Owner/Admin) | Engineer sibuk, menulis artikel sesekali | Publikasi cepat, moderasi komentar, ganti password, data tidak hilang | `#/login` → `#/write` / `#/admin` |
| **Rina** (Hiring Manager / Recruiter) | Mencari bukti kompetensi dalam waktu singkat | Ringkasan peran, skill, pengalaman, studi kasus dengan hasil terukur, CV | Home → Hero → Works → About → Contact |
| **Budi** (Calon Klien Teknis) | CTO/Manajer IT UMKM atau perusahaan | Memahami layanan, proses kerja, bukti proyek, cara menghubungi yang mudah | Home → Services → Process → Works → Contact |
| **Raka** (Pembaca / Sesama Engineer) | Tertarik networking, security, automation | Artikel yang dalam, bisa berkomentar, tidak dipaksa daftar sebelum membaca | `#/articles` → detail → komentar → signup |

**Kebutuhan lintas persona:** loading cepat di jaringan Indonesia, tampilan baik di ponsel, bahasa yang jelas, dan tautan kontak yang benar.

---

## 5. Value Proposition & Diferensiasi

- **Spesialisasi jelas:** irisan *infrastructure + cybersecurity + self-hosted AI automation + web production* — bukan portofolio full-stack generik.
- **Bahasa visual khas:** estetika "engineering terminal / blueprint" (grid, monospace, penomoran `// 01`, oranye sinyal, volt). Konsisten dan mudah diingat.
- **Show, not tell:** angka nyata (4 fasilitas, 99.9% uptime, 100% self-hosted), stack spesifik, dan studi kasus dengan highlight arsitektur.
- **Local-first journal:** situs tidak sekadar CV; ada artikel, diskusi, dan admin console yang mencerminkan cara pemilik bekerja.

---

## 6. Ruang Lingkup & Status Rilis

| Lingkup | Isi | Status |
| --- | --- | --- |
| **In scope v1.0 (sudah ada)** | Satu halaman portofolio, routing hash, Journal (daftar/detail/tulis), akun pembaca demo, komentar, admin console demo, form inquiry | Berjalan |
| **In scope v1.1 (wajib sebelum publikasi)** | Semua item prioritas **P0** di checklist: keamanan auth/owner, pengiriman form, build tanpa CDN, SEO teknis, aksesibilitas, konsistensi konten, CI/CD, privasi dasar | Sebagian besar selesai — lihat status di [`FEATURE-CHECKLIST.md`](./FEATURE-CHECKLIST.md); sisa: backend auth (Q1), endpoint inquiry nyata + auto-reply (Q4), URL LinkedIn & verifikasi klaim (Q8) |
| **In scope v1.2 (kualitas inti)** | Item **P1**: edit/draft artikel, backup/export, pencarian, moderasi, auth lengkap, opsi bahasa, QA otomatis | Belum |
| **Out of scope saat ini** | Multi-penulis, monetisasi, PWA penuh, AI assistant, integrasi Webmentions | Ditunda |

---

## 7. Arsitektur Informasi & Rute

### 7.1 Halaman Beranda (`#home`)

Urutan section yang dirender saat ini (sudah diselaraskan dengan nomor menu):

| Urutan Render | Section ID | Label di UI | Di Menu? |
| --- | --- | --- | --- |
| 1 | `home` | `// 01 — Engineering statement` | Ya (01) |
| 2 | `latest-articles` | Latest Articles (strip tanpa nomor) | — |
| 3 | `works` | `02 /Works — Case studies` | Ya (02) |
| 4 | `services` | `03 /Services — Capabilities` | Ya (03) |
| 5 | `about` | `04 /About — Profile` | Ya (04) |
| 6 | `process` | `05 /Process — Methodology` | Ya (05) |
| 7 | `faq` | `06 /FAQ — Clarifications` | Ya (06) |
| 8 | `contact` | `07 /Contact — Initiate` | Ya (07) |
| — | (halaman terpisah) | `08 /Articles` → `#/articles` | Ya (08) |

> ✅ **Status:** urutan render = urutan penomoran menu; FAQ sudah bernomor dan masuk menu (P0-06 selesai). Strip *Latest Articles* adalah elemen beranda tanpa nomor yang tidak termasuk urutan section utama.

### 7.2 Rute Subhalaman (Hash Router)

| Rute | Halaman | Akses |
| --- | --- | --- |
| `#/articles` | Daftar artikel & catatan | Publik |
| `#/articles/:id` | Detail artikel + diskusi | Publik (komentar perlu login) |
| `#/write` | Form tulis artikel | Owner |
| `#/login` | Masuk | Publik |
| `#/signup` | Daftar akun pembaca | Publik |
| `#/admin` | Admin console (demo lokal) | Owner |
| `#/privacy` | Privacy Policy | Publik |
| `#/terms` | Terms of Use | Publik |
| lainnya | Halaman 404 (noindex) | Publik |

**Navigasi utama** tersedia di header (email copy, jam WIB, status ketersediaan, auth, tautan Articles & GitHub, tombol Menu) dan overlay menu fullscreen (8 entri ber-nomor + catatan, tautan sosial, auth). Footer memuat tautan section, `#/articles`, `#/privacy`, `#/terms`, dan tombol kembali ke atas. Tautan LinkedIn hanya dirender bila `VITE_LINKEDIN_URL` diisi.

---

## 8. Kebutuhan Fungsional

Legenda status: ✅ Ada & berfungsi · 🟡 Sebagian / ada catatan · ❌ Belum ada.
Prioritas memakai MoSCoW: **Must** (wajib), **Should** (sebaiknya), **Could** (boleh).

### 8.1 Shell, Navigasi & Routing

| ID | Kebutuhan | Prioritas | Status | Kriteria Penerimaan |
| --- | --- | --- | --- | --- |
| FR-NAV-01 | Header menampilkan email (klik = salin), jam Jakarta live (WIB), indikator ketersediaan, area auth, tautan Articles & GitHub | Must | ✅ | Jam berdetak tiap detik; salin email memunculkan toast |
| FR-NAV-02 | Overlay menu fullscreen berisi seluruh section bernomor; tutup via tombol, ESC, atau klik tautan; scroll body terkunci | Must | ✅ | `role="dialog"`, `aria-modal`, fokus awal ke tombol Close, Tab terperangkap, latar `inert`, fokus kembali ke tombol Menu |
| FR-NAV-03 | Routing hash untuk section beranda & subhalaman; rute tak dikenal menampilkan 404 | Must | ✅ | `#/tidak-ada` menampilkan halaman 404 dengan CTA ke artikel |
| FR-NAV-04 | Urutan dan penomoran section konsisten antara halaman dan menu; FAQ punya nomor atau entri menu | Should | ✅ | Render: Home 01 → Works 02 → Services 03 → About 04 → Process 05 → FAQ 06 → Contact 07; Articles 08 di menu |
| FR-NAV-05 | Setiap subhalaman memiliki landmark `<main>`, judul dokumen unik, dan tautan kembali | Must | ✅ | `<main id="main-content">` membungkus beranda & subhalaman; `document.title`, description, canonical, OG, dan JSON-LD rute diperbarui via `lib/seo.js` |
| FR-NAV-06 | Footer menampilkan brand, hak cipta, tautan section, dan tombol kembali ke atas | Could | ✅ | Tahun dinamis; tautan section, Privacy, Terms; tombol scroll mulus ke atas |
| FR-NAV-07 | Tersedia *skip-to-content link* dan manajemen fokus pada menu overlay | Must | ✅ | Skip link terlihat saat fokus, memindahkan fokus ke `#main-content`; fokus terperangkap di menu dan kembali ke pemicu saat ditutup |

### 8.2 Hero

| ID | Kebutuhan | Prioritas | Status | Kriteria Penerimaan |
| --- | --- | --- | --- | --- |
| FR-HERO-01 | Menampilkan 3 peran, handle, headline typewriter (`FAJAR` → `DWI` → `PUTRA`) yang menghormati `prefers-reduced-motion` | Must | ✅ | Saat reduced-motion aktif, headline statis "FAJAR" |
| FR-HERO-02 | Statement, ringkasan, CTA "Start a project" → `#contact`, "See selected works" → `#works` | Must | ✅ | Klik CTA menggulir ke section tujuan |
| FR-HERO-03 | Kartu `SYS.SPEC // NODE-01` berisi 5 baris spesifikasi + status; tautan GitHub, LinkedIn, salin email | Must | ✅ | GitHub & salin email tampil; LinkedIn hanya dirender bila `VITE_LINKEDIN_URL` diisi sehingga tidak ada tautan placeholder |
| FR-HERO-04 | Marquee ticker keahlian berjalan mulus dan berhenti saat reduced-motion | Could | ✅ | Tidak ada layout shift; konten terbaca tanpa animasi |

### 8.3 Works (Studi Kasus)

| ID | Kebutuhan | Prioritas | Status | Kriteria Penerimaan |
| --- | --- | --- | --- | --- |
| FR-WORK-01 | Menampilkan studi kasus dari data: tag, tahun, metrik/fakta, judul, ringkasan, stack | Must | ✅ | 5 studi kasus ter-render dari `app/Data/portfolio.js` |
| FR-WORK-02 | Filter kategori: All, Infra & DevOps, Cybersecurity, Web & AI; mendukung multi-kategori (`infra security`) | Must | ✅ | Filter menyembunyikan/menampilkan kartu yang tepat |
| FR-WORK-03 | Kartu membuka modal detail (scope, highlight, stack); tutup via tombol, backdrop, ESC; scroll terkunci | Must | ✅ | Body tidak dapat di-scroll saat modal terbuka; kartu dapat diaktifkan dengan Enter/Space |
| FR-WORK-04 | Modal semantik & aksesibel: `role="dialog"`, `aria-modal`, focus trap, fokus kembali ke kartu pemicu | Must | ✅ | `aria-labelledby`/`aria-describedby`, fokus awal ke tombol Close, Tab terperangkap, latar `inert`, fokus kembali ke kartu pemicu |
| FR-WORK-05 | Setiap studi kasus punya URL permanen sendiri dengan konten lengkap (latar, peran, hasil terukur, visual asli) | Should | ❌ | `#/works/:slug` dapat dibagikan dan diindeks |
| FR-WORK-06 | Filter tersinkron ke URL agar hasil filter dapat dibagikan | Could | ❌ | Reload mempertahankan filter aktif |

### 8.4 Services & Process

| ID | Kebutuhan | Prioritas | Status | Kriteria Penerimaan |
| --- | --- | --- | --- | --- |
| FR-SVC-01 | Menampilkan 3 layanan (kode, judul, deskripsi, 4 poin kemampuan) | Must | ✅ | Data dari `services` |
| FR-SVC-02 | Tombol "Start a project" memilih layanan terkait di form kontak lalu menggulir ke `#contact` | Must | ✅ | Nilai `<select>` berubah sesuai layanan |
| FR-PRC-01 | Menampilkan 3 fase proses (Discover & Audit, Architect & Harden, Deploy & Observe) beserta output | Should | ✅ | Ikon & label fase tampil |

### 8.5 About, Skills & FAQ

| ID | Kebutuhan | Prioritas | Status | Kriteria Penerimaan |
| --- | --- | --- | --- | --- |
| FR-ABT-01 | Narasi profil: lead + 2 paragraf | Must | ✅ | Teks dari data, konsisten dengan Hero |
| FR-ABT-02 | 3 fakta kunci (Sites, Uptime, Self-hosted) | Should | ✅ | Angka dapat diverifikasi pemilik |
| FR-ABT-03 | Timeline pengalaman & pendidikan (4 entri) | Must | ✅ | Urut kronologis; institusi & peran sesuai |
| FR-ABT-04 | 5 skill bar beranimasi saat masuk viewport + daftar tag teknologi | Should | ✅ | Label "Self-assessed" + catatan "not audited certifications"; tag stack diambil dari `about.stackTags` di `app/Data` |
| FR-FAQ-01 | Akordeon FAQ 4 item; hanya satu item terbuka pada satu waktu | Should | ✅ | Klik item terbuka menutup item tersebut |
| FR-FAQ-02 | FAQ dapat ditautkan langsung (`#faq`) dan konsisten dengan navigasi | Could | ✅ | FAQ bernomor `06` dan tercantum di menu overlay |

### 8.6 Contact & Inquiry

| ID | Kebutuhan | Prioritas | Status | Kriteria Penerimaan |
| --- | --- | --- | --- | --- |
| FR-CNT-01 | Info kontak langsung: salin email, GitHub, lokasi & zona waktu | Must | ✅ | Tombol salin berfungsi |
| FR-CNT-02 | Form inquiry: nama*, email*, layanan (3 layanan + konsultasi), engagement scope (4 opsi), brief proyek* | Must | ✅ | Semua field tampil dan dapat diisi |
| FR-CNT-03 | Validasi field wajib, pesan konfirmasi, toast, reset form | Must | ✅ | Semua field termasuk `#project-details` divalidasi (`lib/inquiry.js`), fokus pindah ke field pertama yang salah, error `role="alert"`, honeypot anti-spam |
| FR-CNT-04 | Pengiriman nyata: brief terkirim ke email/penyimpanan; proteksi spam; status sukses/gagal; auto-reply | Must | 🟡 | Kode siap: POST JSON ke `VITE_INQUIRY_ENDPOINT` (diuji unit test) atau fallback draft `mailto:` berisi brief lengkap dengan konfirmasi eksplisit. Belum teruji end-to-end & auto-reply belum ada sampai endpoint dipilih (Q4) |
| FR-CNT-05 | Inquiry tersimpan dan dapat dilihat/ditandai di admin | Should | ❌ | Daftar inquiry muncul di `#/admin` dengan status |
| FR-CNT-06 | Kanal alternatif (WhatsApp / booking) dan ekspektasi respons yang faktual | Could | ❌ | Tautan/testimoni sesuai kenyataan |

### 8.7 Journal / Articles

| ID | Kebutuhan | Prioritas | Status | Kriteria Penerimaan |
| --- | --- | --- | --- | --- |
| FR-ART-01 | Daftar artikel: cover, tanggal, jumlah komentar, tag, judul, excerpt, penulis | Must | ✅ | 4 artikel seed tampil |
| FR-ART-02 | Halaman detail: cover, metadata, excerpt, konten (paragraf, `##`, `![caption](url)`), seluruh teks di-escape | Must | ✅ | Tidak ada HTML injection dari konten/komentar |
| FR-ART-03 | Cover otomatis berdasarkan kata kunci topik bila tidak diunggah | Should | ✅ | Artikel tanpa cover mendapat SVG yang relevan |
| FR-ART-04 | Diskusi: daftar komentar (inisial, nama, minat, waktu, isi) + form komentar (maks 2000, wajib login) | Must | ✅ | Komentar tersimpan dan tampil berurutan |
| FR-ART-05 | Owner dapat menulis artikel (judul, excerpt, tag ≤ 6, cover URL/upload, konten) dengan validasi | Must | ✅ | Artikel tersimpan dengan ID unik dan tampil di daftar |
| FR-ART-06 | Edit artikel, draft/publish, preview, jadwal terbit, slug yang terbaca | Should | ❌ | Artikel dapat diubah tanpa menghapus & membuat ulang |
| FR-ART-07 | Pencarian, filter tag, pagination/load more | Should | ❌ | Pengguna dapat menemukan artikel lama dengan cepat |
| FR-ART-08 | Reading time, artikel terkait, tombol bagikan, RSS/Atom feed | Could | ❌ | Feed valid dapat dilanggan |
| FR-ART-09 | Blok konten tambahan: kode, daftar, tautan, kutipan | Should | ❌ | Artikel teknis dapat memuat contoh kode |
| FR-ART-10 | Owner dapat menghapus komentar dari halaman artikel; penulis dapat mengedit/menghapus komentarnya sendiri | Could | ❌ | Aksi modurasi tersedia di tempat |

### 8.8 Membership & Autentikasi

| ID | Kebutuhan | Prioritas | Status | Kriteria Penerimaan |
| --- | --- | --- | --- | --- |
| FR-AUTH-01 | Signup: nama, email, minat layanan, password + konfirmasi (hint live), validasi, sesi otomatis | Must | 🟡 | Berfungsi di localStorage — **demo, belum aman** (lihat FR-AUTH-04/07) |
| FR-AUTH-02 | Login / logout; sesi tersimpan | Must | 🟡 | Berfungsi di localStorage — demo |
| FR-AUTH-03 | Komentar tamu disimpan di `sessionStorage`, otomatis terbit setelah signup/login | Should | ✅ | Alur guest → signup → komentar tampil tanpa mengetik ulang |
| FR-AUTH-04 | Otorisasi owner ditegakkan di server; akun owner tidak dapat diklaim publik | Must | 🟡 | Sementara (P0-01 interim): signup publik menolak email owner (case-insensitive) dan selalu membuat role `reader`; `isOwner()` mensyaratkan role `owner` + email owner; akun owner lama dimigrasikan dari nama+email; mode demo lokal diaktifkan eksplisit via tombol "Enter owner console (demo)". Otorisasi server menunggu keputusan Q1 |
| FR-AUTH-05 | Reset password, verifikasi email, rate limiting, kedaluwarsa sesi, "remember me" | Must | ❌ | Alur pemulihan akun tersedia & aman |
| FR-AUTH-06 | Kelola profil (ubah nama/minat/password) dan hapus akun | Could | ❌ | Pengguna dapat menghapus datanya sendiri |
| FR-AUTH-07 | Password disimpan dengan KDF kuat (bcrypt/argon2) di server; sesi httpOnly + Secure + SameSite | Must | ❌ | Tidak ada hash password yang bisa dibaca klien |

### 8.9 Admin Console

| ID | Kebutuhan | Prioritas | Status | Kriteria Penerimaan |
| --- | --- | --- | --- | --- |
| FR-ADM-01 | Guard: non-owner melihat layar "Admin access required" dengan aksi masuk / ganti akun | Must | 🟡 | Tampilan benar, tetapi otorisasi masih client-side (lihat FR-AUTH-04) |
| FR-ADM-02 | Ringkasan statistik: jumlah artikel, komentar, akun pembaca | Should | ✅ | Angka sesuai data |
| FR-ADM-03 | Kelola artikel: lihat, buka, hapus (konfirmasi + hapus komentar terkait) | Must | 🟡 | Berfungsi, tetapi data hanya lokal di browser owner |
| FR-ADM-04 | Kelola komentar: daftar terbaru, tautan artikel, hapus | Must | 🟡 | Berfungsi, tetapi data hanya lokal |
| FR-ADM-05 | Daftar akun pembaca: nama, email, minat layanan, tanggal daftar | Should | 🟡 | Tampil; belum ada aksi (suspend/hapus) |
| FR-ADM-06 | Ubah password owner: current, baru, konfirmasi, hint live, error/success | Should | 🟡 | Berfungsi lokal; bergantung pada sesi yang bisa dipalsukan |
| FR-ADM-07 | Edit artikel & ubah status terbit dari admin | Should | ❌ | Owner dapat menyunting tanpa hapus-buat ulang |
| FR-ADM-08 | Kelola akun pembaca, inquiry, log aktivitas, export data | Should | ❌ | Aksi moderasi & ekspor tersedia |
| FR-ADM-09 | Statistik lanjutan (tren kunjungan, artikel populer) | Could | ❌ | Terhubung ke analytics |

### 8.10 Design System & Konten

| ID | Kebutuhan | Prioritas | Status | Kriteria Penerimaan |
| --- | --- | --- | --- | --- |
| FR-DS-01 | Token warna & tipografi konsisten: obsidian `#0A0A0A`, surface `#121212`, offwhite `#F4F4F5`, muted `#8E8E93`, accent `#FF4D00`, volt `#E5FF00`; Space Grotesk / Inter / JetBrains Mono | Must | ✅ | Tidak ada warna hard-coded di luar token (kecuali status) |
| FR-DS-02 | Pola grid/blueprint, marquee, scrollbar kustom, dukungan reduced-motion | Should | ✅ | Latar & animasi konsisten di semua halaman |
| FR-DS-03 | Konten portofolio terpusat di `app/Data` (hero, works, services, process, about, faq) dan `config/site.js` | Must | ✅ | Tag stack About di `about.stackTags`; tahun copyright footer dinamis; identitas, email, sosial, ketersediaan, response time, dan endpoint di `config/site.js` |
| FR-DS-04 | Aset brand lengkap: favicon, logo SVG, og-image 1200×630, apple-touch-icon, web manifest | Must | ✅ | `scripts/generate-brand-assets.mjs` menghasilkan favicon.svg/32/192/512, apple-touch-icon, `og-image.png`; `site.webmanifest` terpasang |
| FR-DS-05 | Dukungan bahasa Indonesia/Inggris (toggle) atau keputusan resmi English-only | Could | 🟡 | Situs masih English-only; keputusan bahasa (Q3) belum diambil, sementara dipertahankan English-only |

---

## 9. Kebutuhan Non-Fungsional

| ID | Kategori | Target Terukur | Kondisi Saat Ini (19 Des 2026) |
| --- | --- | --- | --- |
| NFR-PERF-01 | Performa | LCP ≤ 2,5 dtk (4G), CLS ≤ 0,1, INP ≤ 200 ms; skor performa ≥ 90 | Belum diukur dengan data lapangan. CDN runtime sudah dihapus (Tailwind, Lucide, font lokal via Fontsource) |
| NFR-PERF-02 | Bobot aset | JS awal ≤ 150 KB gzip; font & ikon dari origin sendiri; gambar lazy + format modern | Bundle build: JS ±146 KB (38,8 KB gzip) termasuk Lucide tree-shaken + ikon terpakai (20); CSS ±36,5 KB (9,2 KB gzip); font woff2 dari origin sendiri; semua ikon di-render lokal |
| NFR-A11Y-01 | Aksesibilitas | WCAG 2.2 AA; Lighthouse Accessibility 100 di semua halaman | **100** (Lighthouse) di beranda, articles, detail, privacy, terms, login, signup, admin, write, 404. Skip link, `<main>`, dialog semantik + focus trap + `inert`, kontras AA |
| NFR-SEO-01 | SEO | Lighthouse SEO ≥ 95; title/description unik per halaman; canonical; og-image; `robots.txt`; `sitemap.xml`; JSON-LD | **100** (Lighthouse) di semua rute diuji. `robots.txt`, `sitemap.xml`, canonical, `og:image` 1200×630, favicon/manifest, JSON-LD `Person`/`WebSite`/`FAQPage`/`BlogPosting`/`WebPage`; URL hash tetap tidak terindeks sebagai halaman terpisah |
| NFR-SEC-01 | Keamanan | Auth & otorisasi di server; password Argon2/bcrypt; sesi httpOnly+Secure+SameSite; rate limit; CSP; validasi server-side | Demo client-side: jalur klaim owner lewat signup ditutup, role `owner`/`reader` dipisah, owner demo eksplisit. Otorisasi tetap client-side (bukan batas keamanan nyata) dan hash masih SHA-256 sampai backend dipilih (Q1) |
| NFR-PRIV-01 | Privasi | Halaman kebijakan privasi; consent sebelum analytics; minimisasi data; hak hapus akun | `#/privacy` dan `#/terms` tersedia & tertaut di footer; belum ada analytics sehingga belum ada cookie/tracking; hak hapus akun lokal via hapus data situs di browser |
| NFR-REL-01 | Keandalan data | Data abadi lintas perangkat; backup; kegagalan kuota storage dilaporkan ke pengguna | Data hanya di localStorage browser yang sama; `writeJson` gagal saat artikel/komentar disimpan kini dilaporkan sebagai error; cover unggahan belum punya object storage (P1-02) |
| NFR-MAINT-01 | Maintainability | ESLint + Prettier, unit test store, smoke test build, CI | Tersedia: `npm run lint`, `npm run test` (Vitest, 24 test), `npm run test:smoke`, `npm run verify`, Prettier; workflow CI + deploy GitHub Pages; folder `database/` & `app/Http/Controllers` masih placeholder |
| NFR-COMPAT-01 | Kompatibilitas | 2 versi terakhir Chrome/Edge/Firefox/Safari; lebar 360 px–1440 px+ | Layout responsif Tailwind; diuji di Chromium (Playwright/desktop) pada 1000 px dan viewport lain belum diuji lintas browser |
| NFR-OBS-01 | Observabilitas | Analytics tanpa cookie (mis. Plausible/Umami) + error tracking | Belum ada (P2-01, menunggu keputusan consent Q6) |
| NFR-I18N-01 | Lokalisasi | Konten EN (default) + ID, atau keputusan resmi English-only | Sementara English-only; keputusan resmi Q3 belum diambil |
| NFR-COST-01 | Biaya | Hosting statis gratis/biaya rendah (GitHub Pages / Cloudflare Pages / Netlify) | Live di GitHub Pages: <https://deon2817.github.io/Fajar-Dwi-Putra/> (workflow CI/CD + deploy, `404.html`, `.nojekyll`); domain final menunggu Q2 |

---

## 10. Model Data & Penyimpanan

### 10.1 Entitas

| Entitas | Field | Aturan |
| --- | --- | --- |
| **User** | `id`, `name`, `email`, `serviceInterest`, `role`, `passwordHash`, `createdAt` | Nama ≥ 2 karakter; email valid & unik (lowercase); password ≥ 6 karakter; `role` = `owner` (hanya email owner, via migrasi data lama atau tombol demo eksplisit) atau `reader` (semua signup publik) |
| **Session** | `userId` | Disimpan sebagai string di localStorage (demo) |
| **Article** | `id`, `title`, `excerpt`, `content`, `coverImage`, `tags[]`, `author`, `authorId`, `createdAt` | Judul 4–140, excerpt 10–240, konten ≥ 20; tag ≤ 6 (default `Notes`); urut terbaru dulu |
| **Comment** | `id`, `articleId`, `userId`, `author`, `serviceInterest`, `body`, `createdAt` | Isi 1–2000 karakter; hanya untuk artikel yang ada |
| **PendingComment** (sessionStorage) | `articleId`, `body` | Dihapus setelah berhasil terbit |
| **Inquiry** (belum disimpan) | `name`, `email`, `service`, `scope`, `details`, `source`, `submittedAt` | Dikirim sebagai JSON ke `VITE_INQUIRY_ENDPOINT` bila diisi, atau menjadi draft `mailto:` lengkap. Penyimpanan/daftar di admin menunggu endpoint & P1-10 |

### 10.2 Kunci Penyimpanan Browser (kondisi saat ini)

| Kunci | Media | Isi |
| --- | --- | --- |
| `fajar_portfolio_users_v1` | localStorage | Array user termasuk `passwordHash` |
| `fajar_portfolio_session_v1` | localStorage | `userId` aktif |
| `fajar_portfolio_articles_v1` | localStorage | Artikel (seed + buatan owner) |
| `fajar_portfolio_comments_v1` | localStorage | Komentar (seed + pembaca) |
| `fajar_portfolio_pending_comment_v1` | sessionStorage | Draft komentar tamu |
| `fajar_portfolio_seed_version_v1` | localStorage | Versi seed saat ini `3` (migrasi menambah/menambal artikel seed) |

**Batasan:** kuota localStorage ±5 MB per origin. Cover yang diunggah dikonversi ke WebP (maks. 1280 px, kualitas 0,82) sebagai data URL dan disimpan di dalam artikel — beberapa unggahan dapat memenuhi kuota; kegagalan penyimpanan saat membuat artikel/komentar kini dilaporkan sebagai pesan error, tetapi belum ada pembersihan gambar yatim (P1-02).

### 10.3 Konten Statis (bukan database)

`app/Data/portfolio.js` (hero, works, services, process, about, faq), `app/Data/articles.js` (seed artikel & komentar), `config/site.js` (identitas, kontak, sosial), `routes/web.js` (daftar navigasi).

---

## 11. Alur Pengguna Utama

### 11.1 Owner Menerbitkan Artikel
1. Owner membuka `#/login` → klik **Enter owner console (demo)** (atau login dengan password owner yang sudah diset) → sesi owner aktif → tautan **Admin** muncul di header.
2. Buka `#/articles` → **Write article** (`#/write`).
3. Isi judul, excerpt, tag, cover (URL atau unggah file → dipotong & dikompres di browser), konten.
4. Submit → validasi store → artikel tersimpan → redirect ke `#/articles/:id` + toast.

### 11.2 Tamu Berkomentar (Pending Comment)
1. Tamu membuka artikel, menulis komentar, klik **Post comment**.
2. Belum login → komentar disimpan ke `sessionStorage` → redirect `#/signup`.
3. Isi nama, email, minat layanan, password + konfirmasi → akun dibuat, sesi aktif.
4. Komentar pending otomatis diterbitkan → redirect ke artikel + toast.

### 11.3 Pembaca Terdaftar Berkomentar
1. Login (`#/login`) → buka artikel → tulis komentar → **Post comment** → komentar tampil (urutan kronologis) + toast.

### 11.4 Owner Moderasi
1. `#/admin` → lihat statistik, daftar artikel, akun pembaca, semua komentar.
2. Hapus artikel → konfirmasi → artikel + komentarnya terhapus.
3. Hapus komentar → konfirmasi → komentar terhapus.
4. Ubah password → isi current, baru, konfirmasi → validasi → sukses.

### 11.5 Prospek Mengirim Inquiry (kondisi saat ini)
1. Klik **Start a project** (Hero / Services) → `#contact`, layanan terpilih otomatis.
2. Isi nama, email, layanan, scope, brief → submit.
3. Semua field divalidasi (termasuk brief ≥ 20 karakter); honeypot menghentikan bot secara diam-diam.
4. Bila `VITE_INQUIRY_ENDPOINT` diisi → JSON dikirim via POST; sukses = konfirmasi terkirim + reset form; gagal = draft email disiapkan sebagai fallback. Bila kosong → draft email lengkap dibuka di aplikasi email pengunjung dengan konfirmasi eksplisit "press Send".

---

## 12. Arsitektur Teknis & Batasan

### 12.1 Stack Saat Ini

| Lapisan | Teknologi | Catatan |
| --- | --- | --- |
| Bahasa & runtime | Vanilla JavaScript (ES Modules), Node `>= 22.12.0` | Tanpa framework UI |
| Build | Vite `^7.2.7` (terpasang 7.3.8), `npm run dev` / `build` / `preview` / `verify` | Port 5173, `outDir: dist`; build tanpa CDN: JS ±146 KB (38,8 KB gzip), CSS ±36,5 KB (9,2 KB gzip) + font woff2 lokal |
| Styling | Tailwind CSS `^3.4.19` via PostCSS (`tailwind.config.js`, `postcss.config.js`) + `resources/css/app.css` | Token warna/font/animasi sama dengan desain awal; tidak ada Play CDN |
| Ikon | Paket npm `lucide@^1.94.0`, 20 ikon terpakai di-import & di-tree-shake via `resources/js/lib/icons.js` | Tidak ada `window.lucide`/unpkg |
| Font | `@fontsource-variable/{inter,jetbrains-mono,space-grotesk}` (self-hosted woff2, `font-display: swap`) | Di-import di `resources/js/app.js` |
| Routing | Hash router kustom (`resources/js/router.js`) + `resources/js/lib/seo.js` untuk metadata per rute | Kompatibel hosting statis |
| Penyimpanan | localStorage + sessionStorage | Lihat §10 |
| Hosting | GitHub Pages project site aktif (`build_type: workflow`) di <https://deon2817.github.io/Fajar-Dwi-Putra/>, dideploy oleh `.github/workflows/ci.yml`; repo memakai git SHA-256 sehingga checkout CI menyetel `GIT_DEFAULT_HASH: sha256` | `postbuild.mjs` menghasilkan `404.html` + `.nojekyll`; `VITE_BASE=/Fajar-Dwi-Putra/` untuk subpath; domain kustom masih terbuka (Q2) |
| Backend | Tidak ada (belum dipilih — Q1) | `app/Http`, `database` masih placeholder; auth/admin = demo lokal eksplisit |
| QA | ESLint 10, Prettier 3, Vitest 5 + jsdom, smoke test build (`scripts/smoke-build.mjs`) | `npm run verify` hijau; job `verify` di CI |

### 12.2 Struktur Folder & Tanggung Jawab

| Path | Tanggung Jawab |
| --- | --- |
| `index.html` | Entry Vite; meta dasar (tanpa CDN); memuat `resources/css/app.css` dan `resources/js/app.js`; canonical/OG/JSON-LD disuntikkan plugin SEO saat build |
| `app/Data/` | Sumber konten portofolio (`portfolio.js`) & seed artikel/komentar (`articles.js`) |
| `config/site.js` | Identitas, email, sosial (`linkedin` opsional), lokasi, ketersediaan, response time, URL situs, `inquiryEndpoint` |
| `routes/web.js` | Daftar navigasi bernomor 01–08 |
| `bootstrap/app.js` | Interaksi beranda: ikon, jam, typewriter, menu, salin email, filter, modal, layanan, skill bar, FAQ, form, back-to-top, toast |
| `resources/js/app.js` | Merakit shell + beranda (urutan section sesuai menu), import font, memulai interaksi & router |
| `resources/js/router.js` | Subhalaman: articles, detail, write, admin, login, signup, privacy, terms, 404 + metadata per rute |
| `resources/js/lib/store.js` | Lapisan data localStorage: user (role `owner`/`reader`), sesi, artikel, komentar, seed & migrasi, proteksi klaim owner, mode demo lokal |
| `resources/js/lib/utils.js` | Escape HTML, sanitasi URL gambar, `assetUrl`/`publicAsset` (menghormati base), resize gambar, format tanggal |
| `resources/js/lib/{inquiry,seo,icons}.js` | Validasi & pengiriman inquiry (`validateInquiry`, `submitInquiry`, `buildInquiryMailto`), metadata rute + JSON-LD, registri ikon Lucide |
| `resources/js/components/` | Komponen tampilan per fitur (termasuk `legal.js` untuk Privacy/Terms, `shell.js` untuk toast) |
| `resources/css/app.css` | Directive Tailwind + latar grid, tipografi monumental, pola blueprint, animasi, reduced-motion, scrollbar, focus-visible |
| `public/` | Aset statis: 9 SVG artikel, favicon set, `apple-touch-icon.png`, `og-image.png`, `site.webmanifest` |
| `scripts/` | `generate-brand-assets.mjs` (aset brand via sharp), `postbuild.mjs` (`404.html`, `.nojekyll`), `smoke-build.mjs` (verifikasi `dist/`) |
| `tests/` | Unit test Vitest: `store.test.js`, `utils.test.js` |
| `.github/workflows/ci.yml` | CI: lint → test → build (env Pages) → smoke → upload/deploy Pages |
| `docs/` | PRD & checklist |
| `dist/` | Hasil build (di-ignore git) |

### 12.3 Technical Debt yang Tercatat

| Debt | Dampak | Status / Rujukan |
| --- | --- | --- |
| ~~Tailwind Play CDN, Lucide `@latest`, Google Fonts~~ | Rawan gagal/lambat, peringatan produksi, supply chain | ✅ Selesai (P0-03) |
| Form kontak belum mengirim | Prospek hilang | 🟡 Validasi + POST endpoint + fallback mailto siap; tinggal endpoint nyata & auto-reply (P0-02/P1-10, Q4) |
| Auth/owner berbasis localStorage | Risiko keamanan bila dianggap nyata | 🟡 Eskalasi klaim owner ditutup & demo diberi label eksplisit; otorisasi server tetap menunggu backend (P0-01, Q1) |
| `.env.example` tidak dipakai kode | Konfigurasi membingungkan | ✅ `VITE_*` kini dipakai (`site.js`, `vite.config.js`) & terdokumentasi di README |
| Placeholder `app/Http`, `database` tanpa isi | Kesan struktur palsu | 🟡 Dipertahankan sebagai placeholder migrasi; `tests/` kini berisi unit test (P0-07/P1-13) |
| `dist/` lokal & tidak ada workflow deploy | Rilis manual | ✅ Workflow CI/deploy + smoke test + prosedur rollback di README; live di <https://deon2817.github.io/Fajar-Dwi-Putra/> (P0-07, run 50468586790) |
| Metadata sama untuk semua rute | Berbagi artikel tidak optimal | ✅ Metadata unik per rute via `lib/seo.js` (P0-04); URL hash tetap belum terindeks terpisah |
| Penomoran section tidak konsisten & FAQ di luar menu | Kebingungan navigasi | ✅ Urutan diselaraskan, FAQ masuk menu 06 (P0-06) |
| Klaim situs (uptime, response time, ketersediaan, skill %) | Kepercayaan | 🟡 Skill diberi label "self-assessed"; klaim lain perlu konfirmasi pemilik (Q8) |
| Cover unggahan memakai kuota localStorage | Data bisa gagal tersimpan | 🟡 Error dilaporkan; butuh object storage/batas ukuran (P1-02) |

---

## 13. Metrik Keberhasilan (KPI)

Semua target bertanda *(usulan)* menunggu validasi pemilik setelah analytics terpasang.

| Kategori | Metrik | Baseline | Target |
| --- | --- | --- | --- |
| Akuisisi | Pengunjung unik / bulan | Belum terukur | 300 *(usulan, 3 bulan pertama)* |
| Akuisisi | Sesi dari pencarian organik & referral LinkedIn/GitHub | Belum terukur | 40% dari total *(usulan)* |
| Engagement | % pengunjung membuka minimal 1 modal Works atau artikel | Belum terukur | ≥ 35% *(usulan)* |
| Engagement | Scroll depth 75% halaman beranda | Belum terukur | ≥ 40% *(usulan)* |
| Konversi | Inquiry terkirim / bulan | 0 (form belum mengirim) | ≥ 2 *(usulan)* |
| Konversi | Rasio submit form terhadap kunjungan `#contact` | Belum terukur | ≥ 15% *(usulan)* |
| Konten | Artikel baru / bulan | 4 (seed) | 2 / bulan; 8 total dalam 3 bulan |
| Konten | Waktu owner dari mulai menulis sampai terbit | Belum terukur | < 10 menit |
| Komunitas | Akun pembaca terdaftar & komentar sah / bulan | 0 & 3 seed | 5 akun & 5 komentar / bulan *(usulan)* |
| Kualitas | Skor Lighthouse (A11y, SEO, Best Practices) semua halaman | **100 / 100 / 100** di semua rute diuji (19 Des 2026) | ≥ 95 semua |
| Kualitas | Error konsol & error 4xx aset | 0 error, 0 warning saat verifikasi browser | 0 |
| Kepercayaan | Testimoni & studi kasus dengan hasil terukur | 0 | 3 testimoni, 3 studi kasus terukur (6 bulan) |

---

## 14. Risiko & Mitigasi

| Risiko | Probabilitas | Dampak | Mitigasi |
| --- | --- | --- | --- |
| Siapa pun mendaftar dengan nama+email owner lalu menjadi admin | Rendah untuk eskalasi signup (sudah ditutup); manipulasi localStorage masih mungkin | Kritis | P0-01 interim selesai: signup owner ditolak, role dipisah, demo eksplisit; lanjut backend/SSG sesuai Q1 |
| Data artikel/komentar hilang saat browser dibersihkan atau ganti perangkat | Tinggi | Tinggi | P1-03 export/import; P0-01 migrasi ke backend/DB |
| Form inquiry tidak sampai ke owner | Rendah (fallback draft email berisi brief) | Tinggi | P0-02: POST ke `VITE_INQUIRY_ENDPOINT` atau fallback `mailto:`; aktifkan endpoint sesuai Q4 + monitoring |
| CDN diblokir/berubah sehingga tampilan rusak | Sedang | Tinggi | P0-03 bundel Tailwind, Lucide, font |
| Spam komentar / komentar tidak pantas | Sedang | Sedang | P0-01 backend + rate limit + moderasi (P1-08) |
| Kuota localStorage penuh karena cover diunggah | Sedang | Sedang | P1-02 object storage / batas ukuran + pesan error |
| Klaim di situs tidak akurat (uptime, response time, skill %) | Sedang | Sedang | P0-06 verifikasi pemilik; beri konteks |
| Scope creep (terlalu banyak fitur sebelum stabil) | Tinggi | Sedang | Disiplin urutan P0 → P1 → P2/P3 |
| Kepatuhan UU PDP (data pribadi pembaca) | Rendah–Sedang | Sedang | P0-08 privacy policy, consent, hak hapus akun |
| Bus factor 1 (hanya Fajar yang paham) | Sedang | Sedang | Dokumentasi di `docs/`, README, CI/CD, kode modular |

---

## 15. Rencana Rilis & Roadmap

| Fase | Durasi | Fokus | Exit Criteria |
| --- | --- | --- | --- |
| **Fase 0 — Stabilisasi & Quick Wins** | Minggu 1 | P0-03, P0-04, P0-05, P0-06 (kecuali Q8), P0-07, P0-08; tutup sementara jalur klaim owner | ✅ **Selesai (19 Des 2026):** tidak ada CDN runtime; Lighthouse A11y/SEO/Best Practices 100; CI/CD & deploy GitHub Pages live di <https://deon2817.github.io/Fajar-Dwi-Putra/>; jalur klaim owner ditutup |
| **Fase 1 — Production-Ready** | Minggu 2–3 | P0-01 (pilih arah: Static++ / Backend ringan), P0-02 (form nyata), P0-08 (privasi), P1-13 (QA dasar), P1-03 (export/import) | Auth/owner aman; inquiry masuk email; halaman legal tersedia; smoke test di CI |
| **Fase 2 — Konten & Komunitas** | Minggu 4–8 | P1-01, P1-02, P1-04 s.d. P1-12 | Owner bisa edit/draft; pencarian jalan; moderasi & akun lengkap; keputusan bahasa |
| **Fase 3 — Pertumbuhan & Eksperimen** | Berkelanjutan | P2 & P3 sesuai minat | Minimal 2 artikel/bulan; analytics aktif; eksperimen dipilih berdasarkan data |

Rincian item, estimasi effort, dan kriteria "selesai jika" ada di [`FEATURE-CHECKLIST.md`](./FEATURE-CHECKLIST.md).

---

## 16. Pertanyaan Terbuka & Keputusan yang Diperlukan

### 16.1 Keputusan sementara yang sudah diambil (19 Des 2026)

| Topik | Keputusan sementara | Alasan |
| --- | --- | --- |
| Arah backend/keamanan (Q1) | Sprint 0 dikerjakan tanpa backend; P0-01 ditutup sebatas menutup eskalasi klaim owner lewat signup, memisahkan role, dan menjadikan admin sebagai **mode demo lokal eksplisit** | Owner belum memilih Opsi A/B/C; menjaga situs tetap statis dan aman dari klaim owner tak sengaja |
| Deploy sementara (Q2) | GitHub Pages project site dengan source GitHub Actions (`build_type: workflow`), live di <https://deon2817.github.io/Fajar-Dwi-Putra/>; domain kustom belum diputuskan | Situs statis bisa langsung publik tanpa biaya; URL/domain final tetap menunggu Q2 |
| Sosial | URL LinkedIn dikosongkan di `config/site.js`; tautan disembunyikan sampai URL asli tersedia | Tidak boleh ada tautan placeholder/`linkedin.com` generik |
| Bahasa (Q3) | English-only dipertahankan sementara | Keputusan resmi belum diambil |
| Canonical & URL | Canonical selalu URL root situs; `og:url` menyertakan hash rute; `twitter:site` tidak dirender tanpa akun | Rute hash bukan halaman terpisah yang bisa di-canonical-kan; tidak mengarang akun |
| Form inquiry (Q4) | Validasi penuh + honeypot; POST JSON ke `VITE_INQUIRY_ENDPOINT` bila diisi; fallback draft `mailto:` lengkap; auto-reply ditunda | Butuh endpoint/backend nyata |
| Klaim | Skill diberi label "self-assessed"; klaim ketersediaan/response time/uptime tetap di config/data dan **menunggu verifikasi pemilik** | Belum ada konfirmasi (Q8) |

### 16.2 Pertanyaan Terbuka

| # | Pertanyaan | Opsi | Dampak |
| --- | --- | --- | --- |
| Q1 | Arah backend/keamanan mana yang dipilih? | (A) Static++: Git CMS + Giscus + Formspree · (B) Supabase/Firebase · (C) Rebuild SSG (Astro) | Menentukan seluruh pekerjaan P0-01 lanjutan |
| Q2 | Domain & hosting final? | GitHub Pages · Cloudflare Pages · Netlify · VPS sendiri | Memengaruhi `VITE_SITE_URL`/`VITE_BASE`, canonical, dan email |
| Q3 | Bahasa utama situs? | English-only · Indonesia · Bilingual (toggle) | Konten, SEO, effort P1-12 |
| Q4 | Ke mana inquiry harus dikirim & apakah perlu auto-reply? | Email pribadi · Google Sheet/Notion · CRM sederhana (mis. Formspree/Web3Forms) | Mengaktifkan `VITE_INQUIRY_ENDPOINT`; desain P0-02/P1-10 |
| Q5 | Komentar: tetap akun sendiri atau Giscus (GitHub)? | Akun sendiri (butuh backend) · Giscus (gratis, moderasi via GitHub) | Effort & biaya |
| Q6 | Analytics apa yang diizinkan & perlukah cookie banner? | Plausible/Umami (tanpa cookie) · GA4 | Privasi & P0-08 |
| Q7 | Apakah akan menampilkan CV, testimoni, nama klien, atau link LinkedIn asli? | Ya · Tidak (kirim URL LinkedIn bila ya) | Kredibilitas & P1-07; mengisi `VITE_LINKEDIN_URL` |
| Q8 | Apakah status "Available for work", "Typically within 24 hours", "99.9% uptime", dan persentase skill akurat? | Ya · Perlu diubah | Kepercayaan; ubah di `config/site.js` / `app/Data/portfolio.js` |
| Q9 | Anggaran bulanan | Rp0 (statis + gratis tier) · < Rp150 ribu · lebih | Pilihan backend |
| Q10 | Siapa yang akan menulis & memoderasi konten? | Hanya Fajar | Alur & beban kerja |

---

## 17. Lampiran

### 17.1 File Kunci

- Konten: `app/Data/portfolio.js`, `app/Data/articles.js`, `config/site.js`, `routes/web.js`
- UI beranda: `resources/js/components/{shell,header,hero,latestArticles,works,services,about,contact}.js`
- UI journal/auth/admin/legal: `resources/js/components/{articles,auth,admin,legal}.js`, `resources/js/router.js`
- Logika & data: `resources/js/lib/{store,utils,inquiry,seo,icons}.js`, `bootstrap/app.js`, `resources/js/app.js`
- Gaya: `resources/css/app.css`, `tailwind.config.js`, `postcss.config.js`
- Aset: `public/assets/articles/*.svg`, favicon/og-image hasil `scripts/generate-brand-assets.mjs`, `public/site.webmanifest`
- Build & QA: `vite.config.js`, `scripts/{postbuild,smoke-build}.mjs`, `tests/*.test.js`, `eslint.config.js`, `.prettierrc.json`, `.github/workflows/ci.yml`, `.env.example`
- Daftar fitur & backlog: `docs/FEATURE-CHECKLIST.md`

### 17.2 Metode Verifikasi

- `npm run lint`, `npm run test` (24 test Vitest), `npm run build` (default & `VITE_BASE=/Fajar-Dwi-Putra/`), `npm run test:smoke` — semua hijau.
- Penelusuran browser di `http://127.0.0.1:5173`: beranda, `#/articles`, `#/articles/:id`, `#/privacy`, `#/terms`, `#/login`, `#/signup`, `#/write`, `#/admin`, rute 404; signup ditolak untuk email owner; signup reader + komentar; mode owner demo; ubah password; publikasi & hapus artikel; hapus komentar; form kontak valid/invalid/honeypot; focus trap & ESC pada menu/modal; skip link; 0 error konsol.
- Lighthouse (Accessibility, Best Practices, SEO) = **100** untuk beranda, articles, detail artikel, privacy, terms, login, signup, admin, write, dan 404.
- Status git & deploy: branch `main`, remote `https://github.com/Deon2817/Fajar-Dwi-Putra.git` (object format SHA-256); seluruh perubahan Sprint 0 & konfigurasi CI sudah di-commit dan di-push. Push ke `main` memicu workflow CI & Deploy; run [50468586790](https://github.com/Deon2817/Fajar-Dwi-Putra/actions/runs/50468586790) sukses dan situs live di <https://deon2817.github.io/Fajar-Dwi-Putra/>. Verifikasi live: HTTP 200, title & bundle terbaru (`index-CHSj1Zly.js`, 0 CDN), `robots.txt`/`sitemap.xml`/`site.webmanifest`/`og-image.png`/SVG artikel 200, fallback 404 memuat app, 0 error konsol. Checkout CI menyetel `GIT_DEFAULT_HASH: sha256` karena runner git default SHA-1 tidak dapat mem-fetch commit repo SHA-256.

### 17.3 Glosarium

| Istilah | Arti |
| --- | --- |
| Owner | Akun pemilik situs (Fajar Dwi Putra) dengan hak penuh |
| Reader | Akun pembaca biasa yang dapat berkomentar |
| Demo mode | Penyimpanan & autentikasi yang berjalan sepenuhnya di browser | 
| Static++ | Arah pengembangan tetap statis namun memakai layanan pendukung (CMS Git, komentar pihak ketiga, form endpoint) |
| SSG | Static Site Generation |
