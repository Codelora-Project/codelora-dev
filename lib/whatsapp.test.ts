import { describe, expect, it } from 'vitest';
import { DEFAULT_SITE_SETTINGS } from '@/lib/content/defaults';
import { buildWhatsAppLink, renderMessageTemplate } from './whatsapp';

describe('WhatsApp message templates', () => {
  it('replaces known template variables and clears missing values', () => {
    expect(
      renderMessageTemplate('Produk {{ product_title }} — {{missing}}', {
        product_title: 'Website Demo',
      }),
    ).toBe('Produk Website Demo — ');
    expect(renderMessageTemplate('Saya memilih [Nama Produk]', { product_title: 'Website Demo' })).toBe(
      'Saya memilih Website Demo',
    );
  });

  it('uses the editable product template from site settings', () => {
    const link = buildWhatsAppLink('Produk Uji', undefined, {
      ...DEFAULT_SITE_SETTINGS,
      contentConfig: {
        ...DEFAULT_SITE_SETTINGS.contentConfig,
        whatsappTemplates: {
          ...DEFAULT_SITE_SETTINGS.contentConfig.whatsappTemplates,
          product: 'Saya tertarik dengan {{product_title}}',
        },
      },
    });
    expect(decodeURIComponent(link)).toContain('Saya tertarik dengan Produk Uji');
  });
});
