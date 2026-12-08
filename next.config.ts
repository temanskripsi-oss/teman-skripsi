import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      // Fast Track Sempro sudah tidak dijual. Tautan lama diarahkan ke
      // Program Bimbel Bestseller, penggantinya di harga yang sama.
      { source: '/fastrack', destination: '/program/bestseller', permanent: true },
    ]
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '*.supabase.co',
        pathname: '/storage/v1/object/public/**',
      },
    ],
  },
};

export default nextConfig;
