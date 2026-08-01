import AdminGuard from '@/components/admin/AdminGuard';
import { AdminDataProvider } from '@/components/admin/AdminDataProvider';
import AdminShell from '@/components/admin/AdminShell';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <AdminGuard>
      <AdminDataProvider>
        <AdminShell>{children}</AdminShell>
      </AdminDataProvider>
    </AdminGuard>
  );
}
