'use client';

import { Bell } from 'lucide-react';
import { usePublicSettings } from '@/components/providers/PublicSettingsProvider';

export default function AnnouncementBar() {
  const settings = usePublicSettings();
  const text = settings.announcementText.trim();

  if (!settings.announcementEnabled || !text) return null;

  return (
    <div className="border-b border-amber-300 bg-amber-400 px-4 py-2 text-zinc-950">
      <div className="mx-auto flex max-w-7xl items-center justify-center gap-2 text-center text-xs font-bold sm:text-sm">
        <Bell className="h-4 w-4 shrink-0" aria-hidden="true" />
        <p>{text}</p>
      </div>
    </div>
  );
}
