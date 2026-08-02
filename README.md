This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

Dashboard admin tersedia di [http://localhost:3000/admin/login](http://localhost:3000/admin/login) dan menggunakan Supabase Auth, Database, serta Storage. Hanya pengguna yang tercatat pada `admin_profiles` yang dapat masuk.

Menu **Admin → Pengaturan** mengelola identitas bisnis, logo Navbar/Admin, logo Footer, favicon, OG Image, kontak, pengumuman, media sosial, dan SEO. Aset branding disimpan pada bucket public `brand-assets` dan tetap dilindungi policy upload admin.

Konfigurasi Supabase dilakukan manual mengikuti [`docs/supabase-manual-setup.md`](docs/supabase-manual-setup.md). Pertahankan `CONTENT_SOURCE=static` sampai integration test dan seed Development selesai; Production memiliki checkpoint terpisah.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
