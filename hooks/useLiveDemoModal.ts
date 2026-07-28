'use client';

import { useState, useCallback } from 'react';
import { Product } from '@/types';

export function useLiveDemoModal() {
  const [demoProduct, setDemoProduct] = useState<Product | null>(null);

  const openDemo = useCallback((product: Product) => {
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
