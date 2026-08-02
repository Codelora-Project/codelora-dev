'use client';

import { use } from 'react';
import Link from 'next/link';
import AdminLoading from '@/components/admin/AdminLoading';
import ProductForm from '@/components/admin/ProductForm';
import { useAdminData } from '@/components/admin/AdminDataProvider';

export default function EditProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const { snapshot, loading } = useAdminData();
  if (loading || !snapshot) return <AdminLoading />;
  const product = snapshot.products.find((item) => item.id === id);
  if (!product)
    return (
      <div className="rounded-2xl border border-zinc-200 bg-white p-10 text-center">
        <h1 className="text-xl font-black">Produk tidak ditemukan</h1>
        <Link href="/admin/produk" className="mt-4 inline-block text-sm font-bold text-amber-700">
          Kembali ke produk
        </Link>
      </div>
    );
  return <ProductForm product={product} />;
}
