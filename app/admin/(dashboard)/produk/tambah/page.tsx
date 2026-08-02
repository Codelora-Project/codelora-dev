'use client';

import ProductForm from '@/components/admin/ProductForm';
import AdminLoading from '@/components/admin/AdminLoading';
import { useAdminData } from '@/components/admin/AdminDataProvider';
import { getNextSortOrder } from '@/lib/admin/validation';

export default function AddProductPage() {
  const { snapshot } = useAdminData();
  if (!snapshot) return <AdminLoading />;
  const initialOrder = getNextSortOrder(snapshot.products);
  return <ProductForm initialOrder={initialOrder} />;
}
