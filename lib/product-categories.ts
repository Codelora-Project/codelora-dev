import type { ProductCategory } from '@/types';

export const PRODUCT_CATEGORY_OPTIONS: ReadonlyArray<{
  value: ProductCategory;
  label: string;
  shortLabel: string;
}> = [
  { value: 'akademik', label: 'Akademik & Edu', shortLabel: 'Akademik' },
  { value: 'kreatif_lainnya', label: 'Produk Kreatif', shortLabel: 'Kreatif' },
  { value: 'layanan_umum', label: 'Layanan Umum', shortLabel: 'Layanan Umum' },
];

export function isProductCategory(value: string | null): value is ProductCategory {
  return PRODUCT_CATEGORY_OPTIONS.some((category) => category.value === value);
}

export function getProductCategoryLabel(category: ProductCategory, short = false) {
  const option = PRODUCT_CATEGORY_OPTIONS.find((item) => item.value === category);
  return short ? option?.shortLabel : option?.label;
}
