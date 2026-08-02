import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import ProductCard from '@/components/ui/ProductCard';
import { buildWhatsAppLink } from '@/lib/whatsapp';
import { getProductFullDescription } from '@/lib/utils';
import WhatsAppIcon from '@/components/ui/WhatsAppIcon';
import PublicImage from '@/components/ui/PublicImage';
import { Code, Heart, Clock, CheckCircle2, ArrowLeft, Zap, Terminal } from 'lucide-react';
import { getPublishedProduct, getPublishedProducts, getPublicSiteSettings } from '@/lib/content/public-data';
import { serializeJsonLd } from '@/lib/security';

interface PageProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  const product = await getPublishedProduct(id);
  if (!product) return { title: 'Produk tidak ditemukan' };
  return {
    title: product.judul,
    description: product.deskripsi,
    alternates: { canonical: `/produk/${product.slug}` },
    openGraph: {
      title: product.judul,
      description: product.deskripsi,
      url: `/produk/${product.slug}`,
      images: product.thumbnail ? [product.thumbnail] : [],
    },
    twitter: {
      card: 'summary_large_image',
      title: product.judul,
      description: product.deskripsi,
      images: product.thumbnail ? [product.thumbnail] : [],
    },
  };
}

export default async function ProductDetailPage({ params }: PageProps) {
  const { id } = await params;
  const [product, products, settings] = await Promise.all([
    getPublishedProduct(id),
    getPublishedProducts(),
    getPublicSiteSettings(),
  ]);

  if (!product) {
    notFound();
  }

  const isAcademic = product.kategori === 'akademik';
  const waLink = buildWhatsAppLink(product.judul, undefined, settings);
  const productUrl = new URL(`/produk/${product.slug}`, settings.siteUrl).toString();
  const productSchema = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.judul,
    description: product.deskripsi,
    image: product.thumbnail || undefined,
    url: productUrl,
    offers: {
      '@type': 'Offer',
      url: productUrl,
      priceCurrency: 'IDR',
      price: product.harga_number,
      availability: 'https://schema.org/InStock',
    },
  };

  // Recommendations (3 other products)
  const relatedProducts = products.filter((p) => p.id !== product.id).slice(0, 3);

  return (
    <div className="py-10 md:py-16 bg-stone-100 min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(productSchema) }}
      />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb Navigation */}
        <div className="mb-6 flex items-center gap-2 text-xs text-zinc-500 font-mono">
          <Link href="/" className="hover:text-amber-600 transition-colors">
            Beranda
          </Link>
          <span>/</span>
          <Link href="/produk" className="hover:text-amber-600 transition-colors">
            Katalog Produk
          </Link>
          <span>/</span>
          <span className="text-zinc-900 font-bold truncate max-w-xs">{product.judul}</span>
        </div>

        {/* Back Link */}
        <Link
          href="/produk"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-zinc-700 hover:text-amber-600 mb-8 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Kembali ke Katalog Produk</span>
        </Link>

        {/* Product Main Detail Card Grid */}
        <div className="bg-white rounded-3xl border border-zinc-200 shadow-lg overflow-hidden mb-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-0">
            {/* Left Column: Visual Preview */}
            <div className="lg:col-span-6 bg-zinc-900 p-6 sm:p-8 flex flex-col justify-between relative overflow-hidden text-white">
              <div className="relative z-10 space-y-4">
                <div className="flex items-center justify-between">
                  {isAcademic ? (
                    <span className="bg-amber-400/20 text-amber-300 border border-amber-400/30 text-xs font-mono font-bold px-3 py-1 rounded-md flex items-center gap-1.5">
                      <Code className="w-3.5 h-3.5 text-amber-400" />
                      AKADEMIK &amp; EDU
                    </span>
                  ) : (
                    <span className="bg-rose-500/20 text-rose-300 border border-rose-400/30 text-xs font-mono font-bold px-3 py-1 rounded-md flex items-center gap-1.5">
                      <Heart className="w-3.5 h-3.5 text-rose-400 fill-rose-400" />
                      PRODUK KREATIF
                    </span>
                  )}

                  <span className="text-xs font-mono text-zinc-400 flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-amber-400" />
                    {product.estimasi}
                  </span>
                </div>

                <div className="h-64 sm:h-80 w-full rounded-2xl overflow-hidden border border-zinc-700 shadow-2xl relative my-4">
                  <PublicImage
                    src={product.thumbnail}
                    alt={product.judul}
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    priority
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                </div>
              </div>

              {/* IDE Code Footer Callout */}
              <div className="relative z-10 bg-zinc-950 p-4 rounded-xl border border-zinc-800 font-mono text-xs text-zinc-300 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Terminal className="w-4 h-4 text-amber-400" />
                  <span>{product.slug}.config.js</span>
                </div>
                <span className="text-emerald-400 text-[11px]">● READY TO BUILD</span>
              </div>
            </div>

            {/* Right Column: Title, Features & WA Order Action */}
            <div className="lg:col-span-6 p-6 sm:p-10 flex flex-col justify-between space-y-6">
              <div>
                <h1 className="text-2xl sm:text-3xl font-extrabold text-zinc-900 tracking-tight mb-3">
                  {product.judul}
                </h1>

                {/* Price Display */}
                <div className="flex items-center gap-3 mb-6">
                  <div className="bg-amber-100 text-amber-900 px-4 py-2 rounded-xl border border-amber-200 flex items-baseline gap-1.5">
                    <span className="text-xs font-mono font-bold text-amber-700">Mulai</span>
                    <span className="text-xl font-extrabold">{product.harga_mulai_dari}</span>
                  </div>

                  {product.nego && (
                    <span className="bg-emerald-100 text-emerald-800 text-xs font-semibold px-3 py-1.5 rounded-lg border border-emerald-200">
                      Bisa Nego Sesuai Scope
                    </span>
                  )}
                </div>

                <p className="text-sm text-zinc-600 leading-relaxed mb-6">
                  {getProductFullDescription(product)}
                </p>

                {/* Key Features Deliverables */}
                <div className="space-y-3 mb-8">
                  <h3 className="text-xs font-bold font-mono text-zinc-900 uppercase tracking-wider">
                    Fasilitas &amp; Fitur yang didapatkan:
                  </h3>
                  <ul className="space-y-2">
                    {product.fitur.map((fitur, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-xs text-zinc-700">
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                        <span>{fitur}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-1.5 mb-6">
                  {product.tags.map((tag, idx) => (
                    <span
                      key={idx}
                      className="text-xs font-mono bg-zinc-100 text-zinc-600 px-2.5 py-1 rounded-md border border-zinc-200"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Order Button CTA */}
              <div className="pt-4 border-t border-zinc-200 space-y-3">
                <a
                  href={waLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`flex items-center justify-center gap-2.5 w-full py-4 px-6 rounded-xl font-extrabold text-sm text-zinc-950 shadow-lg transition-all ${
                    isAcademic
                      ? 'bg-amber-500 hover:bg-amber-600 shadow-amber-500/25 border border-amber-400'
                      : 'bg-rose-500 hover:bg-rose-600 text-white shadow-rose-500/25 border border-rose-400'
                  }`}
                >
                  <WhatsAppIcon className="w-5 h-5" fill="currentColor" />
                  <span>Pesan / Konsultasi via WhatsApp</span>
                </a>
                <p className="text-[11px] text-center text-zinc-500 font-mono">
                  *Klik tombol akan langsung membuka WhatsApp dengan template pesan otomatis.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Process Flow Section */}
        <div className="bg-white rounded-2xl p-6 sm:p-8 border border-zinc-200 shadow-sm mb-12 space-y-6">
          <h2 className="text-lg font-bold text-zinc-900 flex items-center gap-2 border-b border-zinc-100 pb-3">
            <Zap className="w-5 h-5 text-amber-500" />
            <span>Alur Pengerjaan Codelora Dev</span>
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
            <div className="bg-stone-50 p-4 rounded-xl border border-zinc-200 space-y-2">
              <span className="font-mono font-bold text-amber-600 text-sm">01. Brief &amp; Nego</span>
              <p className="text-zinc-600">
                Kirimkan detail tugas/proposal skripsi via WhatsApp untuk sepakati budget &amp; deadline.
              </p>
            </div>
            <div className="bg-stone-50 p-4 rounded-xl border border-zinc-200 space-y-2">
              <span className="font-mono font-bold text-amber-600 text-sm">02. DP &amp; Eksekusi</span>
              <p className="text-zinc-600">
                Pengerjaan dimulai segera setelah kesepakatan DP. Progres di-update secara berkala.
              </p>
            </div>
            <div className="bg-stone-50 p-4 rounded-xl border border-zinc-200 space-y-2">
              <span className="font-mono font-bold text-amber-600 text-sm">03. Demo &amp; Mentoring</span>
              <p className="text-zinc-600">
                Demo program via video/Zoom. Kami jelaskan alur kodenya sampai kamu benar-benar paham.
              </p>
            </div>
            <div className="bg-stone-50 p-4 rounded-xl border border-zinc-200 space-y-2">
              <span className="font-mono font-bold text-amber-600 text-sm">04. Pelunasan &amp; Revisi</span>
              <p className="text-zinc-600">
                Penyerahan full source code + garansi revisi jika ada catatan perbaikan dari dosen.
              </p>
            </div>
          </div>
        </div>

        {/* Related Products Recommendation */}
        <div>
          <h3 className="text-xl font-bold text-zinc-900 mb-6">Produk &amp; Layanan Lainnya</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {relatedProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
