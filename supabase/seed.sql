-- Codelora Dev content seed
-- Review and run manually after 001_initial_content.sql.
-- Idempotent: rerunning updates the deterministic IDs below.

begin;

insert into public.products (
  id, slug, title, category, thumbnail_path, short_description, full_description,
  featured, price_amount, negotiable, estimate, tags, features, demo_url,
  status, sort_order, published_at
)
values
(
  '00000000-0000-4000-8000-000000000001',
  'bantuan-tugas-web-skripsi',
  'Pendampingan & Bantuan Skripsi Web Fullstack',
  'akademik',
  'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80',
  'Bimbingan pengerjaan aplikasi web skripsi (React, Next.js, Laravel, Node.js) lengkap dengan penjelasan alur kode & persiapan sidang.',
  'Kesusahan menyelesaikan program skripsi web? Tim Codelora Dev siap membantu pengerjaan program skripsi kamu dengan arsitektur bersih, clean code, serta pendampingan langsung agar kamu paham 100% saat diuji oleh dosen pembimbing dan penguji.',
  true, 350000, true, '3 - 7 Hari (bisa express)',
  array['Next.js','Laravel','React','Skripsi','Fullstack'],
  array['Full Source Code Clean & Modular','Pendampingan Live Session / Screen Share','Penjelasan Arsitektur & Database ERD','Garansi Revisi Dosen sampai Sidang'],
  'https://react.dev', 'published', 1, now()
),
(
  '00000000-0000-4000-8000-000000000002',
  'mentoring-koding-one-on-one',
  'Mentoring & Debugging 1-on-1 (Private Session)',
  'akademik',
  'https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=800&q=80',
  'Sesi debugging kilat & pendampingan koding via Google Meet/Zoom. Atasi error membandel dan selesaikan tugas dalam hitungan jam.',
  'Stuck dengan error kodingan praktikum atau bingung logika algoritma web? Ikuti sesi mentoring private bersama dev senior. Kami bimbing secara interaktif screen-share sampai error tuntas dan logika kamu makin paham.',
  true, 95000, true, '1 - 2 Jam / Sesi',
  array['Debugging','1-on-1 Mentoring','JavaScript','Python','Web Dev'],
  array['Direct Screen-share Live Debugging','Tips Clean Code & Standard Industri','Jadwal Fleksibel Mengikuti Jam Kuliah','Rekaman Video Sesi Pembelajaran'],
  'https://nextjs.org', 'published', 2, now()
),
(
  '00000000-0000-4000-8000-000000000003',
  'pembuatan-website-tugas-kuliah',
  'Bantuan Pembuatan Web Tugas Praktikum / Kuliah',
  'akademik',
  'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=800&q=80',
  'Pengerjaan cepat tugas praktikum web dari dasar sampai framework (HTML/CSS/JS/PHP/React). Sesuai rubrik penilaian dosen.',
  'Tugas praktikum pemrograman web numpuk dan deadline makin dekat? Serahkan pada Codelora Dev! Kami buatkan web sesuai spesifikasi tugas kuliahmu dengan struktur kode yang rapi dan mudah kamu pelajari ulang.',
  true, 150000, true, '1 - 2 Hari',
  array['HTML/CSS','JavaScript','PHP Native','Tugas Kuliah','Express'],
  array['Pengerjaan Express (1-2 Hari)','Struktur Folder Rapi & Bebas Plagiasi','Disertai Komentar Penjelasan di Kode','Bonus Modul Rangkuman Alur Web'],
  'https://tailwindcss.com', 'published', 3, now()
),
(
  '00000000-0000-4000-8000-000000000004',
  'starter-kit-modul-skripsi',
  'Template Starter Kit & Source Code Skripsi',
  'akademik',
  'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=800&q=80',
  'Template project Next.js / Laravel siap pakai yang sudah dilengkapi Authentication, Dashboard Admin, CRUD, & Export PDF.',
  'Hemat waktu puluhan jam pembuatan pondasi aplikasi skripsi. Template ini berisi struktur komponen siap pakai, otentikasi role user/admin, tabel responsive, dan integrasi cetak laporan.',
  true, 199000, false, 'Instant Download / Setup < 1 Jam',
  array['Starter Kit','Next.js','Dashboard Admin','CRUD','Skripsi'],
  array['Siap Jalankan di Localhost','Desain Modern Tailwind CSS','Role Authentication (Admin & User)','Panduan Instalasi & Documentation'],
  'https://prisma.io', 'published', 4, now()
),
(
  '00000000-0000-4000-8000-000000000005',
  'revisi-program-skripsi-express',
  'Revisi Fast-Track Program Skripsi Dosen',
  'akademik',
  'https://images.unsplash.com/photo-1504639725590-34d0984388bd?auto=format&fit=crop&w=800&q=80',
  'Dosen minta tambah fitur H-2 sidang? Kami bantu modifikasi database, integrasi API tambahan, atau perbaikan UI secara express.',
  'Jangan panik saat dosen pembimbing memberikan revisi mendadak menjelang seminar hasil atau sidang. Tim kami berpengalaman menangani perubahan sistem darurat secara cepat dan presisi.',
  true, 180000, true, '12 - 48 Jam',
  array['Revisi Skripsi','Express Service','Database Fix','API Integration'],
  array['Penanganan Darurat H-1 sampai H-3 Sidang','Perbaikan Bug & Modifikasi Database','Penyesuaian UI/UX Sesuai Catatan Dosen','Video Penjelasan Perubahan Kode'],
  'https://typescriptlang.org', 'published', 5, now()
),
(
  '00000000-0000-4000-8000-000000000006',
  'website-bucin-romantic',
  'Website Bucin & Interactive Love Gallery',
  'kreatif_lainnya',
  'https://images.unsplash.com/photo-1518199266791-5375a83190b7?auto=format&fit=crop&w=800&q=80',
  'Website romantis interaktif untuk doi! Musik latar pilihan, galeri foto kenangan, mini quiz kesukaan, dan countdown hari jadian.',
  'Bikin kado anti-mainstream buat pacar atau gebetan! Website bucin kustom ini menyajikan perjalanan kisah cinta kalian dengan visual manis, efek animasi heart, lagu favorit, dan pesan rahasia yang bisa diisi sendiri.',
  false, 85000, true, '1 Hari',
  array['Website Bucin','Kado Romantis','Anniversary','Interactive Page'],
  array['Custom Audio Background Music','Interactive Photo Carousel & Memory Timeline','Countdown Timer Jadian / Anniversary','Link Khusus Bisa Dibuka di HP'],
  'https://bucin-01.vercel.app/', 'published', 6, now()
),
(
  '00000000-0000-4000-8000-000000000007',
  'kado-digital-birthday',
  'Kado Ultah Digital Interaktif (Mini Game / Quest)',
  'kreatif_lainnya',
  'https://images.unsplash.com/photo-1513151233558-d860c5398176?auto=format&fit=crop&w=800&q=80',
  'Surprise ulang tahun berbasis web dengan fitur buka kado interaktif, ucapan ucapan manis, mini quest seru, dan animasi confetti.',
  'Kirimkan ucapan ulang tahun yang tak terlupakan untuk sahabat atau pasangan melalui website kado digital interaktif. Lengkap dengan tantangan tebak-tebakan lucu sebelum membuka kado virtual!',
  false, 75000, true, '1 Hari',
  array['Kado Ultah','Birthday Card','Mini Game','Surprise Web'],
  array['Mini Quest & Interactive Unboxing','Custom Surprise Messages & Wishes','Upload Foto-foto Kenangan Unik','Efek Confetti & Sound Effects'],
  'https://canvas-confetti.js.org', 'published', 7, now()
),
(
  '00000000-0000-4000-8000-000000000008',
  'undangan-web-kreatif',
  'Undangan Web Unik & Event Page',
  'kreatif_lainnya',
  'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=800&q=80',
  'Halaman web unik untuk pesta ulang tahun, graduation party, atau event komunitas dengan RSVP interaktif & petunjuk lokasi.',
  'Buat acara pesta kelulusan atau ulang tahunmu semakin keren dengan undangan digital berbasis web yang kekinian. Tamu bisa langsung mengkonfirmasi kehadiran dan cek peta lokasi.',
  false, 120000, true, '1 - 2 Hari',
  array['Undangan Web','Graduation','Event Page','RSVP Digital'],
  array['Form Konfirmasi RSVP Kehadiran','Integrasi Peta Lokasi Google Maps','Countdown Timer Acara','Desain Visual Eye-Catching'],
  'https://framer.com', 'published', 8, now()
),
(
  '00000000-0000-4000-8000-000000000009',
  'custom-request-web-bucin',
  'Custom Request Website Bucin & Interactive Gift (Bikin dari Nol / Sesuai Ide Kamu)',
  'kreatif_lainnya',
  'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=800&q=80',
  'Punya konsep kado digital atau ide website bucin unik dari TikTok/IG yang tidak ada di template? Kirim ide & referensimu, kami buatkan khusus dari nol!',
  'Ingin membuat kado digital yang benar-benar personal dan beda dari yang lain? Apakah kamu melihat inspirasi video menarik di TikTok/Instagram dan ingin mereplika atau menggabungkan ide-idemu sendiri? Tim Codelora Dev siap merealisasikannya!',
  true, 110000, true, '1 - 2 Hari',
  array['Custom Request','Bucin Unik','Ide Sendiri','Interactive Web'],
  array['Bebas Kirim Referensi Video TikTok / Instagram','Custom Design, Audio, Mini Game, & Animasi','Bisa Tambah Fitur Pesan Rahasia & Quiz','Free Setup & Subdomain Link Siap Share'],
  'https://stitch.withgoogle.com', 'published', 9, now()
),
(
  '00000000-0000-4000-8000-000000000010',
  'custom-request-aplikasi-tugas',
  'Custom Request Fitur Aplikasi / Tugas Khusus (Sesuai Brief Dosen)',
  'akademik',
  'https://images.unsplash.com/photo-1522542550221-31fd19575a2d?auto=format&fit=crop&w=800&q=80',
  'Punya brief praktikum atau proposal skripsi unik yang butuh arsitektur khusus? Kirimkan spesifikasi modulmu dan kami kembangkan dari nol!',
  'Jika tugas kuliah atau skripsi web milikmu membutuhkan integrasi API khusus, algoritma unik, atau fitur yang tidak ada dalam paket standar, hubungi kami untuk mendiskusikan brief khususmu.',
  true, 180000, true, '2 - 5 Hari',
  array['Custom Feature','Brief Dosen','Bikin dari Nol','Fullstack Custom'],
  array['Pengerjaan Sesuai Spesifikasi Brief & Rubrik Dosen','Bebas Pilih Tech Stack (React / Next.js / Laravel / PHP)','Sesi Pendampingan Live 1-on-1 via GMeet','Garansi Penyesuaian Fitur Sesuai Brief'],
  'https://nextjs.org', 'published', 10, now()
)
on conflict (id) do update set
  slug = excluded.slug,
  title = excluded.title,
  category = excluded.category,
  thumbnail_path = excluded.thumbnail_path,
  short_description = excluded.short_description,
  full_description = excluded.full_description,
  featured = excluded.featured,
  price_amount = excluded.price_amount,
  negotiable = excluded.negotiable,
  estimate = excluded.estimate,
  tags = excluded.tags,
  features = excluded.features,
  demo_url = excluded.demo_url,
  status = excluded.status,
  sort_order = excluded.sort_order,
  published_at = excluded.published_at;

update public.products
set highlight_badges = array['Garansi Revisi Dosen']
where category = 'akademik'
  and cardinality(highlight_badges) = 0;

insert into public.faqs (id, question, answer, category, status, sort_order, published_at)
values
('10000000-0000-4000-8000-000000000001','Bagaimana alur pengerjaan bantuan tugas / skripsi web?','Alur sangat mudah: 1) Chat admin via WhatsApp & kirimkan brief/soal tugas/proposal skripsi. 2) Sepakati estimasi waktu dan biaya (bisa nego). 3) Tim kami mulai pengerjaan setelah DP. 4) Demo program via video/live screen-share. 5) Pelunasan & penyerahan full source code + sesi penjelasan alur kode.','akademik','published',1,now()),
('10000000-0000-4000-8000-000000000002','Apakah saya akan diajarkan cara kerja programnya agar paham saat sidang?','Tentu saja! Fokus utama Codelora Dev adalah edukasi & pendampingan. Setiap program disertai penjelasan alur kode, struktur database, dan kami sediakan sesi mentoring 1-on-1 via Google Meet agar kamu siap 100% saat ditanya dosen.','akademik','published',2,now()),
('10000000-0000-4000-8000-000000000003','Apakah ada garansi revisi jika dosen minta perubahan?','Ya, kami memberikan garansi revisi gratis sesuai brief awal. Jika ada penambahan fitur baru di luar kesepakatan awal, kami tetap bantu dengan penyesuaian biaya yang sangat terjangkau bagi mahasiswa.','akademik','published',3,now()),
('10000000-0000-4000-8000-000000000004','Berapa lama estimasi pengerjaan tugas atau program skripsi?','Untuk tugas praktikum rutin: 1-2 hari. Untuk revisi express darurat: 12-24 jam. Untuk skripsi web fullstack dari nol: 3-7 hari (tergantung kompleksitas modul).','akademik','published',4,now()),
('10000000-0000-4000-8000-000000000005','Apakah harga masih bisa dinegosiasikan?','Bisa banget! Kami memahami budget mahasiswa. Semua item berlabel "bisa nego" dapat disesuaikan dengan scope fitur dan kemampuan kantong kamu.','umum','published',5,now()),
('10000000-0000-4000-8000-000000000006','Bagaimana jika saya butuh website profesional untuk bisnis / UMKM?','Untuk kebutuhan website bisnis profesional (B2B/Company Profile/SaaS), Codelora Group menyediakannya melalui divisi Codelora Studio. Kamu bisa klik bagian "Butuh Website Profesional?" di bagian bawah situs untuk langsung terhubung dengan tim B2B kami.','umum','published',6,now())
on conflict (id) do update set question=excluded.question, answer=excluded.answer, category=excluded.category, status=excluded.status, sort_order=excluded.sort_order, published_at=excluded.published_at;

insert into public.testimonials (id, customer_name, customer_role, body, rating, category, avatar_path, status, sort_order, published_at)
values
('20000000-0000-4000-8000-000000000001','Rian Pratama','Mahasiswa Teknik Informatika, Semester 8','Parah sih, H-4 sidang skripsi web Next.js saya masih banyak error di integrasi payment gateway & auth. Dibantu 1-on-1 via GMeet sama mas dari Codelora Dev, diajarin alur kodenya sampe paham. Sidang dapet nilai A!',5,'akademik',null,'published',1,now()),
('20000000-0000-4000-8000-000000000002','Anisa Rahmawati','Mahasiswi Sistem Informasi, Semester 6','Tugas praktikum Pemrograman Web (PHP & MySQL) mendadak deadline besok. Hasil kodingannya Codelora Dev super bersih, dikasih komentar di setiap function jadi gampang banget dipelajari buat presentasi depan dosen.',5,'akademik',null,'published',2,now()),
('20000000-0000-4000-8000-000000000003','Fikri Haikal','Mahasiswa Ilmu Komputer, Semester 7','Paling mantap fitur garansi revisi dosennya! Dosen pembimbing sempet minta ubah struktur ERD dan tambah fitur ekspor Excel. Codelora Dev kerjain cepat tanpa ribet dan harganya ramah dompet mahasiswa.',5,'akademik',null,'published',3,now()),
('20000000-0000-4000-8000-000000000004','Dhea Kusuma','Pengguna Kado Digital','Pesen website bucin buat surprise anniversary pacar. Hasilnya aesthetic parah dan musik latarnya pas banget. Pacar aku seneng banget sampe terharu liat gallery kenangan kita!',5,'kreatif_lainnya',null,'published',4,now())
on conflict (id) do update set customer_name=excluded.customer_name, customer_role=excluded.customer_role, body=excluded.body, rating=excluded.rating, category=excluded.category, avatar_path=excluded.avatar_path, status=excluded.status, sort_order=excluded.sort_order, published_at=excluded.published_at;

insert into public.site_settings (
  singleton_key, business_name, whatsapp_number, whatsapp_default_message,
  site_url, instagram_url, tiktok_url, seo_title, seo_description
)
values (
  'global',
  'Codelora Dev',
  '6285111245634',
  'Halo Codelora Dev! Saya ingin berkonsultasi mengenai layanan yang tersedia.',
  'https://codelora-dev.com',
  null,
  null,
  'Codelora Dev — Bantuan Tugas & Skripsi Web Mahasiswa',
  'Solusi bantuan tugas web, skripsi fullstack, mentoring koding, dan produk digital interaktif untuk mahasiswa.'
)
on conflict (singleton_key) do update set
  business_name=excluded.business_name,
  whatsapp_number=excluded.whatsapp_number,
  whatsapp_default_message=excluded.whatsapp_default_message,
  site_url=excluded.site_url,
  instagram_url=excluded.instagram_url,
  tiktok_url=excluded.tiktok_url,
  seo_title=excluded.seo_title,
  seo_description=excluded.seo_description;

commit;

select
  (select count(*) from public.products) as products,
  (select count(*) from public.faqs) as faqs,
  (select count(*) from public.testimonials) as testimonials,
  (select count(*) from public.site_settings) as site_settings;
