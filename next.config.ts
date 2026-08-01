import type { NextConfig } from "next";

const isProductionDeployment = process.env.VERCEL_ENV === 'production';
const usesMockContent = process.env.CONTENT_SOURCE === 'mock';
const enablesAdminDemo = process.env.NEXT_PUBLIC_ENABLE_ADMIN_DEMO === 'true';

if (isProductionDeployment && (usesMockContent || enablesAdminDemo)) {
  throw new Error('Mode mock/dashboard demo tidak boleh diaktifkan pada deployment production.');
}

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
    ],
  },
};

export default nextConfig;
