# PRD: Website Codelora Dev

**Status:** Draft
**Tanggal:** 26 Juli 2026
**Versi:** 2.1 (revisi — fokus utama dipertegas ke Akademik & Edu)

> **Catatan revisi v2.1:** Sebelumnya kategori "Creative & Gift" (website bucin, kado ultah digital) ditampilkan setara dengan kategori Akademik. Ini dikoreksi — **bantuan akademik/edu (joki tugas, pendampingan koding) adalah fokus/pesan utama Codelora Dev**. Produk kreatif seperti website bucin dan kado digital tetap ada di katalog, tapi sebagai salah satu jenis produk pelengkap, bukan headline yang ditonjolkan setara.
>
> **Catatan revisi v2.0:** Versi ini menggantikan draf v1.0 yang mencakup layanan B2B (Web Development, UI/UX, Mobile App) secara umum. Codelora Group dibagi jadi 2 divisi: **Codelora Studio** (B2B/UMKM/perusahaan, `codelora.dev`) dan **Codelora Dev** (B2C anak muda, marketing-first via media sosial). PRD ini fokus membangun **Codelora Dev** terlebih dahulu.

## 1. Ringkasan (Overview)

Codelora Dev adalah platform B2C dari Codelora Group yang menyasar pasar anak muda: mahasiswa dan siswa. **Fokus utama adalah bantuan akademik & edukasi** — bantuan tugas web/skripsi, pendampingan koding, dan modul kuliah — dengan harga terjangkau dan proses cepat. Di luar itu, Codelora Dev juga menawarkan produk kreatif pelengkap (mis. website bucin/romantis, kado ultah digital interaktif, undangan web unik) sebagai bagian dari katalog, tapi bukan yang ditonjolkan sebagai identitas utama brand. Marketing utama dilakukan lewat media sosial (TikTok, Instagram Reels, X, WhatsApp), jadi website ini berfungsi sebagai **katalog & landing page konversi** dari traffic sosial media menjadi leads WhatsApp. Website ini tetap membuka pintu untuk proyek profesional (dijembatani ke Codelora Studio) tanpa harus membangun website B2B penuh di fase ini.

## 2. Latar Belakang & Masalah (Problem Statement)

- Saat ini konten & katalog produk (bantuan akademik, template kreatif) tersebar di media sosial tanpa satu tempat terpusat yang menampilkan contoh, harga, dan cara pemesanan.
- Follower/penonton dari TikTok/IG yang tertarik tidak punya jalur cepat untuk melihat "semua contoh layanan sekaligus harga" — mereka harus DM dulu untuk tanya-tanya dasar, yang memperlambat konversi.
- Tanpa katalog dengan harga transparan, calon pembeli (terutama mahasiswa yang sensitif harga) ragu untuk langsung chat karena tidak tahu kisaran biaya.
- Kalau tidak dibangun sekarang, momentum traffic dari konten viral tidak terkonversi optimal jadi leads yang bisa ditindaklanjuti.

## 3. Tujuan & Metrik Keberhasilan (Goals & Success Metrics)

**Tujuan:**
- Menjadi katalog terpusat layanan akademik/edu (fokus utama) plus produk kreatif pelengkap Codelora Dev, mudah diakses dari link bio media sosial.
- Menyediakan jalur konversi cepat dari pengunjung (traffic sosial media) menjadi leads WhatsApp.
- Menangkap juga leads proyek profesional sebagai bonus, tanpa membangun website B2B penuh di fase ini.

**Metrik keberhasilan:**
- Jumlah klik tombol kontak WhatsApp per bulan (metrik utama leads), terutama dari kategori Akademik & Edu.
- Waktu loading halaman utama < 3 detik (penting karena traffic dari mobile/link bio).
- Minimal 8–10 item katalog tampil saat launch, mayoritas dari kategori Akademik & Edu.
- Conversion rate dari traffic media sosial (link bio) ke klik WhatsApp.

**Non-goals:**
- Website ini bukan e-commerce/toko online dengan sistem pembayaran otomatis — transaksi tetap manual via WhatsApp/nego.
- Bukan platform manajemen proyek untuk klien (tidak ada portal klien login di versi ini).
- Bukan website B2B penuh untuk Codelora Studio — itu proyek terpisah di fase berikutnya.

## 4. Target User / Persona

**1. Mahasiswa & Siswa (persona utama — butuh bantuan akademik)**
- Kebutuhan: pengerjaan cepat, harga jelas & terjangkau, pendampingan tugas web/skripsi/koding.
- Pain point: ragu soal kualitas & keaslian kalau tidak ada bukti hasil kerja nyata; sensitif harga.

**2. Publik umum/anak muda (persona sekunder — butuh produk kreatif pelengkap)**
- Kebutuhan: kadang butuh sesuatu yang lebih personal — website bucin, kado ultah digital, undangan web, atau produk kreatif lain — biasanya sebagai pembelian sesekali, bukan kebutuhan rutin.
- Perlakuan: dilayani lewat katalog yang sama, tapi tidak jadi sorotan utama hero/homepage.

**3. Klien proyek profesional (sekunder)**
- Kebutuhan: sesekali ada pengunjung yang butuh website bisnis/profesional lebih serius.
- Perlakuan: diarahkan lewat satu section kecil ke jalur kontak yang sama (WhatsApp), tanpa katalog/portofolio B2B penuh — ini bukan fokus utama Codelora Dev.

## 5. User Stories

- Sebagai mahasiswa dari link bio TikTok/IG, saya ingin langsung tahu Codelora Dev itu jasa bantuan akademik/edu begitu buka halaman, supaya tidak perlu scroll bingung.
- Sebagai calon pembeli jasa akademik, saya ingin melihat katalog contoh layanan (bantuan tugas web/skripsi, pendampingan koding) beserta kisaran harga, supaya saya cepat tahu mana yang sesuai kebutuhan dan budget saya.
- Sebagai mahasiswa yang sensitif harga, saya ingin lihat label harga "mulai dari X, bisa nego" di tiap item katalog, supaya saya tidak ragu untuk chat.
- Sebagai calon pembeli yang ragu, saya ingin membaca testimoni dari pembeli sebelumnya, supaya saya lebih yakin.
- Sebagai pengunjung yang tertarik, saya ingin satu tombol jelas untuk langsung chat WhatsApp dengan pesan template terisi (nama produk), supaya prosesnya cepat.
- Sebagai pengunjung yang kebetulan butuh produk kreatif (bukan akademik) seperti kado digital atau website bucin, saya ingin tetap bisa menemukannya di katalog, walau bukan yang paling ditonjolkan di halaman utama.
- Sebagai pengunjung yang butuh website profesional (bukan produk B2C), saya ingin tetap ada jalur untuk menyampaikan kebutuhan itu, walau bukan fokus utama halaman ini.

## 6. Core Features (per Fase)

### Fase 1 (MVP — Launch)
- **Hero Section** `[high]` — headline utama dengan pesan inti **bantuan akademik/edu** (mis. "bantu tugas & skripsi web-mu, cepat dan terjangkau"), sub-headline, tombol CTA menuju WhatsApp. Produk kreatif lain boleh disebut sebagai catatan tambahan singkat, bukan headline.
- **Katalog Produk/Template** `[high]` — daftar semua contoh layanan & produk dengan label harga per item.
  - **Kategori utama: Akademik & Edu** — bantuan tugas web/skripsi, pendampingan koding, modul kuliah. Ini kategori yang paling menonjol secara visual dan urutan tampil di katalog.
  - **Kategori sekunder: Produk Kreatif Lainnya** — mencakup website bucin, kado ultah digital, undangan web, dan produk kreatif lain — ditampilkan sebagai kategori tambahan, tidak dominan secara visual dibanding kategori Akademik.
  - **Filter per kategori** — supaya pengunjung bisa langsung cari sesuai kebutuhan.
  - **Label harga per item** — format "mulai Rp X, bisa nego", supaya cepat dapat gambaran budget tanpa chat dulu.
  - **Katalog unggulan (homepage)** — 3–6 item pilihan, mayoritas dari kategori Akademik & Edu, dengan link ke halaman "Semua Produk".
  - **Halaman "Semua Produk"** — grid seluruh item katalog, difilter per kategori, kedua kategori tetap bisa diakses setara di halaman ini (pembatasan sorot hanya berlaku di homepage/hero).
- **Testimoni Pembeli** `[high]` — kutipan/review dari pembeli sebelumnya untuk membangun trust, prioritaskan testimoni dari layanan akademik kalau tersedia.
- **FAQ** `[high]` — pertanyaan umum: lama pengerjaan, cara pembayaran, revisi, dll — utamakan pertanyaan seputar layanan akademik.
- **Tombol Kontak WhatsApp** `[high]` — floating button/CTA konsisten di beberapa titik, membuka chat dengan pesan template berisi nama produk yang diminati.
- **Section "Butuh Website Profesional?"** `[high]` — section kecil (bukan halaman penuh) yang menyampaikan Codelora juga menerima proyek profesional/bisnis, dengan CTA WhatsApp terpisah.
- **Tentang Kami** `[medium]` — cerita singkat dengan tone santai/relatable, menekankan pengalaman membantu tugas/skripsi mahasiswa.

### Fase 2 (Penguatan)
- **Halaman Detail per Produk** `[medium]` — deskripsi lebih lengkap, galeri contoh, testimoni spesifik per produk.
- **SEO & Social Sharing dasar** `[medium]` — meta tag, open graph dioptimalkan untuk preview link yang dibagikan di TikTok bio/IG story.
- **Form Kontak** `[low]` — alternatif WhatsApp untuk yang lebih nyaman kirim brief via form.

### Fase 3 (Lanjutan)
- **Admin panel sederhana untuk katalog** `[medium — prioritas naik]` — karena konten katalog perlu sering diupdate mengikuti tren viral media sosial.
- **Blog/Tips konten** `[low]` — tips akademik/koding, tips kado digital, dll — mendukung SEO & personal branding jangka panjang.

**Non-Functional Requirements:**
- Website harus responsif penuh (mobile-first — mayoritas traffic dari link bio media sosial di HP).
- Waktu loading halaman utama < 3 detik.
- Preview link (open graph) harus menarik saat dibagikan ulang di media sosial.

## 7. Desain & UX

**Tema & Gaya Visual:**
Codelora Dev tetap bagian dari identitas "developer sungguhan" milik Codelora Group, dengan sentuhan lebih hidup dan relatable untuk audiens muda — namun secara visual harus terasa **kredibel untuk urusan akademik** (bukan cuma "lucu-lucuan"), karena ini fokus utamanya.
- **Palet warna dasar** (netral, sesuai preferensi kamu): background abu-abu dingin sangat terang (`#F5F5F4`), teks utama charcoal gelap (`#1C1E21`), abu-abu slate untuk teks sekunder (`#6B7280`), dengan aksen amber keemasan (`#F5A623`) untuk elemen developer-centric (badge, label kode) — dipakai dominan di seluruh situs, termasuk kategori Akademik & Edu.
- **Aksen tambahan untuk kategori Produk Kreatif Lainnya** — boleh ada satu warna aksen kedua yang lebih ekspresif (mis. rose/pink lembut), dipakai terbatas hanya di kartu/kategori itu saja, supaya identitas visual utama situs (yang dipimpin nuansa akademik/developer) tidak terasa terpecah.
- **Tipografi**: kombinasi monospace (JetBrains Mono, untuk label/badge) + sans-serif geometris bersih (Inter/Manrope) untuk keterbacaan.
- **Elemen signature**: kartu katalog kategori Akademik didesain seperti "file/tab" ala code editor — ini elemen visual utama situs. Kartu kategori Produk Kreatif Lainnya boleh sedikit lebih playful, tapi porsinya jauh lebih kecil di keseluruhan halaman.

**Prinsip UX:**
- First impression harus langsung mengomunikasikan "bantuan akademik/edu" sebagai inti layanan — bukan produk kreatif.
- Katalog harus jadi elemen sentral yang mudah ditemukan, dengan kategori Akademik & Edu ditampilkan lebih dulu/lebih menonjol dibanding kategori lain.
- CTA WhatsApp harus selalu mudah dijangkau tanpa scroll jauh.
- Section "Butuh Website Profesional?" ditempatkan tidak terlalu dominan (mis. mendekati footer).

**Hindari "AI slop":** Tetap berlaku penuh — hindari gradient ungu-biru generik, kombinasi cream+terracotta khas AI, dark mode dengan aksen neon tanpa alasan, ikon emoji berlebihan di UI produksi, layout kartu/hero seragam ala template SaaS, atau border-radius/shadow default tanpa niat desain. Sentuhan "playful" untuk kategori Produk Kreatif Lainnya harus tetap terasa dikurasi dengan sengaja, bukan template Canva generik.

**Animasi & Micro-interaction:**
Website harus terasa hidup dan halus, sesuai ekspektasi audiens muda yang terbiasa dengan interface modern (TikTok, Instagram, aplikasi Gen-Z lainnya). Prinsip:
- **Scroll reveal** — elemen (kartu katalog, testimoni, section) muncul dengan fade + slight slide-up saat discroll ke viewport, bukan langsung muncul statis.
- **Hover/tap state** — kartu produk dan tombol punya transisi halus (scale/opacity ringan) saat di-hover atau ditekan, memberi rasa responsif.
- **Transisi halaman** — perpindahan antar halaman (mis. homepage ke "Semua Produk") terasa mulus, bukan reload kasar.
- **Hero section** — boleh ada animasi masuk yang lebih ekspresif di awal (mis. elemen headline/CTA muncul bertahap), karena ini kesan pertama yang paling menentukan.
- **Durasi & easing** — animasi tetap singkat (150–400ms) dan pakai easing natural (ease-out), bukan animasi yang lambat/berlebihan sampai terasa mengganggu navigasi.
- **Aksesibilitas gerak** — hormati preferensi `prefers-reduced-motion` pengguna; kalau aktif, animasi dikurangi/dihilangkan otomatis.
- Animasi jangan sampai mengorbankan performa (loading tetap < 3 detik) — prioritaskan animasi ringan berbasis CSS transform/opacity dibanding animasi berat yang membebani render.

**Kartu produk interaktif (3D tilt):**
Kartu di Katalog Produk (baik unggulan di homepage maupun di halaman "Semua Produk") menggunakan efek **3D tilt** untuk kesan interaktif dan modern:
- Kartu miring mengikuti posisi kursor (mouse move) di desktop — sumbu X/Y kartu bereaksi halus terhadap posisi kursor relatif terhadap kartu (perspective + rotateX/rotateY ringan), memberi kesan kedalaman.
- Efek disertai sedikit elevasi (scale atau shadow ringan) saat kartu di-hover, supaya kartu terasa "terangkat".
- Di perangkat mobile/touch (tanpa hover), efek 3D otomatis dinonaktifkan atau diganti animasi tap sederhana (scale ringan saat ditekan) — karena tidak ada gesture mouse-move di touchscreen.
- Sudut kemiringan dibatasi kecil (mis. maksimal 8–10 derajat) supaya tetap terasa halus dan elegan, bukan berlebihan/norak.
- Tetap tunduk pada aturan `prefers-reduced-motion` — kalau aktif, efek tilt dinonaktifkan, kartu tetap statis dan sepenuhnya bisa dipakai.
- Berlaku konsisten untuk kedua kategori (Akademik & Edu dan Produk Kreatif Lainnya) — bagian dari bahasa desain situs, bukan pembeda kategori.

## 8. Scope

### Dalam scope (in-scope)
- Semua fitur Fase 1: Hero (fokus akademik), Katalog Produk (kategori Akademik & Edu sebagai utama + Produk Kreatif Lainnya sebagai sekunder), Testimoni, FAQ, Tombol WhatsApp, Section "Butuh Website Profesional?", Tentang Kami.
- Desain responsif mobile-first, dioptimalkan untuk traffic dari link bio media sosial.

### Di luar scope (out-of-scope)
- Sistem pembayaran online/checkout otomatis — transaksi tetap manual via chat.
- Portal/login klien.
- Website B2B penuh untuk Codelora Studio — proyek terpisah, dijembatani lewat satu section saja di sini.
- Multi-bahasa.
- Live chat bot otomatis.
- Menjadikan produk kreatif (bucin/kado) sebagai identitas utama brand — ini sengaja diposisikan sebagai pelengkap katalog, bukan headline pemasaran.

## 9. Alur Pengguna (User Flow)

1. Pengunjung klik link bio dari TikTok/IG/story ke website Codelora Dev.
2. Melihat hero section → langsung paham ini jasa bantuan akademik/edu untuk mahasiswa & siswa.
3. Scroll ke Katalog Produk unggulan (mayoritas Akademik & Edu) → tertarik salah satu, klik untuk lihat detail atau langsung ke "Semua Produk".
4. Kalau butuh produk kreatif lain (kado/bucin), filter kategori "Produk Kreatif Lainnya" di halaman "Semua Produk".
5. Melihat label harga di tiap item → dapat gambaran budget.
6. Membaca testimoni & FAQ → keraguan terjawab.
7. Klik tombol WhatsApp → chat langsung dengan pesan template terisi nama produk yang diminati.
8. (Alur sekunder) Pengunjung yang butuh proyek profesional scroll ke bagian bawah, temukan section "Butuh Website Profesional?", klik CTA terpisah ke WhatsApp.

## 10. Timeline

Belum ada target waktu pasti — estimasi relatif per fase sebagai acuan awal:
- **Fase 1 (MVP):** 2–4 minggu — prioritas utama untuk launch pertama, mengejar momentum konten media sosial.
- **Fase 2:** menyusul setelah Fase 1 live dan dapat feedback awal dari traffic sosial media.
- **Fase 3:** admin panel katalog dipertimbangkan lebih cepat dari rencana semula, tergantung seberapa sering katalog perlu diupdate mengikuti tren.

## 11. Risiko & Dependensi

- **Konten katalog & testimoni belum tersedia** — kalau contoh layanan akademik nyata belum cukup banyak (target 8–10), katalog bisa terasa kosong/kurang meyakinkan saat launch.
- **Kecepatan update konten** — karena marketing berbasis tren media sosial yang cepat berubah, katalog statis (hardcoded) bisa cepat terasa usang.
- **Framing layanan akademik ("joki")** — jasa bantuan tugas/skripsi berpotensi menyentuh isu integritas akademik di banyak kampus. Ini risiko reputasi & bukan sekadar soal copywriting — perlu dipikirkan framing yang lebih aman (mis. "pendampingan belajar/koding" ketimbang "joki" secara eksplisit) sebelum konten publik dipublikasikan, terutama karena akan sangat visible di TikTok/IG dan ini sekarang jadi fokus utama brand.
- **Risiko positioning produk kreatif jadi terlalu kecil** — kalau produk kreatif (bucin/kado) diturunkan porsinya terlalu jauh, calon pembeli kategori itu mungkin kesulitan menemukannya. Perlu dipastikan filter kategori tetap jelas dan mudah diakses di halaman "Semua Produk", walau tidak ditonjolkan di homepage.
- **Nomor WhatsApp & kontak resmi** — harus final sebelum build, karena jadi CTA utama.
- **Domain & hosting** — perlu dipastikan sebelum deployment.

## 12. Open Questions & Assumptions

- **[Asumsi]** Codebase dimulai dari nol (greenfield).
- **[Asumsi]** Konten katalog di-hardcode di kode untuk Fase 1, admin panel dipertimbangkan lebih awal di Fase 3 karena kebutuhan update cepat.
- **[Open question]** Budget & timeline produksi belum ditentukan.
- **[Open question]** Nomor WhatsApp resmi & akun media sosial (untuk link balik dari website) belum diberikan — wajib dikonfirmasi sebelum build dimulai.
- **[Open question]** Daftar konkret item katalog akademik beserta harga per item belum dirinci, begitu juga daftar produk kreatif pelengkap.
- **[Open question]** Testimoni pembeli nyata belum tersedia.
- **[Open question]** Framing final untuk layanan akademik ("joki" vs istilah lain) belum diputuskan — perlu didiskusikan sebelum copywriting final.
- **[Open question]** Domain & hosting untuk deployment belum dibahas.

## 13. Agent Build Spec (untuk coding agent / AI agent yang akan membangun produk ini)

### 13.1 Tech Stack & Constraints
- **Framework**: Next.js (React) — sesuai preferensi yang sudah dikonfirmasi.
- **Styling**: Tailwind CSS, dikombinasikan dengan token desain di Section 7 (agent harus mendefinisikan token custom di config, bukan pakai warna Tailwind default).
- **Animasi**: Framer Motion untuk scroll reveal, hover/tap state, transisi halaman, dan efek 3D tilt pada kartu produk (pakai `useMotionValue`/`useTransform` untuk rotateX/rotateY berbasis posisi kursor — tidak perlu library tambahan) sesuai Section 7 — animasi berbasis transform/opacity, durasi 150–400ms, hormati `prefers-reduced-motion`.
- **Codebase**: greenfield, dari nol.
- **Deployment/hosting**: belum ditentukan user — direkomendasikan Vercel kecuali user tentukan lain; **wajib dikonfirmasi ke user sebelum deployment pertama**.
- **UI harus mengikuti arahan Section 7 secara ketat**, termasuk bagian "Hindari AI slop" dan penekanan visual pada kategori Akademik & Edu sebagai fokus utama.

### 13.2 Data Model

| Entitas | Field | Tipe | Keterangan |
|---------|-------|------|------------|
| Produk | judul | string | nama produk/layanan |
| Produk | kategori | enum ("akademik", "kreatif_lainnya") | `akademik` adalah kategori utama; untuk filter katalog |
| Produk | thumbnail | image | gambar preview |
| Produk | deskripsi | string | ringkasan produk |
| Produk | unggulan | boolean | apakah tampil di homepage (prioritaskan `akademik: true` untuk homepage) |
| Produk | harga_mulai_dari | string/number | mis. "mulai Rp 100.000" |
| Produk | nego | boolean | tampilkan label "bisa nego" |
| Testimoni | nama_pembeli | string | |
| Testimoni | isi_testimoni | string | |
| Testimoni | produk_terkait | referensi ke Produk (opsional) | |
| FAQ | pertanyaan | string | |
| FAQ | jawaban | string | |

Untuk Fase 1, seluruh data disimpan sebagai konten statis di kode (file config/JSON lokal). Admin panel dipertimbangkan lebih awal di Fase 3 karena kebutuhan update katalog yang cepat.

### 13.3 API / Integration Contracts
- **WhatsApp click-to-chat**: link `https://wa.me/[nomor]?text=[pesan template berisi nama produk]` — statis, tidak butuh API. Nomor WA **wajib dikonfirmasi user**.
- **Open Graph tags**: setiap halaman produk perlu og:title & og:image yang representatif untuk preview saat link dibagikan di IG/TikTok bio.

### 13.4 Task Breakdown (Checklist untuk Agent)

**Fase 1**
- [ ] **TASK-1**: Setup project Next.js + Tailwind dengan token desain (warna, tipografi) dari Section 7, dan struktur folder sesuai Section 13.7.
  - **Acceptance criteria**: project berjalan lokal, token warna/font custom terkonfigurasi, struktur folder (`/components/ui`, `/components/sections`, `/data`, `/lib`) sudah disiapkan, tidak ada error build.
- [ ] **TASK-2**: Bangun Hero Section dengan headline fokus akademik/edu, sub-headline, CTA ke WhatsApp.
  - **Acceptance criteria**: hero responsif mobile & desktop, headline mengomunikasikan bantuan akademik sebagai pesan utama (bukan produk kreatif), CTA membuka WhatsApp dengan pesan template.
  - **Depends on**: TASK-1
- [ ] **TASK-3**: Bangun Katalog Produk unggulan di homepage, mayoritas kategori Akademik & Edu.
  - **Acceptance criteria**: menampilkan item dengan flag `unggulan: true`, tiap kartu punya thumbnail + judul + kategori + label harga (dengan indikator "bisa nego" kalau `nego: true`); kategori Akademik & Edu tampil lebih dulu/lebih dominan secara visual dibanding kategori lain; komponen `ProductCard` mendukung efek 3D tilt sesuai Section 7 (bisa dipakai ulang di TASK-4).
  - **Depends on**: TASK-1
- [ ] **TASK-4**: Bangun halaman "Semua Produk" dengan filter kategori.
  - **Acceptance criteria**: menampilkan seluruh entitas Produk dengan label harga, filter kategori berfungsi dan kedua kategori mudah diakses setara di halaman ini, responsif.
  - **Depends on**: TASK-3
- [ ] **TASK-5**: Bangun section Testimoni Pembeli.
  - **Acceptance criteria**: menampilkan minimal 3 testimoni (atau placeholder jujur kalau data belum tersedia — dikonfirmasi user), prioritaskan testimoni layanan akademik kalau tersedia.
  - **Depends on**: TASK-1
- [ ] **TASK-6**: Bangun section FAQ.
  - **Acceptance criteria**: minimal 4–5 pertanyaan dalam format accordion, bisa diakses via keyboard, utamakan pertanyaan seputar layanan akademik.
  - **Depends on**: TASK-1
- [ ] **TASK-7**: Bangun section "Butuh Website Profesional?" dengan CTA terpisah.
  - **Acceptance criteria**: section ringkas (bukan katalog penuh), ditempatkan tidak dominan (mendekati footer), CTA membuka WhatsApp dengan pesan template berbeda dari CTA katalog utama.
  - **Depends on**: TASK-1
- [ ] **TASK-8**: Bangun section Tentang Kami.
  - **Acceptance criteria**: tone santai/relatable, menekankan pengalaman membantu tugas/skripsi mahasiswa, responsif.
  - **Depends on**: TASK-1
- [ ] **TASK-9**: Implementasi tombol WhatsApp floating/persisten.
  - **Acceptance criteria**: konsisten di semua halaman, tidak menutupi konten penting, berfungsi mobile & desktop.
  - **Depends on**: TASK-2
- [ ] **TASK-10**: Implementasi animasi & micro-interaction (scroll reveal, hover state, transisi halaman, 3D tilt kartu produk) sesuai Section 7.
  - **Acceptance criteria**: kartu/section muncul dengan fade+slide-up saat discroll, kartu produk merespons posisi kursor dengan tilt halus (maks ~8–10 derajat) di desktop dan beralih ke tap-scale sederhana di mobile/touch, animasi otomatis nonaktif saat `prefers-reduced-motion` aktif, tidak mengurangi skor performa loading.
  - **Depends on**: TASK-2 s.d. TASK-9
- [ ] **TASK-11**: QA responsif & performa.
  - **Acceptance criteria**: lolos test breakpoint mobile/tablet/desktop, loading halaman utama < 3 detik termasuk dengan animasi aktif.
  - **Depends on**: TASK-10

**Fase 2**
- [ ] **TASK-12**: Halaman detail per produk.
  - **Acceptance criteria**: tiap produk unggulan punya halaman sendiri dengan galeri & testimoni terkait.
  - **Depends on**: TASK-4
- [ ] **TASK-13**: Setup SEO & Open Graph untuk social sharing.
  - **Acceptance criteria**: setiap halaman produk punya og:title/og:image unik, preview di IG/TikTok bio tampil benar.
  - **Depends on**: TASK-12
- [ ] **TASK-14**: Form kontak sebagai alternatif WhatsApp.
  - **Acceptance criteria**: form terkirim ke email yang ditentukan user, validasi input dasar; layanan pengiriman email **wajib dikonfirmasi user**.
  - **Depends on**: TASK-1

### 13.5 Edge Cases & Error Handling
- Katalog kosong (belum ada data produk): tampilkan state kosong yang mengarahkan aksi (mis. "Produk baru segera hadir"), bukan section kosong tanpa keterangan.
- Testimoni belum tersedia: gunakan placeholder yang jujur, jangan mengarang testimoni palsu.
- Link WhatsApp diakses dari desktop tanpa WhatsApp Web: pastikan fallback tetap membuka WhatsApp Web di browser.
- Gambar katalog gagal dimuat: sediakan fallback/placeholder image.
- Form kontak (Fase 2) disubmit dengan field kosong/invalid: tampilkan pesan error jelas per field.
- Pengguna dengan `prefers-reduced-motion` aktif di perangkatnya: animasi scroll reveal/transisi dikurangi atau dihilangkan, konten tetap langsung terlihat tanpa delay.
- Kategori Produk Kreatif Lainnya kosong sementara (belum ada item): tetap tampilkan opsi filter kategori, dengan state kosong yang jujur — jangan sembunyikan kategori begitu saja.

### 13.6 Batas Otonomi Agent (Guardrails)

**Boleh diputuskan sendiri oleh agent:**
- Detail implementasi styling/komponen kecil selama mengikuti token desain Section 7.
- Struktur folder/kode dan pemilihan library pendukung minor.
- Copywriting draft untuk section yang belum ada teksnya, asal ditandai sebagai draft yang perlu direview user.

**Wajib dikonfirmasi ke user dulu sebelum dieksekusi:**
- Nomor WhatsApp dan akun media sosial resmi sebelum di-hardcode.
- Nominal harga per item katalog sebelum dipublish.
- Framing final untuk layanan akademik ("joki" vs istilah lain) — jangan asumsikan sendiri, ini menyangkut risiko reputasi.
- Pilihan layanan hosting/deployment dan domain.
- Pilihan layanan pihak ketiga berbayar (mis. untuk form kontak/email di Fase 2).
- Konten testimoni — tidak boleh dikarang, harus dari data asli yang diberikan user.
- Perubahan besar pada tech stack yang belum disepakati di PRD ini.
- **Proporsi visual antara kategori Akademik & Edu vs Produk Kreatif Lainnya** — agent tidak boleh menyamakan porsi kedua kategori secara diam-diam; kategori Akademik & Edu harus tetap terasa sebagai fokus utama di homepage/hero sesuai Section 7.

### 13.7 Kualitas Kode & Maintainability

Supaya codebase mudah dirawat dan dikembangkan lebih lanjut (termasuk saat nanti dibangun Codelora Studio sebagai proyek terpisah), agent wajib mengikuti prinsip berikut — bukan cuma "asal jalan":

- **Komponen modular & reusable** — kartu produk (`ProductCard`) harus satu komponen yang dipakai ulang di homepage maupun halaman "Semua Produk", bukan diduplikasi jadi dua versi berbeda. Hal yang sama berlaku untuk `TestimoniCard`, `FAQItem`, `PriceTag`, dan tombol WhatsApp — masing-masing satu komponen, dipakai di banyak tempat.
- **Pisahkan data dari UI** — data katalog, testimoni, dan FAQ (Section 13.2) disimpan di file config/JSON terpisah, bukan di-hardcode langsung di JSX komponen. Ini juga memudahkan kalau nanti admin panel (Fase 3) dibangun.
- **Fungsi utilitas dipakai ulang, bukan diduplikasi** — logika seperti format harga (`formatHarga()`), pembuatan link WhatsApp dengan pesan template (`buildWhatsAppLink()`), dan filter kategori sebaiknya jadi fungsi terpisah di `/lib` atau `/utils`, dipanggil dari komponen manapun yang butuh — bukan ditulis ulang tiap kali.
- **Token desain terpusat** — semua warna, spacing, dan font dari Section 7 didefinisikan sekali di `tailwind.config` (atau file token terpisah), bukan warna hex di-hardcode berulang di berbagai komponen.
- **TypeScript direkomendasikan** — terutama untuk mendefinisikan tipe/interface dari entitas di Section 13.2 (`Produk`, `Testimoni`, `FAQ`), supaya kesalahan struktur data ketahuan sejak development, bukan saat runtime.
- **Batas ukuran komponen** — kalau satu file komponen sudah terasa panjang (indikasi kasar: lebih dari ~150–200 baris atau menangani lebih dari satu tanggung jawab), pecah jadi sub-komponen yang lebih kecil dan fokus.
- **Struktur folder jelas** — pisahkan antara komponen UI generik (`/components/ui` — Button, Card, Badge), komponen section spesifik halaman (`/components/sections` — Hero, Katalog, Testimoni), dan data/utilitas (`/data`, `/lib`).
- **Linting & formatting konsisten** — pakai ESLint + Prettier standar Next.js.
- **Hindari magic value** — angka atau string yang dipakai berulang (mis. breakpoint, durasi animasi 150–400ms dari Section 7) sebaiknya jadi konstanta bernama, bukan angka mentah tersebar di berbagai file.

Prinsip ini juga jadi acceptance criteria tambahan untuk **TASK-1** (setup project) — struktur folder di atas harus sudah disiapkan sejak awal, bukan menyusul belakangan setelah kode menumpuk.