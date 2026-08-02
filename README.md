# Codelora Dev

Website katalog dan CMS berbasis Next.js 16, Supabase Auth, PostgreSQL/RLS, dan Supabase Storage.

## Menjalankan lokal

1. Salin `.env.example` menjadi `.env.local`.
2. Isi Project URL dan publishable key Supabase. Jangan gunakan service-role key.
3. Jalankan:

```bash
npm install
npm run dev
```

Website tersedia di `http://localhost:3000` dan dashboard di `http://localhost:3000/admin/login`.

`CONTENT_SOURCE=static` memakai data lokal. `CONTENT_SOURCE=supabase` membaca konten published
langsung dari Supabase. Jika pembacaan Supabase gagal, halaman publik memakai snapshot lokal
terakhir. Dashboard admin tidak memakai fallback agar perubahan tidak pernah terlihat berhasil saat
database sedang tidak tersedia.

## Quality gates

```bash
npm test
npm run lint
npm run build
npm audit
```

Semua quality gate harus lulus sebelum deployment. Konfigurasi dan migration Supabase dilakukan manual mengikuti [panduan setup](docs/supabase-manual-setup.md).

## Supabase

Urutan migration saat ini:

1. `001_initial_content.sql`
2. `002_branding_settings.sql`
3. `003_security_and_atomic_reorder.sql`

Migration `003` harus dijalankan sebelum deployment kode ini karena repository menggunakan RPC `swap_content_order`.

Untuk memperbarui tipe database setelah perubahan schema, login melalui Supabase CLI lalu jalankan:

```powershell
$env:SUPABASE_PROJECT_ID='project-reference'
npm run types:supabase
```

Project reference bukan secret, tetapi access token CLI tetap harus disimpan hanya di perangkat lokal.

### Keep-alive Free Plan

Deployment Vercel menjalankan `GET /api/cron/supabase-keepalive` setiap hari pukul 03:00 UTC
(10:00 WIB). Endpoint melakukan query read-only kecil ke `site_settings`; jadwal berada di
`vercel.json` dan hanya aktif pada deployment Production.

Tambahkan environment variable Production berikut di Vercel:

```text
CRON_SECRET=<string acak minimal 16 karakter>
```

Vercel mengirim secret tersebut sebagai Bearer token. Endpoint gagal tertutup dengan status `503`
jika secret belum disetel, dan `401` jika token salah. Periksa hasil eksekusi di Vercel Dashboard >
Settings > Cron Jobs atau Logs. Untuk melakukan query keep-alive langsung saat development:

```bash
npm run keepalive:supabase
```

Keep-alive mengurangi risiko pause pada Free Plan, tetapi bukan pengganti jaminan availability paket
berbayar.

### Snapshot konten publik

`npm run build` menjalankan pembaruan snapshot secara best-effort sebelum Next.js dibuild. Jika
Supabase atau environment variable belum tersedia, snapshot lama dipertahankan dan build tetap
berjalan. Snapshot mencakup data published dan salinan lokal aset Supabase Storage yang dikelola
aplikasi.

Saat development, atau setelah mengubah konten melalui admin, perbarui snapshot dengan:

```bash
npm run snapshot:supabase
```

File hasilnya berada di `data/content-snapshot.json` dan `public/content-snapshot/`. Commit hasil
snapshot bersama perubahan deployment jika snapshot tersebut perlu bertahan pada build berikutnya.
Sebelum snapshot Supabase pertama tersedia, fallback menggunakan data statis bawaan proyek.

## Live demo

Iframe hanya memuat host HTTPS yang masuk allowlist. Tambahkan host milik sendiri bila diperlukan:

```text
NEXT_PUBLIC_DEMO_ALLOWED_HOSTS=preview.example.com,demo.example.com
```

URL lain tetap dapat dibuka di tab baru, tetapi tidak dieksekusi sebagai iframe di dalam website.

## Deployment

- Development dan Production harus memakai proyek Supabase terpisah.
- Jalankan migration dan verifikasi database sebelum deployment aplikasi.
- Jangan commit `.env.local`, password database, service-role key, atau access token.
- Seed hanya untuk instalasi awal; jangan jalankan ulang pada database yang kontennya sudah diedit tanpa backup dan peninjauan.
- Set `CRON_SECRET`, lalu pastikan Cron Job Production menghasilkan respons `200` setelah deployment.
- Jalankan dan commit snapshot terbaru sebelum deployment penting agar fallback tidak tertinggal.
