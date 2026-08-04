import type { SiteContentConfig, SiteSettings } from '@/types';

export const DEFAULT_SITE_CONTENT_CONFIG: SiteContentConfig = {
  hero: {
    titlePrefix: 'Bantuan',
    titleHighlight: 'Tugas Web & Skripsi',
    titleSuffix: 'Mahasiswa, Cepat & Terjangkau.',
    description:
      'Stuck dengan kodingan praktikum atau dikejar deadline revisi skripsi dosen? Tim Codelora Dev siap bimbing 1-on-1, perbaiki bug, hingga buatkan program fullstack siap sidang.',
    benefits: [
      { title: 'Garansi Revisi', subtitle: 'Sampai Sidang' },
      { title: 'Pengerjaan Express', subtitle: '1 - 3 Hari Selesai' },
      { title: 'Pendampingan 1-on-1', subtitle: 'Paham Alur Kode' },
    ],
    primaryCta: 'Konsultasi Tugas via WhatsApp',
    secondaryCta: 'Lihat Katalog Service',
    secondaryNote: 'Juga melayani pembuatan website bucin, kado ultah digital interaktif, & undangan web.',
  },
  sections: {
    featured: {
      eyebrow: 'KATALOG UNGGULAN',
      title: 'Layanan & Bantuan Akademik Terpopuler',
      description:
        'Dipercaya mahasiswa untuk menyelesaikan skripsi web, tugas praktikum, hingga sesi mentoring koding 1-on-1 dengan harga terjangkau.',
    },
    calculator: {
      eyebrow: 'SIMULASI HARGA TRANSPARAN',
      title: 'Hitung Estimasi Biaya Tugasmu Secara Real-Time.',
      description:
        'Gunakan simulasi kalkulator interaktif untuk mengetahui kisaran biaya dan estimasi waktu sebelum berkonsultasi via WhatsApp.',
      highlights: [
        'Tanpa Biaya Tersembunyi',
        'Harga Bisa Dinegosiasikan Sesuai Scope',
        'Bisa DP Terlebih Dahulu',
      ],
    },
    testimonials: {
      eyebrow: 'TESTIMONI PEMBELI',
      title: 'Cerita Sukses Mahasiswa & Klien',
      description: 'Pengalaman nyata pelanggan yang telah menggunakan layanan Codelora Dev.',
    },
    faq: {
      eyebrow: 'PERTANYAAN UMUM',
      title: 'FAQ Layanan Codelora Dev',
      description: 'Hal-hal yang sering ditanyakan seputar layanan, proses pengerjaan, revisi, dan biaya.',
    },
    about: {
      eyebrow: 'TENTANG CODELORA DEV',
      title: 'Dibuat oleh Developer Sungguhan, Hadir Khusus untuk Kantong Mahasiswa.',
      description: '',
      paragraphs: [
        'Kami paham rasanya dikejar deadline, stuck dengan bug, atau bingung menyelaraskan database dengan antarmuka web.',
        'Codelora Dev hadir untuk mendampingi mahasiswa dan siswa. Kami tidak sekadar menyerahkan kode, tetapi membantu pelanggan memahami alur sistem.',
      ],
      highlights: [
        'Berpengalaman Menangani Skripsi & Tugas Web',
        'Teknologi Modern',
        'Code Quality Terjaga',
        'Katalog Produk Kreatif Digital',
      ],
      quote: 'Fokus utama kami adalah kualitas pengerjaan dan pemahaman pelanggan.',
    },
    customRequest: {
      eyebrow: 'CUSTOM APPLICATION & CREATIVE ORDER',
      title: 'Punya Ide Website atau Aplikasi Unik Sendiri?',
      description:
        'Kirim referensi dan brief kebutuhanmu, lalu kami bantu merancang solusi yang sesuai dari nol.',
      highlights: [
        'Bebas Kirim Link atau Video Referensi',
        'Custom Fitur, Desain, & Animasi',
        'Harga Nego Sesuai Budget & Scope',
        'Diskusi Wireframe & Desain',
      ],
      ctaTitle: 'Konsultasikan Idemu',
      ctaDescription: 'Tim kami siap merancang sesuai kebutuhanmu',
      ctaLabel: 'Diskusi Ide Custom via WA',
    },
    b2b: {
      eyebrow: 'CODELORA STUDIO (B2B DIVISION)',
      title: 'Mewakili Perusahaan, Bisnis, atau UMKM?',
      description:
        'Untuk website perusahaan, e-commerce, sistem manajemen, atau aplikasi custom, hubungi divisi B2B kami.',
      ctaLabel: 'Hubungi Codelora Studio B2B',
    },
    catalog: {
      eyebrow: 'KATALOG SERVICE & PRODUK',
      title: 'Semua Layanan Akademik & Produk Kreatif',
      description: 'Temukan layanan pengembangan web, mentoring koding, hingga produk digital interaktif.',
    },
  },
  productProcesses: {
    akademik: [
      {
        title: 'Brief & Nego',
        description: 'Kirim detail kebutuhan untuk menyepakati scope, biaya, dan deadline.',
      },
      {
        title: 'DP & Eksekusi',
        description: 'Pengerjaan dimulai setelah kesepakatan dan progres diberikan berkala.',
      },
      {
        title: 'Demo & Pendampingan',
        description: 'Hasil didemokan dan alur kode dijelaskan sesuai paket layanan.',
      },
      {
        title: 'Pelunasan & Revisi',
        description: 'Source code diserahkan dan revisi mengikuti kesepakatan awal.',
      },
    ],
    kreatif_lainnya: [
      { title: 'Kirim Ide', description: 'Bagikan konsep, materi, dan referensi visual yang diinginkan.' },
      {
        title: 'Konfirmasi Desain',
        description: 'Kami menyepakati tampilan, fitur, biaya, dan target pengerjaan.',
      },
      { title: 'Produksi & Preview', description: 'Produk dibuat lalu diberikan preview untuk diperiksa.' },
      {
        title: 'Finalisasi',
        description: 'Revisi yang disepakati diterapkan sebelum hasil akhir diserahkan.',
      },
    ],
    layanan_umum: [
      {
        title: 'Konsultasi Kebutuhan',
        description: 'Ceritakan kebutuhan layanan agar kami dapat memahami ruang lingkup pengerjaan.',
      },
      {
        title: 'Konfirmasi Penawaran',
        description: 'Kami menyepakati hasil akhir, biaya, dan estimasi waktu pengerjaan.',
      },
      {
        title: 'Pengerjaan',
        description: 'Layanan dikerjakan sesuai detail dan jadwal yang telah disepakati.',
      },
      {
        title: 'Pemeriksaan & Selesai',
        description: 'Hasil diperiksa bersama sebelum pekerjaan dinyatakan selesai.',
      },
    ],
  },
  calculator: {
    services: [
      { id: 'skripsi', name: 'Pendampingan & Bantuan Skripsi Web Fullstack', basePrice: 350000 },
      { id: 'tugas', name: 'Pembuatan Web Tugas Praktikum / Kuliah', basePrice: 150000 },
      { id: 'mentoring', name: 'Mentoring & Debugging 1-on-1', basePrice: 95000 },
      { id: 'kreatif', name: 'Website Kreatif & Kado Digital', basePrice: 85000 },
    ],
    deadlines: [
      { id: 'express', label: 'Express (1-2 Hari)', multiplier: 1.25 },
      { id: 'standard', label: 'Standar (3-5 Hari)', multiplier: 1 },
      { id: 'relax', label: 'Santai (> 7 Hari)', multiplier: 0.9 },
    ],
    addonLabel: 'Tambah Sesi Live Screen-Share 1-on-1',
    addonPrice: 25000,
    negotiableLabel: 'Masih Bisa Nego',
    disclaimer: 'Estimasi dapat berubah setelah scope kebutuhan diperiksa.',
  },
  stats: [
    { value: '150+', label: 'Project Selesai' },
    { value: '99%', label: 'Kepuasan Pelanggan' },
    { value: '< 3 jam', label: 'Rata-rata Respons' },
    { value: '4.9/5', label: 'Rating Pelanggan' },
  ],
  whatsappTemplates: {
    general: 'Halo Codelora Dev! Saya ingin berkonsultasi mengenai layanan yang tersedia.',
    product:
      'Halo Codelora Dev! Saya tertarik dengan produk "[Nama Produk]". Boleh dibantu info detail dan estimasinya?',
    liveDemo:
      'Halo Codelora Dev! Saya sudah melihat demo "[Nama Produk]" ([URL Demo]) dan tertarik untuk memesan.',
    customRequest: 'Halo Codelora Dev! Saya punya ide custom website atau aplikasi dan ingin berkonsultasi.',
    calculator:
      'Halo Codelora Dev! Saya tertarik dengan "[Nama Layanan]", deadline [Deadline], estimasi [Estimasi Harga]. Mohon konsultasinya.',
    b2b: 'Halo Codelora Studio! Saya mewakili bisnis/perusahaan dan ingin berkonsultasi mengenai website atau sistem profesional.',
  },
  footer: {
    statusText: 'Siap menerima project baru',
    primaryLinks: [
      { label: 'Bantuan Skripsi Web Fullstack', href: '/produk?kategori=akademik' },
      { label: 'Mentoring & Debugging 1-on-1', href: '/produk?kategori=akademik' },
      { label: 'Jasa Tugas Web Praktikum', href: '/produk?kategori=akademik' },
    ],
    creativeLinks: [
      { label: 'Website Bucin & Love Gallery', href: '/produk?kategori=kreatif_lainnya' },
      { label: 'Kado Digital Interaktif', href: '/produk?kategori=kreatif_lainnya' },
      { label: 'Undangan Digital & Event Page', href: '/produk?kategori=kreatif_lainnya' },
    ],
    contactText: 'Punya pertanyaan atau butuh estimasi biaya? Hubungi kami langsung melalui WhatsApp.',
    contactCta: 'Chat WhatsApp',
    copyrightSuffix: 'Part of Codelora Group. All rights reserved.',
    highlights: ['Revisi Sesuai Kesepakatan', 'Pengerjaan Terjadwal'],
  },
  techStacks: [
    { name: 'Next.js', category: 'Fullstack' },
    { name: 'React', category: 'Frontend' },
    { name: 'Laravel', category: 'PHP Framework' },
    { name: 'Node.js & Express', category: 'Backend API' },
    { name: 'TypeScript', category: 'Type Safety' },
    { name: 'Tailwind CSS', category: 'Styling UI' },
    { name: 'Python & FastAPI', category: 'AI & Data' },
    { name: 'MySQL & PostgreSQL', category: 'Database' },
  ],
};

export const DEFAULT_SITE_SETTINGS: SiteSettings = {
  namaBisnis: 'Codelora Dev',
  tagline: 'Academic & Edu Tech',
  logoUrl: '',
  logoPath: '',
  footerLogoUrl: '',
  footerLogoPath: '',
  faviconUrl: '',
  faviconPath: '',
  ogImageUrl: '',
  ogImagePath: '',
  nomorWhatsApp: '6285111245634',
  pesanWhatsAppDefault: 'Halo Codelora Dev! Saya ingin berkonsultasi mengenai layanan yang tersedia.',
  businessEmail: '',
  businessHours: '',
  footerDescription:
    'Platform pendampingan koding & bantuan akademik terpercaya untuk mahasiswa dan siswa. Pengerjaan cepat, harga transparan & bisa nego, garansi revisi dosen.',
  announcementEnabled: false,
  announcementText: '',
  siteUrl: 'https://codelora-dev.com',
  instagramUrl: '',
  tiktokUrl: '',
  seoTitle: 'Codelora Dev — Bantuan Tugas & Skripsi Web Mahasiswa',
  seoDescription:
    'Solusi bantuan tugas web, skripsi fullstack, mentoring koding, dan produk digital interaktif untuk mahasiswa.',
  contentConfig: DEFAULT_SITE_CONTENT_CONFIG,
  updatedAt: new Date(0).toISOString(),
};
