# DapurNaya Catering

> **Hangatnya sajian rumahan.** Website pemesanan catering milik keluarga — dibuat untuk memudahkan pelanggan melihat menu, menghitung estimasi, dan memesan langsung lewat WhatsApp.

![Vue](https://img.shields.io/badge/Vue-3.5-42b883?logo=vue.js&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-646cff?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06b6d4?logo=tailwindcss&logoColor=white)
![Vercel](https://img.shields.io/badge/Deploy-Vercel-000000?logo=vercel&logoColor=white)

---

## 1. Ringkasan Proyek

DapurNaya adalah **website statis (Single Page Application)** untuk usaha catering rumahan di Yogyakarta. Website ini menampilkan layanan, paket menu beserta harga, galeri acara, dan formulir pemesanan yang otomatis menghitung estimasi biaya. Semua pesanan diteruskan ke **WhatsApp** pemilik — tidak ada backend, database, atau pembayaran online.

| Info | Keterangan |
| --- | --- |
| Nama proyek | DapurNaya Catering |
| Jenis | Website profil + pemesanan (SPA) |
| Bahasa konten | Indonesia |
| Lokasi usaha | Yogyakarta (Sleman & sekitarnya) |
| Kontak utama | WhatsApp 0822-5304-4857 |
| Status | Aktif, dideploy di Vercel |

---

## 2. Spesifikasi Teknis

### Bahasa Pemrograman

| Bahasa | Penggunaan |
| --- | --- |
| **JavaScript (ES Modules)** | Logika aplikasi, data menu, router, validasi form |
| **HTML5** | Struktur halaman (`index.html`) dan template Vue |
| **CSS3** | Styling via Tailwind CSS + custom properties |

> Tidak menggunakan TypeScript. File konfigurasi `jsconfig.json` hanya dipakai untuk alias import `@/`.

### Framework & Library

| Teknologi | Versi | Fungsi |
| --- | --- | --- |
| **Vue.js** | 3.5.32 | Framework UI utama (Composition API, `<script setup>`) |
| **Vue Router** | 5.0.4 | Navigasi antar halaman (mode history, SPA) |
| **Pinia** | 3.0.4 | State management (store konten & auth) |
| **Supabase** | JS 2.x | Database konten, login admin, storage foto (`/admin`) |
| **Vite** | 8.0.8 | Build tool & dev server |
| **Tailwind CSS** | 4.3.3 | Utility-first CSS framework |
| **@tailwindcss/vite** | 4.3.3 | Integrasi Tailwind dengan Vite |
| **@vitejs/plugin-vue** | 6.0.6 | Kompilasi file `.vue` |
| **vite-plugin-vue-devtools** | 8.1.1 | Devtools Vue saat pengembangan |
| **Prettier** | 3.8.3 | Formatter kode |

### Font

Font diambil dari **Google Fonts** dan didefinisikan di `src/assets/main.css`:

| Peran | Font | Berat | Fallback |
| --- | --- | --- | --- |
| **Display / judul** | **Fraunces** (variable, optical size 9–144) | 500, 600, 700, 800 | Georgia, serif |
| **Body / teks** | **Nunito** | 400, 500, 600, 700, 800 | ui-sans-serif, system-ui, sans-serif |

- `--font-display: 'Fraunces', Georgia, serif`
- `--font-body: 'Nunito', ui-sans-serif, system-ui, sans-serif`
- Heading `h1`, `h2`, `h3`, dan class `.font-display` otomatis memakai Fraunces.
- Input, select, dan textarea memakai Nunito agar konsisten.

### Ikon & Gambar

| Aset | Sumber |
| --- | --- |
| Ikon | **Font Awesome 6.5.2** via CDN (`cdnjs.cloudflare.com`) |
| Foto menu & galeri | **Unsplash** (hotlink URL) |
| Favicon | `public/favicon.ico` |

### Tooling & Environment

- **Node.js**: `^20.19.0 || >=22.12.0`
- **Prettier**: tanpa titik koma (`semi: false`), kutip tunggal (`singleQuote: true`), lebar 100 karakter
- **Alias import**: `@` → `src/`
- **Package manager**: npm (terdapat `package-lock.json`)

### Deployment

- **Hosting**: Vercel
- **Build command**: `npm run build`
- **Output directory**: `dist`
- **SPA fallback**:
  - `vercel.json` → semua route diarahkan ke `/index.html`
  - `public/_redirects` → `/* /index.html 200` (cadangan untuk hosting sejenis Netlify)

---

## 3. Palet Warna (Design Tokens)

Warna kustom didefinisikan lewat `@theme` Tailwind di `src/assets/main.css`:

| Token | Hex | Nuansa | Penggunaan |
| --- | --- | --- | --- |
| `rice` | `#fdfcf8` | Krem terang | Latar halaman |
| `cream` | `#fefefa` | Putih hangat | Kartu, panel |
| `mist` | `#f3f4f1` | Abu-hijau muda | Teks di latar gelap |
| `stone` | `#f0ebe5` | Beige | Section alternatif |
| `sand` | `#e6dccd` | Pasir | Aksen lembut, blob |
| `timber` | `#ded8cf` | Kayu muda | Border |
| `loam` | `#2c2c24` | Cokelat tanah gelap | Teks utama |
| `bark` | `#4a4a40` | Cokelat tua | Teks sekunder |
| `grass` | `#78786c` | Hijau zaitun | Teks keterangan |
| `moss` | `#5d7052` | Hijau lumut | Warna brand utama, tombol |
| `clay` | `#c18c5d` | Tanah liat | Aksen, harga, hover |
| `sienna` | `#a85448` | Terracotta | Error, penekanan |

**Detail visual:**

- Tekstur *grain* halus di seluruh halaman (SVG `feTurbulence`, opacity 3,5%, blend multiply).
- Bentuk organik `.blob-a` s/d `.blob-d` untuk dekorasi latar.
- Sudut kartu asimetris `.card-radius-1` s/d `.card-radius-6`.
- Bayangan lembut: `.shadow-soft`, `.shadow-float`, `.shadow-lift`.
- Interaksi `.lift` (naik 6px saat hover).
- Transisi antar halaman 300 ms (fade + geser).

---

## 4. Halaman & Routing

| Route | Nama | Isi |
| --- | --- | --- |
| `/` | Beranda | Hero, 3 layanan unggulan, 2 langkah pemesanan, 3 menu andalan, CTA |
| `/layanan` | Layanan | 5 jenis layanan + fasilitas yang selalu termasuk |
| `/paket` | Paket Menu | 9 paket, filter kategori, catatan cara baca harga, CTA |
| `/galeri` | Galeri | 9 foto, filter kategori, modal pratinjau (lightbox) |
| `/pemesanan` | Pemesanan | Form validasi, estimasi otomatis, DP 30%, FAQ |
| `/admin/login` | Login Admin | Masuk dashboard (Supabase Auth) |
| `/admin` | Admin | Ringkasan, teks halaman, paket, galeri, layanan, FAQ, kontak |
| `/:pathMatch(.*)*` | 404 | Halaman "nyasar ke dapur kosong" |

> Route `/admin*` dilindungi login, tidak tampil di navbar, dan diberi `noindex`.

**Perilaku router:**

- `createWebHistory` — URL bersih tanpa `#`.
- Route selain Beranda dimuat *lazy* (code splitting).
- Scroll otomatis ke atas dengan animasi smooth.
- Judul dokumen berubah otomatis: `"Nama Halaman — DapurNaya Catering"`.

---

## 5. Fitur Utama

### Navigasi
- Navbar *sticky* dengan efek blur kaca.
- Menu mobile (drawer) dengan animasi dan ikon.
- Tombol "Pesan Sekarang" langsung ke WhatsApp.
- Footer berisi brand, tautan halaman, alamat, jam buka, dan sosial media.

### Menu & Paket
- Kartu menu dengan foto, tag, deskripsi, isi paket, harga, dan tombol pesan.
- Filter kategori di halaman Paket: **Semua, Box, Prasmanan, Syukuran, Langganan**.
- Harga diformat otomatis ke Rupiah (`Rp 25.000`).

### Galeri
- Layout *masonry* (CSS columns).
- Filter kategori: **Semua, Pernikahan, Hajatan, Kantor, Syukuran, Dapur**.
- Modal pratinjau foto, bisa ditutup dengan tombol, klik latar, atau tombol `Esc`.
- Body scroll dikunci saat modal terbuka.

### Form Pemesanan
- Field: nama, WhatsApp, jenis acara, tanggal, paket, jumlah porsi, catatan.
- Validasi:
  - Nama minimal 3 huruf.
  - Nomor HP 9–16 digit.
  - Tanggal tidak boleh di masa lalu.
  - Minimal 10 porsi.
- **Estimasi otomatis**: harga paket × jumlah porsi.
- Perhitungan **DP 30%** dan sisa pelunasan.
- Pesan pesanan dirangkai otomatis lalu dibuka di WhatsApp (`wa.me`) dengan teks terisi.
- Tanggal diformat ke format Indonesia (contoh: *Senin, 15 Desember 2026*).

### FAQ
- Accordion memakai elemen native `<details>` / `<summary>` — ringan dan bisa diakses keyboard.
- 5 pertanyaan umum: waktu pemesanan, test food, pembayaran, budget hemat, area layanan.

### Lainnya
- Tombol WhatsApp mengambang di kanan bawah.
- Halaman 404 kustom.
- Semantic HTML, `aria-label`, `aria-expanded`, `role="dialog"`, dan fokus ring.
- Gambar `loading="lazy"` (kecuali hero).
- Responsif dari mobile hingga desktop.

---

## 6. Struktur Folder

```text
DapurNaya/
├── index.html                  # HTML utama + Google Fonts + Font Awesome
├── package.json                # Dependensi & script
├── vite.config.js              # Konfigurasi Vite, plugin, alias @
├── vercel.json                 # Rewrite SPA untuk Vercel
├── jsconfig.json               # Alias @ untuk editor
├── .prettierrc.json            # Aturan format kode
├── public/
│   ├── favicon.ico
│   └── _redirects              # Fallback SPA
└── src/
    ├── main.js                 # Entry point: Vue + Pinia + Router
    ├── App.vue                 # Layout global: header, router view, footer
    ├── assets/
    │   ├── main.css            # Tailwind, theme, font, animasi, utility
    │   └── logo.svg            # Logo Vue bawaan (tidak dipakai)
    ├── router/index.js         # Definisi route & judul halaman
    ├── data/
    │   ├── catering.js         # Data layanan, paket, galeri, FAQ, kontak
    │   └── menuAndalan.js      # 3 menu unggulan di beranda
    ├── components/
    │   ├── AppHeader.vue       # Navbar + menu mobile
    │   ├── AppFooter.vue       # Footer
    │   ├── HeroSection.vue     # Hero beranda
    │   ├── PageHero.vue        # Hero halaman dalam
    │   ├── LayananCard.vue     # Kartu layanan
    │   ├── MenuCard.vue        # Kartu paket menu
    │   ├── LangkahPesan.vue    # 2 langkah pemesanan
    │   ├── FaqAccordion.vue    # Accordion FAQ
    │   ├── GaleriModal.vue     # Lightbox galeri
    │   ├── CtaBanner.vue       # Banner ajakan
    │   └── WaFloat.vue         # Tombol WhatsApp mengambang
    └── views/
        ├── HomeView.vue        # Beranda
        ├── LayananView.vue     # Layanan
        ├── PaketView.vue       # Paket menu
        ├── GaleriView.vue      # Galeri
        ├── PemesananView.vue   # Form pemesanan
        └── NotFoundView.vue    # 404
```

---

## 7. Sumber Data & Cara Mengubah Konten

Semua konten utama dipisahkan dari tampilan, jadi tidak perlu menyentuh komponen untuk mengubah data.

### `src/data/catering.js`
Berisi:

- `WA_NUMBER` — nomor WhatsApp tujuan (`6282253044857`).
- `waLink(pesan)` — helper pembuat tautan WhatsApp.
- `rupiah(n)` — formatter angka ke Rupiah.
- `layanan` — 5 jenis layanan.
- `paketMenu` — 9 paket untuk halaman `/paket`.
- `galeri` — 9 foto galeri.
- `testimoni` — 3 testimoni (section-nya sudah dihapus dari beranda).
- `langkahPesan` — 2 langkah pemesanan.
- `faq` — 5 pertanyaan umum.

### `src/data/menuAndalan.js`
Berisi 3 menu unggulan yang tampil di beranda. File ini sengaja diberi komentar panduan untuk orang awam:

1. Ubah `nama`, `harga`, `satuan`, `tag`, `deskripsi`, `isi`.
2. Ganti `gambar` dengan URL Unsplash atau file lokal, misalnya `/images/bebek.jpg` (taruh di `public/images/`).
3. Tambah menu dengan menyalin satu blok objek.
4. Setelah edit: `git add . && git commit -m "update menu" && git push` → Vercel otomatis update.

> Catatan: Beranda memakai `menuAndalan` (3 menu), sedangkan halaman `/paket` memakai `paketMenu` (9 paket).

---

## 8. Cara Menjalankan Proyek

### Prasyarat
- Node.js `20.19+` atau `22.12+`
- npm

### Instalasi

```sh
npm install
```

### Mode pengembangan (hot reload)

```sh
npm run dev
```

Buka URL yang muncul di terminal (biasanya `http://localhost:5173`).

### Build produksi

```sh
npm run build
```

Hasil build ada di folder `dist/`.

### Pratinjau hasil build

```sh
npm run preview
```

### Format kode

```sh
npm run format
```

---

## 9. Alur Pemesanan

```text
Pelanggan buka website
        │
        ├── Lihat layanan / paket / galeri
        │
        ├── Klik "Pesan" pada kartu menu
        │        └── WhatsApp terbuka dengan pesan otomatis
        │
        └── Isi form pemesanan
                 ├── Validasi input
                 ├── Estimasi biaya + DP 30% muncul otomatis
                 └── Klik "Kirim Pesanan via WhatsApp"
                          └── Pesan lengkap terkirim ke 0822-5304-4857
```

Tidak ada data yang disimpan di server. Seluruh transaksi dan konfirmasi dilakukan melalui WhatsApp.

---

## 10. Admin & Supabase (`/admin`)

Dashboard admin custom berbahasa Indonesia, terpisah dari halaman publik:

- Login memakai **Supabase Auth** (satu akun admin). Pendaftaran publik dimatikan di Supabase.
- Konten disimpan di tabel **`site_content`** (`key` + JSON): `layanan`, `paketMenu`, `menuAndalan`, `galeri`, `faq`, `langkahPesan`, `kontak`, `pages`.
- Foto upload-an disimpan di **Supabase Storage** bucket `images` (JPG/PNG/WebP, maks 5 MB).
- Publik hanya bisa **membaca** (RLS). Menulis wajib login admin — terverifikasi: request anon untuk menulis ditolak `401`.
- Halaman publik membaca dari Supabase dan **jatuh ke data bawaan** di `src/data/` bila database kosong/offline, jadi website tidak pernah blank.
- Pertama kali masuk admin, klik **“Masukkan data ke Supabase”** di Ringkasan untuk menyalin isi website saat ini ke database.
- Setup: jalankan `supabase/schema.sql` di SQL Editor, buat bucket `images` (Public) di Storage, buat 1 user di Authentication → Users, lalu isi `.env.local` dengan `VITE_SUPABASE_URL` dan `VITE_SUPABASE_ANON_KEY` (= Publishable key). Di Vercel, tambahkan kedua env yang sama di Settings → Environment Variables. **Jangan pernah** memakai Secret/`service_role` key di frontend.

File terkait: `src/lib/supabase.js`, `src/stores/content.js`, `src/stores/auth.js`, `src/views/AdminLoginView.vue`, `src/views/AdminView.vue`, `src/views/admin/*`, `src/components/admin/*`.

## 11. Catatan Teknis & Keterbatasan

- **Tanpa backend sendiri & tanpa payment gateway**: database/auth/storage ditangani Supabase; pesanan tetap diteruskan ke WhatsApp, tidak disimpan.
- **Gambar bawaan** masih URL Unsplash; foto baru dari admin tersimpan di Supabase Storage.
- **Font Awesome** dimuat dari CDN, bukan paket lokal.
- **Aset tidak terpakai**: `src/assets/logo.svg` (logo Vue bawaan) tidak direferensikan.
- **Testimoni** masih tersedia di `catering.js`, tetapi section-nya sudah dihapus dari beranda atas permintaan pemilik.

---

## 12. Ide Pengembangan Lanjutan

- Menyimpan pesanan dari form ke database + monitoring status pesanan di admin.
- Integrasi pembayaran (QRIS / transfer otomatis).
- Foto asli menggantikan gambar stok.
- SEO lanjutan: Open Graph, sitemap, structured data `LocalBusiness`.
- Statistik kunjungan di dashboard ringkasan.

---

## 13. Kontak

**DapurNaya Catering**

- WhatsApp: [0822-5304-4857](https://wa.me/6282253044857)
- Alamat: Jl. Rapak Indah Gg. Jaya Indah No.99A
- Instagram / Facebook / TikTok: tautan ada di footer website

---

© 2026 DapurNaya Catering. Dibuat dengan sepenuh hati untuk keluarga dan pelanggan tercinta.
