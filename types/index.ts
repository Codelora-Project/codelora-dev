export type ProductCategory = 'akademik' | 'kreatif_lainnya';

export interface Product {
  id: string;
  slug: string;
  judul: string;
  kategori: ProductCategory;
  thumbnail: string;
  deskripsi: string;
  deskripsiLengkap?: string;
  unggulan: boolean;
  harga_mulai_dari: string;
  harga_number: number;
  nego: boolean;
  fitur: string[];
  estimasi: string;
  tags: string[];
  demoUrl?: string;
}

export interface Testimonial {
  id: string;
  nama_pembeli: string;
  role: string; // e.g. "Mahasiswa Teknik Informatika"
  isi_testimoni: string;
  rating: number;
  kategori: ProductCategory;
  avatarUrl?: string;
}

export interface FAQItem {
  id: string;
  pertanyaan: string;
  jawaban: string;
  kategori: 'akademik' | 'umum';
}
