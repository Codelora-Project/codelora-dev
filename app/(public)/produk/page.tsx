import { Suspense } from 'react';
import ProductCatalogClient from '@/components/catalog/ProductCatalogClient';
import { getPublishedProducts } from '@/lib/content/public-data';

export default async function AllProductsPage() {
  const products = await getPublishedProducts();
  return (
    <Suspense
      fallback={<div className="py-20 text-center text-xs font-mono text-zinc-500">Memuat katalog…</div>}
    >
      <ProductCatalogClient products={products} />
    </Suspense>
  );
}
