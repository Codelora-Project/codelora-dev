'use client';

import { createContext, useContext } from 'react';
import { DEFAULT_SITE_SETTINGS } from '@/lib/content/defaults';
import { buildWhatsAppLink } from '@/lib/whatsapp';
import type { SiteSettings } from '@/types';

const PublicSettingsContext = createContext<SiteSettings>(DEFAULT_SITE_SETTINGS);

export function PublicSettingsProvider({
  settings,
  children,
}: {
  settings: SiteSettings;
  children: React.ReactNode;
}) {
  return <PublicSettingsContext.Provider value={settings}>{children}</PublicSettingsContext.Provider>;
}

export function usePublicSettings() {
  return useContext(PublicSettingsContext);
}

export function useWhatsAppLink(productTitle?: string, customText?: string) {
  const settings = usePublicSettings();
  return buildWhatsAppLink(productTitle, customText, settings);
}
