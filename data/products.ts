import { Product } from '@/types';

export const productsData: Product[] = [
  {
    id: 'prod-1',
    slug: 'bantuan-tugas-web-skripsi',
    judul: 'Pendampingan & Bantuan Skripsi Web Fullstack',
    kategori: 'akademik',
    thumbnail: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80',
    deskripsi: 'Bimbingan pengerjaan aplikasi web skripsi (React, Next.js, Laravel, Node.js) lengkap dengan penjelasan alur kode & persiapan sidang.',
    deskripsiLengkap: 'Kesusahan menyelesaikan program skripsi web? Tim Codelora Dev siap membantu pengerjaan program skripsi kamu dengan arsitektur bersih, clean code, serta pendampingan langsung agar kamu paham 100% saat diuji oleh dosen pembimbing dan penguji.',
    unggulan: true,
    harga_mulai_dari: 'Rp 350.000',
    harga_number: 350000,
    nego: true,
    estimasi: '3 - 7 Hari (bisa express)',
    tags: ['Next.js', 'Laravel', 'React', 'Skripsi', 'Fullstack'],
    demoUrl: 'https://react.dev',
    fitur: [
      'Full Source Code Clean & Modular',
      'Pendampingan Live Session / Screen Share',
      'Penjelasan Arsitektur & Database ERD',
      'Garansi Revisi Dosen sampai Sidang'
    ]
  },
  {
    id: 'prod-2',
    slug: 'mentoring-koding-one-on-one',
    judul: 'Mentoring & Debugging 1-on-1 (Private Session)',
    kategori: 'akademik',
    thumbnail: 'https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=800&q=80',
    deskripsi: 'Sesi debugging kilat & pendampingan koding via Google Meet/Zoom. Atasi error membandel dan selesaikan tugas dalam hitungan jam.',
    deskripsiLengkap: 'Stuck dengan error kodingan praktikum atau bingung logika algoritma web? Ikuti sesi mentoring private bersama dev senior. Kami bimbing secara interaktif screen-share sampai error tuntas dan logika kamu makin paham.',
    unggulan: true,
    harga_mulai_dari: 'Rp 95.000',
    harga_number: 95000,
    nego: true,
    estimasi: '1 - 2 Jam / Sesi',
    tags: ['Debugging', '1-on-1 Mentoring', 'JavaScript', 'Python', 'Web Dev'],
    demoUrl: 'https://nextjs.org',
    fitur: [
      'Direct Screen-share Live Debugging',
      'Tips Clean Code & Standard Industri',
      'Jadwal Fleksibel Mengikuti Jam Kuliah',
      'Rekaman Video Sesi Pembelajaran'
    ]
  },
  {
    id: 'prod-3',
    slug: 'pembuatan-website-tugas-kuliah',
    judul: 'Bantuan Pembuatan Web Tugas Praktikum / Kuliah',
    kategori: 'akademik',
    thumbnail: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=800&q=80',
    deskripsi: 'Pengerjaan cepat tugas praktikum web dari dasar sampai framework (HTML/CSS/JS/PHP/React). Sesuai rubrik penilaian dosen.',
    deskripsiLengkap: 'Tugas praktikum pemrograman web numpuk dan deadline makin dekat? Serahkan pada Codelora Dev! Kami buatkan web sesuai spesifikasi tugas kuliahmu dengan struktur kode yang rapi dan mudah kamu pelajari ulang.',
    unggulan: true,
    harga_mulai_dari: 'Rp 150.000',
    harga_number: 150000,
    nego: true,
    estimasi: '1 - 2 Hari',
    tags: ['HTML/CSS', 'JavaScript', 'PHP Native', 'Tugas Kuliah', 'Express'],
    demoUrl: 'https://tailwindcss.com',
    fitur: [
      'Pengerjaan Express (1-2 Hari)',
      'Struktur Folder Rapi & Bebas Plagiasi',
      'Disertai Komentar Penjelasan di Kode',
      'Bonus Modul Rangkuman Alur Web'
    ]
  },
  {
    id: 'prod-4',
    slug: 'starter-kit-modul-skripsi',
    judul: 'Template Starter Kit & Source Code Skripsi',
    kategori: 'akademik',
    thumbnail: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=800&q=80',
    deskripsi: 'Template project Next.js / Laravel siap pakai yang sudah dilengkapi Authentication, Dashboard Admin, CRUD, & Export PDF.',
    deskripsiLengkap: 'Hemat waktu puluhan jam pembuatan pondasi aplikasi skripsi. Template ini berisi struktur komponen siap pakai, otentikasi role user/admin, tabel responsive, dan integrasi cetak laporan.',
    unggulan: true,
    harga_mulai_dari: 'Rp 199.000',
    harga_number: 199000,
    nego: false,
    estimasi: 'Instant Download / Setup < 1 Jam',
    tags: ['Starter Kit', 'Next.js', 'Dashboard Admin', 'CRUD', 'Skripsi'],
    demoUrl: 'https://prisma.io',
    fitur: [
      'Siap Jalankan di Localhost',
      'Desain Modern Tailwind CSS',
      'Role Authentication (Admin & User)',
      'Panduan Instalasi & Documentation'
    ]
  },
  {
    id: 'prod-5',
    slug: 'revisi-program-skripsi-express',
    judul: 'Revisi Fast-Track Program Skripsi Dosen',
    kategori: 'akademik',
    thumbnail: 'https://images.unsplash.com/photo-1504639725590-34d0984388bd?auto=format&fit=crop&w=800&q=80',
    deskripsi: 'Dosen minta tambah fitur H-2 sidang? Kami bantu modifikasi database, integrasi API tambahan, atau perbaikan UI secara express.',
    deskripsiLengkap: 'Jangan panik saat dosen pembimbing memberikan revisi mendadak menjelang seminar hasil atau sidang. Tim kami berpengalaman menangani perubahan sistem darurat secara cepat dan presisi.',
    unggulan: true,
    harga_mulai_dari: 'Rp 180.000',
    harga_number: 180000,
    nego: true,
    estimasi: '12 - 48 Jam',
    tags: ['Revisi Skripsi', 'Express Service', 'Database Fix', 'API Integration'],
    demoUrl: 'https://typescriptlang.org',
    fitur: [
      'Penanganan Darurat H-1 sampai H-3 Sidang',
      'Perbaikan Bug & Modifikasi Database',
      'Penyesuaian UI/UX Sesuai Catatan Dosen',
      'Video Penjelasan Perubahan Kode'
    ]
  },
  {
    id: 'prod-6',
    slug: 'website-bucin-romantic',
    judul: 'Website Bucin & Interactive Love Gallery',
    kategori: 'kreatif_lainnya',
    thumbnail: 'https://images.unsplash.com/photo-1518199266791-5375a83190b7?auto=format&fit=crop&w=800&q=80',
    deskripsi: 'Website romantis interaktif untuk doi! Musik latar pilihan, galeri foto kenangan, mini quiz kesukaan, dan countdown hari jadian.',
    deskripsiLengkap: 'Bikin kado anti-mainstream buat pacar atau gebetan! Website bucin kustom ini menyajikan perjalanan kisah cinta kalian dengan visual manis, efek animasi heart, lagu favorit, dan pesan rahasia yang bisa diisi sendiri.',
    unggulan: false,
    harga_mulai_dari: 'Rp 85.000',
    harga_number: 85000,
    nego: true,
    estimasi: '1 Hari',
    tags: ['Website Bucin', 'Kado Romantis', 'Anniversary', 'Interactive Page'],
    demoUrl: 'https://bucin-01.vercel.app/',
    fitur: [
      'Custom Audio Background Music',
      'Interactive Photo Carousel & Memory Timeline',
      'Countdown Timer Jadian / Anniversary',
      'Link Khusus Bisa Dibuka di HP'
    ]
  },
  {
    id: 'prod-7',
    slug: 'kado-digital-birthday',
    judul: 'Kado Ultah Digital Interaktif (Mini Game / Quest)',
    kategori: 'kreatif_lainnya',
    thumbnail: 'https://images.unsplash.com/photo-1513151233558-d860c5398176?auto=format&fit=crop&w=800&q=80',
    deskripsi: 'Surprise ulang tahun berbasis web dengan fitur buka kado interaktif, ucapan ucapan manis, mini quest seru, dan animasi confetti.',
    deskripsiLengkap: 'Kirimkan ucapan ulang tahun yang tak terlupakan untuk sahabat atau pasangan melalui website kado digital interaktif. Lengkap dengan tantangan tebak-tebakan lucu sebelum membuka kado virtual!',
    unggulan: false,
    harga_mulai_dari: 'Rp 75.000',
    harga_number: 75000,
    nego: true,
    estimasi: '1 Hari',
    tags: ['Kado Ultah', 'Birthday Card', 'Mini Game', 'Surprise Web'],
    demoUrl: 'https://canvas-confetti.js.org',
    fitur: [
      'Mini Quest & Interactive Unboxing',
      'Custom Surprise Messages & Wishes',
      'Upload Foto-foto Kenangan Unik',
      'Efek Confetti & Sound Effects'
    ]
  },
  {
    id: 'prod-8',
    slug: 'undangan-web-kreatif',
    judul: 'Undangan Web Unik & Event Page',
    kategori: 'kreatif_lainnya',
    thumbnail: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=800&q=80',
    deskripsi: 'Halaman web unik untuk pesta ulang tahun, graduation party, atau event komunitas dengan RSVP interaktif & petunjuk lokasi.',
    deskripsiLengkap: 'Buat acara pesta kelulusan atau ulang tahunmu semakin keren dengan undangan digital berbasis web yang kekinian. Tamu bisa langsung mengkonfirmasi kehadiran dan cek peta lokasi.',
    unggulan: false,
    harga_mulai_dari: 'Rp 120.000',
    harga_number: 120000,
    nego: true,
    estimasi: '1 - 2 Hari',
    tags: ['Undangan Web', 'Graduation', 'Event Page', 'RSVP Digital'],
    demoUrl: 'https://framer.com',
    fitur: [
      'Form Konfirmasi RSVP Kehadiran',
      'Integrasi Peta Lokasi Google Maps',
      'Countdown Timer Acara',
      'Desain Visual Eye-Catching'
    ]
  },
  {
    id: 'prod-9',
    slug: 'custom-request-web-bucin',
    judul: 'Custom Request Website Bucin & Interactive Gift (Bikin dari Nol / Sesuai Ide Kamu)',
    kategori: 'kreatif_lainnya',
    thumbnail: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=800&q=80',
    deskripsi: 'Punya konsep kado digital atau ide website bucin unik dari TikTok/IG yang tidak ada di template? Kirim ide & referensimu, kami buatkan khusus dari nol!',
    deskripsiLengkap: 'Ingin membuat kado digital yang benar-benar personal dan beda dari yang lain? Apakah kamu melihat inspirasi video menarik di TikTok/Instagram dan ingin mereplika atau menggabungkan ide-idemu sendiri? Tim Codelora Dev siap merealisasikannya!',
    unggulan: true,
    harga_mulai_dari: 'Rp 110.000',
    harga_number: 110000,
    nego: true,
    estimasi: '1 - 2 Hari',
    tags: ['Custom Request', 'Bucin Unik', 'Ide Sendiri', 'Interactive Web'],
    demoUrl: 'https://stitch.withgoogle.com',
    fitur: [
      'Bebas Kirim Referensi Video TikTok / Instagram',
      'Custom Design, Audio, Mini Game, & Animasi',
      'Bisa Tambah Fitur Pesan Rahasia & Quiz',
      'Free Setup & Subdomain Link Siap Share'
    ]
  },
  {
    id: 'prod-10',
    slug: 'custom-request-aplikasi-tugas',
    judul: 'Custom Request Fitur Aplikasi / Tugas Khusus (Sesuai Brief Dosen)',
    kategori: 'akademik',
    thumbnail: 'https://images.unsplash.com/photo-1522542550221-31fd19575a2d?auto=format&fit=crop&w=800&q=80',
    deskripsi: 'Punya brief praktikum atau proposal skripsi unik yang butuh arsitektur khusus? Kirimkan spesifikasi modulmu dan kami kembangkan dari nol!',
    deskripsiLengkap: 'Jika tugas kuliah atau skripsi web milikmu membutuhkan integrasi API khusus, algoritma unik, atau fitur yang tidak ada dalam paket standar, hubungi kami untuk mendiskusikan brief khususmu.',
    unggulan: true,
    harga_mulai_dari: 'Rp 180.000',
    harga_number: 180000,
    nego: true,
    estimasi: '2 - 5 Hari',
    tags: ['Custom Feature', 'Brief Dosen', 'Bikin dari Nol', 'Fullstack Custom'],
    demoUrl: 'https://nextjs.org',
    fitur: [
      'Pengerjaan Sesuai Spesifikasi Brief & Rubrik Dosen',
      'Bebas Pilih Tech Stack (React / Next.js / Laravel / PHP)',
      'Sesi Pendampingan Live 1-on-1 via GMeet',
      'Garansi Penyesuaian Fitur Sesuai Brief'
    ]
  }
];
