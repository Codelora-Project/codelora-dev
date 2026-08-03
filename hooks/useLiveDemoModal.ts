'use client';

import { useState, useCallback } from 'react';
import { Product } from '@/types';
import { getProductDemoUrl } from '@/lib/utils';

export function useLiveDemoModal() {
  const [demoProduct, setDemoProduct] = useState<Product | null>(null);

  const openDemo = useCallback((product: Product) => {
    if (!getProductDemoUrl(product)) return;
    setDemoProduct(product);
  }, []);

  const closeDemo = useCallback(() => {
    setDemoProduct(null);
  }, []);

  return {
    demoProduct,
    isOpen: Boolean(demoProduct),
    openDemo,
    closeDemo,
  };
}
