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

`CONTENT_SOURCE=static` memakai data lokal. `CONTENT_SOURCE=supabase` membaca konten published langsung dari Supabase tanpa fallback diam-diam.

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
