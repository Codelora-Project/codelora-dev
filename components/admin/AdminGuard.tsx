'use client';

import { useEffect, useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';

export const MOCK_SESSION_KEY = 'codelora-admin-mock-session';

export default function AdminGuard({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [checked, setChecked] = useState(false);

  useEffect(() => {
    const session = window.localStorage.getItem(MOCK_SESSION_KEY);
    if (session !== 'active') {
      router.replace(`/admin/login?next=${encodeURIComponent(pathname)}`);
      return;
    }
    // Sesi mock berasal dari external store localStorage.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setChecked(true);
  }, [pathname, router]);

  if (!checked) {
    return (
      <div className="grid min-h-screen place-items-center bg-stone-100">
        <div className="text-center">
          <div className="mx-auto mb-3 h-7 w-7 animate-spin rounded-full border-2 border-zinc-300 border-t-amber-500" />
          <p className="text-sm text-zinc-500">Memeriksa sesi demo…</p>
        </div>
      </div>
    );
  }

  return children;
}
