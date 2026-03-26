import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // Enable ISR revalidation
  experimental: {},
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'res.cloudinary.com',
      },
    ],
  },
};

export default nextConfig;
