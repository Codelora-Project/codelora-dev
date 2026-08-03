import type { SiteSettings } from '@/types';

export const DEFAULT_WA_NUMBER = process.env.NEXT_PUBLIC_WA_NUMBER || '6285111245634';

export function renderMessageTemplate(
  template: string,
  variables: Record<string, string | number | undefined>,
): string {
  const friendlyVariables: Record<string, string> = {
    'nama produk': 'product_title',
    'url demo': 'demo_url',
    'nama layanan': 'service_name',
    deadline: 'deadline',
    'estimasi harga': 'estimated_price',
  };
  return template
    .replace(/\{\{\s*([a-z0-9_]+)\s*\}\}/gi, (_, key: string) => String(variables[key] ?? ''))
    .replace(/\[([^\]]+)\]/g, (match, label: string) => {
      const key = friendlyVariables[label.trim().toLowerCase()];
      return key ? String(variables[key] ?? '') : match;
    });
}

export function buildWhatsAppLink(
  productTitle?: string,
  customText?: string,
  settings?: Pick<SiteSettings, 'nomorWhatsApp' | 'pesanWhatsAppDefault' | 'contentConfig'>,
): string {
  let message = '';
  if (customText) {
    message = customText;
  } else if (productTitle) {
    message = renderMessageTemplate(
      settings?.contentConfig.whatsappTemplates.product ||
        'Halo Codelora Dev! Saya tertarik dengan produk "{{product_title}}".',
      { product_title: productTitle },
    );
  } else {
    message =
      settings?.contentConfig.whatsappTemplates.general ||
      settings?.pesanWhatsAppDefault ||
      'Halo Codelora Dev! Saya mau konsultasi mengenai tugas web / project koding saya. Mohon infonya ya!';
  }

  const encodedMsg = encodeURIComponent(message);
  return `https://wa.me/${settings?.nomorWhatsApp || DEFAULT_WA_NUMBER}?text=${encodedMsg}`;
}

export function buildStudioProLink(number = DEFAULT_WA_NUMBER, template?: string): string {
  const message =
    template || 'Halo Codelora Studio! Saya ingin berkonsultasi mengenai website atau sistem profesional.';
  const encodedMsg = encodeURIComponent(message);
  return `https://wa.me/${number}?text=${encodedMsg}`;
}
