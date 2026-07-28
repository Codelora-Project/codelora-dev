export const DEFAULT_WA_NUMBER = process.env.NEXT_PUBLIC_WA_NUMBER || "6285111245634";

export function buildWhatsAppLink(productTitle?: string, customText?: string): string {
  let message = "";
  if (customText) {
    message = customText;
  } else if (productTitle) {
    message = `Halo Codelora Dev! Saya mau tanya-tanya mengenai layanan/produk "${productTitle}". Boleh dibantu info detail & estimasi pengerjaannya?`;
  } else {
    message = "Halo Codelora Dev! Saya mau konsultasi mengenai tugas web / project koding saya. Mohon infonya ya!";
  }

  const encodedMsg = encodeURIComponent(message);
  return `https://wa.me/${DEFAULT_WA_NUMBER}?text=${encodedMsg}`;
}

export function buildStudioProLink(): string {
  const message = "Halo Codelora Studio! Saya mewakili bisnis/perusahaan dan butuh konsultasi pembuatan website & sistem profesional. Boleh minta info pricelist & portofolio B2B?";
  const encodedMsg = encodeURIComponent(message);
  return `https://wa.me/${DEFAULT_WA_NUMBER}?text=${encodedMsg}`;
}
