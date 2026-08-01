'use client';

import { faqsData } from '@/data/faqs';
import { productsData } from '@/data/products';
import { testimonialsData } from '@/data/testimonials';
import type {
  AdminContentSnapshot,
  ContentStatus,
  ManagedFAQ,
  ManagedProduct,
  ManagedTestimonial,
  SiteSettings,
} from '@/types';
import type { ContentCollection, ContentRepository } from './repository';

const STORAGE_KEY = 'codelora-admin-content-v1';

function createSeed(): AdminContentSnapshot {
  const timestamp = new Date().toISOString();
  return {
    products: productsData.map((product, index) => ({
      ...product,
      status: 'published',
      urutan: index + 1,
      createdAt: timestamp,
      updatedAt: timestamp,
      publishedAt: timestamp,
    })),
    faqs: faqsData.map((faq, index) => ({
      ...faq,
      status: 'published',
      urutan: index + 1,
      createdAt: timestamp,
      updatedAt: timestamp,
      publishedAt: timestamp,
    })),
    testimonials: testimonialsData.map((testimonial, index) => ({
      ...testimonial,
      status: 'published',
      urutan: index + 1,
      createdAt: timestamp,
      updatedAt: timestamp,
      publishedAt: timestamp,
    })),
    settings: {
      namaBisnis: 'Codelora Dev',
      nomorWhatsApp: '6285111245634',
      pesanWhatsAppDefault: 'Halo Codelora Dev! Saya ingin berkonsultasi mengenai layanan yang tersedia.',
      siteUrl: 'https://codelora-dev.com',
      instagramUrl: '',
      tiktokUrl: '',
      seoTitle: 'Codelora Dev — Bantuan Tugas & Skripsi Web Mahasiswa',
      seoDescription: 'Solusi bantuan tugas web, skripsi fullstack, mentoring koding, dan produk digital interaktif untuk mahasiswa.',
      updatedAt: timestamp,
    },
  };
}

function readSnapshot(): AdminContentSnapshot {
  if (typeof window === 'undefined') return createSeed();
  const raw = window.localStorage.getItem(STORAGE_KEY);
  if (!raw) {
    const seed = createSeed();
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(seed));
    return seed;
  }

  try {
    return JSON.parse(raw) as AdminContentSnapshot;
  } catch {
    const seed = createSeed();
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(seed));
    return seed;
  }
}

function writeSnapshot(snapshot: AdminContentSnapshot): void {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(snapshot));
}

export class MockContentRepository implements ContentRepository {
  async load(): Promise<AdminContentSnapshot> {
    return readSnapshot();
  }

  async saveProduct(product: ManagedProduct): Promise<ManagedProduct> {
    const snapshot = readSnapshot();
    const index = snapshot.products.findIndex((item) => item.id === product.id);
    const next = { ...product, updatedAt: new Date().toISOString() };
    if (index >= 0) snapshot.products[index] = next;
    else snapshot.products.unshift(next);
    writeSnapshot(snapshot);
    return next;
  }

  async saveFAQ(faq: ManagedFAQ): Promise<ManagedFAQ> {
    const snapshot = readSnapshot();
    const index = snapshot.faqs.findIndex((item) => item.id === faq.id);
    const next = { ...faq, updatedAt: new Date().toISOString() };
    if (index >= 0) snapshot.faqs[index] = next;
    else snapshot.faqs.push(next);
    writeSnapshot(snapshot);
    return next;
  }

  async saveTestimonial(testimonial: ManagedTestimonial): Promise<ManagedTestimonial> {
    const snapshot = readSnapshot();
    const index = snapshot.testimonials.findIndex((item) => item.id === testimonial.id);
    const next = { ...testimonial, updatedAt: new Date().toISOString() };
    if (index >= 0) snapshot.testimonials[index] = next;
    else snapshot.testimonials.push(next);
    writeSnapshot(snapshot);
    return next;
  }

  async saveSettings(settings: SiteSettings): Promise<SiteSettings> {
    const snapshot = readSnapshot();
    const next = { ...settings, updatedAt: new Date().toISOString() };
    snapshot.settings = next;
    writeSnapshot(snapshot);
    return next;
  }

  async setStatus(collection: ContentCollection, id: string, status: ContentStatus): Promise<void> {
    const snapshot = readSnapshot();
    const now = new Date().toISOString();
    const items = snapshot[collection];
    const item = items.find((entry) => entry.id === id);
    if (!item) return;
    item.status = status;
    item.updatedAt = now;
    item.publishedAt = status === 'published' ? now : item.publishedAt;
    writeSnapshot(snapshot);
  }

  async reorder(collection: 'faqs' | 'testimonials', id: string, direction: -1 | 1): Promise<void> {
    const snapshot = readSnapshot();
    const items = [...snapshot[collection]].sort((a, b) => a.urutan - b.urutan);
    const index = items.findIndex((item) => item.id === id);
    const swapIndex = index + direction;
    if (index < 0 || swapIndex < 0 || swapIndex >= items.length) return;
    const currentOrder = items[index].urutan;
    items[index].urutan = items[swapIndex].urutan;
    items[swapIndex].urutan = currentOrder;
    if (collection === 'faqs') {
      snapshot.faqs = items as ManagedFAQ[];
    } else {
      snapshot.testimonials = items as ManagedTestimonial[];
    }
    writeSnapshot(snapshot);
  }

  async reset(): Promise<AdminContentSnapshot> {
    const seed = createSeed();
    writeSnapshot(seed);
    return seed;
  }
}

export { createSeed as createMockContentSeed };
