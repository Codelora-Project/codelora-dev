# Konfigurasi Supabase Manual — Codelora Dev

Dokumen ini adalah checkpoint. Jangan lompat ke koneksi aplikasi sebelum seluruh langkah Development selesai dan diverifikasi.

## Batas keamanan

- Anda menjalankan seluruh konfigurasi melalui dashboard Supabase.
- Jangan mengirim database password, password admin, access token, atau service-role key.
- Aplikasi hanya akan memakai Project URL dan publishable key.
- Jangan menjalankan `supabase link`, `db push`, atau SQL yang belum ditinjau.
- Development dan Production harus memakai proyek berbeda.

## Urutan Development

### 1. Buat proyek Development

1. Masuk ke Supabase dan pilih **New project**.
2. Gunakan nama yang jelas, misalnya `codelora-dev-development`.
3. Pilih region yang dekat dengan deployment website dan mayoritas pelanggan.
4. Buat database password kuat dan simpan di password manager.
5. Tunggu sampai proyek berstatus sehat.

Checkpoint: cukup konfirmasikan bahwa proyek Development sudah siap. Jangan kirim password.

### 2. Tinjau dan jalankan schema

Buka [001_initial_content.sql](../supabase/migrations/001_initial_content.sql), lalu tinjau bagian berikut:

- Membuat empat enum dan lima tabel baru.
- Membuat index katalog dan urutan konten.
- Membuat trigger `updated_at`.
- Mengaktifkan RLS.
- Publik hanya membaca konten `published`.
- Admin terautentikasi dapat membaca dan menulis setelah UUID-nya masuk `admin_profiles`.
- Tidak ada policy `DELETE`; dashboard menggunakan arsip.

Setelah setuju:

1. Buka **SQL Editor**.
2. Buat query baru.
3. Tempel isi migration secara utuh.
4. Jalankan satu kali.
5. Jika gagal, salin pesan error saja. Transaction akan membatalkan seluruh migration jika salah satu langkah gagal.

Migration awal tidak dirancang untuk dijalankan ulang karena enum dan tabel sudah ada setelah eksekusi pertama. Verifikasi dengan [04_verify_setup.sql](../supabase/manual/04_verify_setup.sql).

Setelah migration awal, jalankan [002_branding_settings.sql](../supabase/migrations/002_branding_settings.sql). Migration additive ini menambahkan aset branding, tagline, informasi Footer, email, jam operasional, dan pengumuman. Untuk proyek yang sudah aktif, cukup jalankan migration `002`; jangan jalankan ulang migration awal atau seed.

Setelah itu jalankan [003_security_and_atomic_reorder.sql](../supabase/migrations/003_security_and_atomic_reorder.sql). Migration ini menambahkan constraint URL/media dan RPC transaction `swap_content_order`. Migration `003` wajib selesai sebelum kode aplikasi terbaru dideploy. Jika perlu membatalkannya, tinjau [rollback 003](../supabase/rollback/003_security_and_atomic_reorder.rollback.sql) terlebih dahulu.

Rollback tersedia di [001_initial_content.rollback.sql](../supabase/rollback/001_initial_content.rollback.sql), tetapi bersifat destruktif dan hanya digunakan setelah backup serta peninjauan khusus.

### 3. Buat bucket Storage melalui UI

Buka **Storage** dan buat tiga bucket public:

| Bucket                | Public | Maksimal file | MIME types                              |
| --------------------- | -----: | ------------: | --------------------------------------- |
| `product-images`      |     Ya |          2 MB | `image/jpeg`, `image/png`, `image/webp` |
| `testimonial-avatars` |     Ya |          2 MB | `image/jpeg`, `image/png`, `image/webp` |
| `brand-assets`        |     Ya |          2 MB | `image/jpeg`, `image/png`, `image/webp` |

Nama bucket harus sama persis. Jangan mengunggah file dahulu.

Setelah bucket selesai, tinjau dan jalankan [02_storage_policies.sql](../supabase/manual/02_storage_policies.sql). Policy mengharuskan file admin memakai path:

```text
<auth-user-uuid>/<random-uuid>.<extension>
```

Untuk bucket `brand-assets`, jalankan juga [05_brand_storage_policies.sql](../supabase/manual/05_brand_storage_policies.sql). Aset branding menggunakan path:

```text
<auth-user-uuid>/<jenis-aset>/<random-uuid>.<extension>
```

### 4. Atur Authentication dan buat admin

1. Buka **Authentication → Providers → Email**.
2. Pastikan email/password aktif.
3. Nonaktifkan pendaftaran pengguna publik.
4. Atur Site URL sesuai URL development/preview.
5. Tambahkan redirect URL development yang benar.
6. Buka **Authentication → Users** dan buat satu pengguna admin.
7. Tandai email sebagai confirmed jika dibuat manual.
8. Salin UUID pengguna, bukan password.
9. Buka [03_create_admin_profile.sql](../supabase/manual/03_create_admin_profile.sql).
10. Ganti kedua placeholder UUID, tinjau, lalu jalankan sendiri.

### 5. Jalankan verifikasi read-only

Jalankan [04_verify_setup.sql](../supabase/manual/04_verify_setup.sql). Hasil yang diharapkan sebelum seed:

- 5 tabel tampil.
- Policy public/admin tampil.
- `admin_count = 1`.
- Content count masih 0.
- Tiga bucket tampil sebagai public, limit 2 MB, dan MIME sesuai.
- Sepuluh kolom branding/pengaturan tambahan tampil pada `site_settings`.

### 6. Masukkan environment variable sendiri

Salin `.env.example` menjadi `.env.local`, lalu isi sendiri:

```text
CONTENT_SOURCE=static
NEXT_PUBLIC_SUPABASE_URL=<Project URL Development>
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=<Publishable key Development>
```

Jangan tambahkan database password atau service-role key. `.env.local` telah diabaikan Git.

Untuk deployment Vercel, tambahkan juga `CRON_SECRET` berupa string acak minimal 16 karakter.
Konfigurasi ini melindungi endpoint keep-alive harian dan tidak boleh diekspos sebagai variable
`NEXT_PUBLIC_*`.

Checkpoint: schema, Storage, admin, verification query, dan environment variable Development harus selesai sebelum integrasi diuji.

### 7. Seed data lama

Jalankan seed hanya setelah kode integrasi lulus test, lint, build, dan dashboard database kosong berhasil dibuka. File [seed.sql](../supabase/seed.sql) berisi 10 produk, 6 FAQ, 4 testimoni, dan 1 pengaturan situs. File menggunakan UUID deterministik dan `ON CONFLICT`, sehingga dapat ditinjau dan dijalankan ulang untuk memperbarui record seed yang sama.

Setelah seed diverifikasi melalui dashboard, ubah `CONTENT_SOURCE=supabase` hanya pada `.env.local` Development, restart server, lalu lakukan smoke test website publik. Jangan lakukan langkah ini pada Production tanpa checkpoint Production terpisah.

## Urutan Production

Ulangi seluruh proses pada proyek Production terpisah. Jangan menyalin environment variable Development ke Production.

Cutover production harus tetap memakai:

```text
CONTENT_SOURCE=static
```

sampai smoke test dan persetujuan eksplisit selesai. Perubahan ke `CONTENT_SOURCE=supabase` merupakan checkpoint terpisah.

## Upgrade branding pada proyek yang sudah aktif

Gunakan urutan berikut pada Development lebih dahulu, lalu ulangi pada Production:

1. Jalankan hanya [002_branding_settings.sql](../supabase/migrations/002_branding_settings.sql).
2. Buat bucket public `brand-assets` dengan limit dan MIME yang tercantum di atas.
3. Jalankan [05_brand_storage_policies.sql](../supabase/manual/05_brand_storage_policies.sql).
4. Jalankan [04_verify_setup.sql](../supabase/manual/04_verify_setup.sql).
5. Deploy kode baru. Selama aset belum diunggah, website menggunakan ikon dan favicon lama sebagai fallback.
6. Unggah logo Navbar/Admin, logo Footer, favicon, dan OG Image melalui **Admin → Pengaturan**.

Jangan menjalankan ulang `seed.sql` saat upgrade branding karena seed dapat menimpa konten yang telah diedit. Jika perlu rollback aplikasi, promosikan deployment Vercel sebelumnya; kolom dan bucket additive aman dibiarkan tersedia.

## Upgrade keamanan dan reorder atomik

Untuk proyek Development atau Production yang schema awalnya sudah aktif:

1. Backup database dan tinjau migration `003`.
2. Jalankan [003_security_and_atomic_reorder.sql](../supabase/migrations/003_security_and_atomic_reorder.sql).
3. Pastikan function `swap_content_order` tersedia dan hanya dapat dijalankan role `authenticated`.
4. Uji reorder FAQ dan testimoni menggunakan akun admin.
5. Deploy kode aplikasi setelah migration berhasil.

Jangan membalik urutan langkah 2 dan 5 karena versi repository terbaru memanggil RPC tersebut.

Setelah perubahan schema berikutnya, tipe TypeScript dapat disinkronkan menggunakan `npm run types:supabase` seperti dijelaskan di README.
